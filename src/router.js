const { URL } = require('url');
const { sendJson, sendError } = require('./utils');
const handlers = require('./handlers');

async function router(req, res) {
    const url = new URL(req.url, 'http://localhost');
    const pathname = url.pathname;
    const method = req.method;

    if (pathname === '/') {
        if (method !== 'GET') {
            res.setHeader('Allow', 'GET');
            return sendError(res, 405, 'Method Not Allowed');
        }

        return sendJson(res, 200, {
            name: 'Salimov Yeskendir',
            group: 'SE-2533',
            variant: 0,
            resource: 'Tasks',
            endpoints: [
                'GET /',
                'GET /api/tasks',
                'GET /api/tasks/:id',
                'POST /api/tasks',
                'PUT /api/tasks/:id',
                'PATCH /api/tasks/:id',
                'DELETE /api/tasks/:id'
            ]
        });
    }

    if (pathname === '/api/tasks') {
        if (method === 'GET') {
            return handlers.getAllTasks(req, res, url);
        }

        if (method === 'POST') return handlers.saveTask(req, res);
        res.setHeader('Allow', 'GET, POST');
        return sendError(res, 405, 'Method Not Allowed');
    }

    const match = pathname.match(/^\/api\/tasks\/([^/]+)$/);

    if (match) {
        const id = match[1];

        if (method === 'GET') {
            return handlers.getTaskById(req, res, id);
        }

        if (method === 'PUT' || method === 'PATCH') return handlers.saveTask(req, res, id);
        if (method === 'DELETE') return handlers.deleteTask(req, res, id);
        res.setHeader('Allow', 'GET, PUT, PATCH, DELETE');
        return sendError(res, 405, 'Method Not Allowed');
    }

    return sendError(res, 404, 'Not Found');
}

module.exports = router;
