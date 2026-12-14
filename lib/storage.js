const fs = require("node:fs/promises");
const path = require("node:path");
const crypto = require("node:crypto");

const historyPath = path.join(
    __dirname, "..", "data", "history.json"
);

let writeQueue = Promise.resolve();

async function readHistory() {
    try {
        const content = await fs.readFile(historyPath, "utf8");
        const history = JSON.parse(content);

        if (!Array.isArray(history)) {
            throw new Error("Invalid history format");
        }

        return history;
    } catch (error) {
        if (error.code === "ENOENT") {
            return [];
        }

        console.error("History read error:", error.message);
        throw error;
    }
}

function saveCalculation(input, result) {
    const operation = writeQueue.then(async () => {
        const history = await readHistory();

        const record = {
            id: crypto.randomUUID(),
            input,
            result,
            createdAt: new Date().toISOString()
        };

        history.push(record);

        await fs.mkdir(path.dirname(historyPath), {
            recursive: true
        });

        await fs.writeFile(
            historyPath,
            JSON.stringify(history, null, 2),
            "utf8"
        );

        return record;
    });

    writeQueue = operation.catch(() => {});

    return operation;
}


function clearHistory() {
    const operation = writeQueue.then(async () => {
        await readHistory();

        await fs.mkdir(path.dirname(historyPath), {
            recursive: true
        });

        await fs.writeFile(historyPath, "[]", "utf8");
    });

    writeQueue = operation.catch(() => {});

    return operation;
}

module.exports = {
    readHistory,
    saveCalculation,
    clearHistory
};