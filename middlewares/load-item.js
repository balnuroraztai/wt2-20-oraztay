const service = require('../services/clubs.service');

const UUID_REGEX =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

async function loadItem(req, res, next) {
    const { id } = req.params;

    if (!UUID_REGEX.test(id)) {
        const error = new Error('Invalid club ID format');
        error.status = 400;
        error.code = 'ValidationError';
        return next(error);
    }

    req.item = await service.findById(id);

    next();
}

module.exports = loadItem;