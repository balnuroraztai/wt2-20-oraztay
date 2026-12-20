const express = require('express');
const controller = require('../controllers/clubs.controller');
const validate = require('../middlewares/validate');
const loadItem = require('../middlewares/load-item');

const router = express.Router();

router.get('/', controller.list);

router.get(
    '/new',
    controller.prepareCreate,
    controller.newForm
);

router.post(
    '/',
    controller.prepareCreate,
    validate(controller.clubSchema),
    controller.create
);

router.get(
    '/:id',
    loadItem,
    controller.show
);

router.get(
    '/:id/edit',
    loadItem,
    controller.prepareEdit,
    controller.editForm
);

router.post(
    '/:id',
    loadItem,
    controller.prepareEdit,
    validate(controller.clubSchema),
    controller.update
);

router.post(
    '/:id/delete',
    loadItem,
    controller.remove
);

module.exports = router;