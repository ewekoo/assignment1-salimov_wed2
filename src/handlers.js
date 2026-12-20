const { randomUUID } = require('crypto');
const validateTask = require('./validate');

const { readAll, updateTasks } = require('./storage');
const { sendJson, sendError, parseBody } = require('./utils');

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

async function saveTask(req, res, id) {
    // A missing record takes precedence over body errors for PUT and PATCH.
    if (id && !(await readAll()).some(task => task.id === id)) {
        return sendError(res, 404, 'Task not found');
    }

    const body = await parseBody(req);
    if (!body) return sendError(res, 400, 'Expected a JSON object');

    const partial = req.method === 'PATCH';
    const { fields, errors } = validateTask(body, partial);
    if (errors.length) return sendError(res, 400, 'Validation failed', errors);

    const task = await updateTasks(tasks => {
        const now = new Date().toISOString();
        if (!id) {
            const created = { id: randomUUID(), ...fields, createdAt: now, updatedAt: now };
            tasks.push(created);
            return created;
        }

        const index = tasks.findIndex(item => item.id === id);
        if (index === -1) return;
        const old = tasks[index];
        const base = partial ? old : { id, createdAt: old.createdAt };
        tasks[index] = { ...base, ...fields, updatedAt: now };
        return tasks[index];
    });

    if (!task) return sendError(res, 404, 'Task not found');
    if (!id) return sendJson(res, 201, { data: task }, { Location: '/api/tasks/' + task.id });
    return sendJson(res, 200, { data: task });
}

async function deleteTask(req, res, id) {
    const removed = await updateTasks(tasks => {
        const index = tasks.findIndex(task => task.id === id);
        if (index !== -1) return tasks.splice(index, 1)[0];
    });
    if (!removed) return sendError(res, 404, 'Task not found');
    res.writeHead(204);
    res.end();
}

module.exports = { getAllTasks, getTaskById, saveTask, deleteTask };
