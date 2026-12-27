function errorHandler(err, req, res, next) {
    if (res.headersSent) {
        return next(err);
    }

    const statusMap = {
    ValidationError: 400,
    NotFound: 404,
    Conflict: 409,
    '22P02': 400,
    '23502': 400,
    '23505': 409,
    '23503': 409,
    '23514': 400
};

    const status = [400, 404, 409].includes(err.status)
        ? err.status
        : statusMap[err.code] || 500;

    const errorNames = {
        400: 'ValidationError',
        404: 'NotFound',
        409: 'Conflict',
        500: 'InternalServerError'
    };

    const databaseMessages = {
    '22P02': 'Invalid data format',
    '23502': 'Required field is missing',
    '23505': 'Record already exists',
    '23503': 'Related records prevent this operation',
    '23514': 'Database validation failed'
};

const message = status === 500
    ? 'Internal server error'
    : databaseMessages[err.code] || err.message;

    if (status === 500) {
        console.error(err.stack);
    }

    if (req.originalUrl.startsWith('/api/')) {
        return res.status(status).json({
            error: errorNames[status],
            message,
            ...(err.errors ? { errors: err.errors } : {})
        });
    }
    if (status === 400 && err.calculatorValues) {
    return res.status(400).render('calculator', {
        title: 'Attendance Calculator',
        values: err.calculatorValues,
        errors: err.errors || {},
        result: null
    });
}

    if (
        req.method === 'POST' &&
        req.formView &&
        (status === 400 || status === 409)
    ) {
        return res.status(status).render('clubs/form', {
            ...req.formView,
            club: {
                ...req.item,
                ...req.body
            },
            errors: err.errors || {},
            message
        });
    }

    return res.status(status).render('error', {
        title: 'Error',
        status,
        message
    });
}

module.exports = errorHandler;