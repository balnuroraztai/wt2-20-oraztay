
function sendJson(res, statusCode, data) {
    res.writeHead(statusCode, {
        "Content-Type": "application/json; charset=utf-8"
    });
    res.end(JSON.stringify(data));
}

function sendHtml(res, statusCode, html) {
    res.writeHead(statusCode, {
        "Content-Type": "text/html; charset=utf-8"
    });
    res.end(html);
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
