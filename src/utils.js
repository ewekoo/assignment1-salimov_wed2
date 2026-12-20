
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


async function parseBody(req) {
    req.setEncoding('utf8');
    let raw = '';
    for await (const chunk of req) raw += chunk;
    try {
        const value = JSON.parse(raw);
        if (value && typeof value === 'object' && !Array.isArray(value)) return value;
    } catch (error) {
        if (!(error instanceof SyntaxError)) throw error;
    }
    return null;
}

module.exports = { sendJson, sendError, parseBody };
