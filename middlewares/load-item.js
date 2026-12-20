const service = require('../services/clubs.service');

async function loadItem(req, res, next) {
    req.item = await service.findById(req.params.id);

    next();
}

module.exports = loadItem;