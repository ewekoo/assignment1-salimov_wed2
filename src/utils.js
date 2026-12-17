
function sendJson(res, status, data, headers = {}) {
    res.writeHead(status, {
        'Content-Type': 'application/json; charset=utf-8',
        ...headers
    });

    res.end(JSON.stringify(data));
}

function sendError(res, status, message, details) {
    const error = {
        status,
        message
    };

    if (details !== undefined) {
        error.details = details;
    }

    sendJson(res, status, { error });
}

module.exports = { sendJson, sendError };
