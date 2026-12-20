function validDate(value) {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const date = new Date(value);
    return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function validateTask(body, partial) {
    const errors = [];
    const fields = {};

    if (Object.hasOwn(body, 'title')) {
        if (typeof body.title !== 'string' || !body.title.trim() || [...body.title].length > 100) {
            errors.push('title must contain 1 to 100 characters and cannot be blank');
        } else {
            fields.title = body.title;
        }
    } else if (!partial) {
        errors.push('title is required');
    }

    if (Object.hasOwn(body, 'status')) {
        if (['todo', 'in-progress', 'done'].includes(body.status)) {
            fields.status = body.status;
        } else {
            errors.push('status must be one of: todo, in-progress, done');
        }
    } else if (!partial) {
        errors.push('status is required');
    }

    if (Object.hasOwn(body, 'description')) {
        if (typeof body.description === 'string') fields.description = body.description;
        else errors.push('description must be a string');
    }

    if (Object.hasOwn(body, 'dueDate')) {
        if (validDate(body.dueDate)) fields.dueDate = body.dueDate;
        else errors.push('dueDate must be a valid date in YYYY-MM-DD format');
    }

    return { fields, errors };
}

module.exports = validateTask;
