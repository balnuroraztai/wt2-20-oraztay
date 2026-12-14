
function sendJson(res, statusCode, data) {
    res.writeHead(statusCode, {
        "Content-Type": "application/json; charset=utf-8"
    });
    res.end(JSON.stringify(data));
}

function sendHtml(res, statusCode, html) {
    const footer = `
        <footer>
            <p>Balnur Oraztay | Student ID: ID252146 </p>
            <p>Astana IT University | Variant 20</p>
        </footer>
    `;

    const page = html.includes("</body>")
        ? html.replace("</body>", footer + "</body>")
        : html + footer;

    res.writeHead(statusCode, {
        "Content-Type": "text/html; charset=utf-8"
    });

    res.end(page);
}


async function readBody(req) {
    const chunks = [];
    let size = 0;
    const limit = 10 * 1024;

    for await (const chunk of req.iterator({
        destroyOnReturn: false
    })) {
        size += chunk.length;

        if (size > limit) {
            const error = new Error("Request body is too large");
            error.statusCode = 413;
            throw error;
        }

        chunks.push(chunk);
    }

    return Buffer.concat(chunks).toString("utf8");
}

function parseQuery(searchParams) {
    return Object.fromEntries(
        new URLSearchParams(searchParams)
    );
}

module.exports = {
    sendJson,
    sendHtml,
    readBody,
    parseQuery
};
