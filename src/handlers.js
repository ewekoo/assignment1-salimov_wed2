
const { readAll } = require('./storage');
const { sendJson, sendError } = require('./utils');

async function getAllTasks(req, res, url) {
    let tasks = await readAll();

    const status = url.searchParams.get('status');

    if (status !== null) {
        tasks = tasks.filter(task =>
            task.status.toLowerCase() === status.toLowerCase()
        );
    }

    return sendJson(res, 200, {
        count: tasks.length,
        data: tasks
    });
}

async function getTaskById(req, res, id) {
    const tasks = await readAll();

    const task = tasks.find(task => task.id === id);

    if (!task) {
        return sendError(res, 404, 'Task not found');
    }

    return sendJson(res, 200, {
        data: task
    });
}

module.exports = {
    getAllTasks,
    getTaskById
};
