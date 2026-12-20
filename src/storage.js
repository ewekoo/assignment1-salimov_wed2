const fs = require('fs/promises');
const path = require('path');

const file = path.join(__dirname, '../data/tasks.json');

async function readAll() {
    try {
        const tasks = JSON.parse(await fs.readFile(file, 'utf8'));
        if (!Array.isArray(tasks)) throw new Error('Expected an array of tasks');
        return tasks;
    } catch (error) {
        if (error.code !== 'ENOENT') throw error;
        await fs.mkdir(path.dirname(file), { recursive: true });
        await fs.writeFile(file, '[]', { flag: 'a' });
        return JSON.parse(await fs.readFile(file, 'utf8'));
    }
}

// Serialize read-modify-write operations so concurrent requests cannot lose changes.
let pending = Promise.resolve();

function updateTasks(change) {
    const operation = pending.then(async () => {
        const tasks = await readAll();
        const result = change(tasks);
        if (result === undefined) return;
        await fs.writeFile(file + '.tmp', JSON.stringify(tasks, null, 2) + '\n');
        await fs.rename(file + '.tmp', file);
        return result;
    });
    pending = operation.catch(() => {});
    return operation;
}

module.exports = { readAll, updateTasks };
