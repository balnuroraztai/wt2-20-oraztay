const http = require("node:http");
const fs = require("node:fs/promises");
const path = require("node:path");

const { calculateAttendance } = require("./lib/calculator");
const { validateInput } = require("./lib/validate");
const { readHistory, saveCalculation } = require("./lib/storage");
const { sendHtml, sendJson, readBody } = require("./lib/http-utils");

const PORT = process.env.PORT || 3000;

const server = http.createServer(async (req, res) => {
    const url = new URL(req.url, "http://localhost");

    try {
        if (req.method === "GET" && url.pathname === "/") {
            const html = await fs.readFile(
                path.join(__dirname, "public", "index.html"),
                "utf8"
            );

            return sendHtml(res, 200, html);
        }

        if (req.method === "GET" && url.pathname === "/style.css") {
            const css = await fs.readFile(
                path.join(__dirname, "public", "style.css"),
                "utf8"
            );

            res.writeHead(200, {
                "Content-Type": "text/css; charset=utf-8"
            });

            return res.end(css);
        }

        if (req.method === "POST" && url.pathname === "/calculate") {
            const body = await readBody(req);
            const input = Object.fromEntries(new URLSearchParams(body));

            const validation = validateInput(input);

            if (!validation.ok) {
                const html = await fs.readFile(
                    path.join(__dirname, "public", "index.html"),
                    "utf8"
                );

                const escapeHtml = (value) => String(value ?? "")
                    .replaceAll("&", "&amp;")
                    .replaceAll("<", "&lt;")
                    .replaceAll(">", "&gt;")
                    .replaceAll('"', "&quot;")
                    .replaceAll("'", "&#39;");

                const errors = Object.values(validation.errors)
                    .map(error => `<p style="color:red">${escapeHtml(error)}</p>`)
                    .join("");

                const form = html.replace(
                    /<input\b[^>]*>/g,
                    tag => {
                        const name = tag.match(/name="([^"]+)"/)?.[1];

                        if (!["totalSessions", "attendedSessions",
                              "excusedAbsences"].includes(name)) {
                            return tag;
                        }

                        return tag.replace(/\svalue="[^"]*"/g, "")
                            .replace(/>$/, ` value="${escapeHtml(input[name])}">`);
                    }
                );

                return sendHtml(res, 400,
                    form.replace("<form", errors + "<form"));
            }

            const result = calculateAttendance(validation.values);

            await saveCalculation(validation.values, result);

            const categoryColor =
                result.category === "eligible" ? "#15803d" :
                result.category === "at risk" ? "#a16207" :
                "#dc2626";

            return sendHtml(res, 200, `
                <!DOCTYPE html>
                <html lang="en">
                <head>
                    <meta charset="UTF-8">
                    <meta name="viewport"
                          content="width=device-width, initial-scale=1.0">
                    <title>Attendance Result</title>
                    <link rel="stylesheet" href="/style.css">
                </head>
                <body>
                    <main class="container">
                        <h1>Attendance Result</h1>

                        <p>Total sessions: ${validation.values.totalSessions}</p>
                        <p>Attended sessions: ${validation.values.attendedSessions}</p>
                        <p>Excused absences: ${validation.values.excusedAbsences}</p>

                        <h1>${result.attendancePercentage}%</h1>

                        <h2 style="color:${categoryColor}; text-align:center">
                            ${result.category.toUpperCase()}
                        </h2>

                        <p>Remaining allowed misses:
                            ${result.remainingMisses}
                        </p>

                        <a href="/">Calculate again</a>
                        <a href="/history">View Calculation History</a>
                    </main>
                </body>
                </html>
            `);
        }


        return sendHtml(res, 404, "<h1>404 - Not Found</h1>");

   } catch (error) {
    if (error.statusCode === 413) {
        res.setHeader("Connection", "close");

        return sendHtml(res, 413, `
            <h1>413 - Payload Too Large</h1>
            <p>Request body must not exceed 10 KB.</p>
            <a href="/">Calculate again</a>
        `);
    }

    console.error(error);

    return sendHtml(res, 500, `
        <h1>500 - Internal Server Error</h1>
        <p>Something went wrong.</p>
        <a href="/">Return to main page</a>
    `);
}
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});