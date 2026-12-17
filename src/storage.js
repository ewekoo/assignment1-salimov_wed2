
const fs = require('fs/promises');
const path = require('path');

const DATA_FILE = path.join(__dirname, '../data/tasks.json');

async function readAll() {
    try {
        const content = await fs.readFile(DATA_FILE, 'utf8');
        return JSON.parse(content);
    } catch (error) {
        if (error.code === 'ENOENT') {
            await writeAll([]);
            return [];
        }

        throw error;
    }
}

async function writeAll(tasks) {
    await fs.mkdir(path.dirname(DATA_FILE), {
        recursive: true
    });

    await fs.writeFile(
        DATA_FILE,
        JSON.stringify(tasks, null, 2),
        'utf8'
    );
}

module.exports = { readAll, writeAll };
