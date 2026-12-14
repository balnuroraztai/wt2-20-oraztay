const http = require("node:http");
const fs = require("node:fs/promises");
const path = require("node:path");

const { calculateAttendance } = require("./lib/calculator");
const { validateInput } = require("./lib/validate");
const { readHistory, saveCalculation, clearHistory } = require("./lib/storage");
const { sendHtml, sendJson, readBody, parseQuery } = require("./lib/http-utils");

const PORT = process.env.PORT || 3000;

const server = http.createServer(async (req, res) => {
    const url = new URL(req.url, "http://localhost");
    
    const startTime = process.hrtime.bigint();

    res.on("finish", () => {
        const elapsedMs =
            Number(process.hrtime.bigint() - startTime) / 1e6;

        console.log(
            `${new Date().toISOString()} ${req.method} ${url.pathname} ${res.statusCode} ${elapsedMs.toFixed(1)}ms`
        );
    });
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

        
        if (req.method === "GET" && url.pathname === "/api/calculate") {
            const input = parseQuery(url.searchParams);
            const validation = validateInput(input);

            if (!validation.ok) {
                return sendJson(res, 400, {
                    error: "ValidationError",
                    details: validation.errors
                });
            }

            const result = calculateAttendance(validation.values);
            const record = await saveCalculation(
                validation.values,
                result
            );

            return sendJson(res, 200, {
                input: validation.values,
                result: result,
                calculatedAt: record.createdAt
            });
        }
        
        if (req.method === "GET" && url.pathname === "/api/history") {
            const rawLimit = url.searchParams.get("limit");
            const limit = rawLimit === null ? 20 : Number(rawLimit);

            if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
                return sendJson(res, 400, {
                    error: "ValidationError",
                    details: {
                        limit: "Limit must be an integer between 1 and 100"
                    }
                });
            }

            const history = await readHistory();

            const records = history
                .slice()
                .reverse()
                .slice(0, limit);

            return sendJson(res, 200, records);
        }
            if (req.method === "DELETE" && url.pathname === "/api/history") {
            await clearHistory();

            res.writeHead(204);
            return res.end();
        }

        if (req.method === "GET" && url.pathname === "/history") {
            const history = await readHistory();
            const records = history.slice().reverse().slice(0, 10);

            const items = records.map(record => {
                const color =
                    record.result.category === "eligible" ? "#15803d" :
                    record.result.category === "at risk" ? "#a16207" :
                    "#dc2626";

                return `
                    <div class="history-item">
                        <p>Total sessions: ${record.input.totalSessions}</p>
                        <p>Attended sessions: ${record.input.attendedSessions}</p>
                        <p>Excused absences: ${record.input.excusedAbsences}</p>

                        <h2 style="color:${color}; text-align:center">
                            ${record.result.attendancePercentage}% —
                            ${record.result.category.toUpperCase()}
                        </h2>

                        <p>Remaining misses: ${record.result.remainingMisses}</p>
                        <p>${new Date(record.createdAt).toLocaleString()}</p>
                    </div>
                `;
            }).join("");

            return sendHtml(res, 200, `
                <!DOCTYPE html>
                <html lang="en">
                <head>
                    <meta charset="UTF-8">
                    <meta name="viewport"
                          content="width=device-width, initial-scale=1.0">
                    <title>Calculation History</title>
                    <link rel="stylesheet" href="/style.css">
                </head>
                <body>
                    <main class="container">
                        <h1>Calculation History</h1>
                        <p>Last 10 attendance calculations</p>

                        ${items || "<p>No calculations yet.</p>"}

                        <a href="/">Calculate again</a>
                    </main>
                </body>
                </html>
            `);
        }
       
        if (req.method === "GET" && url.pathname === "/about") {
            return sendHtml(res, 200, `
                <!DOCTYPE html>
                <html lang="en">
                <head>
                    <meta charset="UTF-8">
                    <meta name="viewport"
                          content="width=device-width, initial-scale=1.0">
                    <title>About</title>
                    <link rel="stylesheet" href="/style.css">
                </head>
                <body>
                    <main class="container">
                        <h1>About the Project</h1>

                        <p><strong>Student:</strong> Balnur Oraztay</p>
                        <p><strong>Student ID:</strong> ID252146 </p>
                        <p><strong>University:</strong> Astana IT University</p>
                        <p><strong>Course:</strong> Web Technologies 2 (Back End)</p>
                        <p><strong>Assignment:</strong> 1</p>
                        <p><strong>Variant:</strong> 20</p>
                        <p><strong>Domain:</strong> Student Clubs and Attendance</p>

                        <a href="/">Back to Home</a>
                    </main>
                </body>
                </html>
            `);
        }



        const allowedMethods = {
            "/": ["GET"],
            "/style.css": ["GET"],
            "/calculate": ["POST"],
            "/api/calculate": ["GET"],
            "/api/history": ["GET", "DELETE"],
            "/history": ["GET"],
            "/about": ["GET"]
        };

        const isApi = url.pathname.startsWith("/api/");

        if (Object.hasOwn(allowedMethods, url.pathname)) {
            const methods = allowedMethods[url.pathname];

            res.setHeader("Allow", methods.join(", "));

            if (isApi) {
                return sendJson(res, 405, {
                    error: "MethodNotAllowed"
                });
            }

            return sendHtml(res, 405, `
                <h1>405 - Method Not Allowed</h1>
                <p>This HTTP method is not supported.</p>
                <a href="/">Back to Home</a>
            `);
        }

        if (isApi) {
            return sendJson(res, 404, {
                error: "NotFound"
            });
        }

        return sendHtml(res, 404, `
            <h1>404 - Not Found</h1>
            <p>The requested page does not exist.</p>
            <a href="/">Back to Home</a>
        `);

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

        if (url.pathname.startsWith("/api/")) {
            return sendJson(res, 500, {
                error: "InternalServerError"
            });
        }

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
