
const { URL } = require('url');
const { sendJson, sendError } = require('./utils');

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

    return sendError(res, 404, 'Not Found');
}

module.exports = router;
