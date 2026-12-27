
const express = require('express');
const controller = require('../controllers/clubs.controller');
const calculatorController = require('../controllers/calculator.controller');
const loadItem = require('../middlewares/load-item');
const validate = require('../middlewares/validate');

const router = express.Router();

const clubsRouter = express.Router();

clubsRouter.get('/', controller.list);

clubsRouter.get(
    '/:id',
    loadItem,
    controller.show
);

clubsRouter.post(
    '/',
    validate(controller.clubSchema),
    controller.create
);

clubsRouter.put(
    '/:id',
    loadItem,
    validate(controller.clubSchema),
    controller.update
);

clubsRouter.delete(
    '/:id',
    loadItem,
    controller.remove
);

router.use('/clubs', clubsRouter);

router.get('/calculate', calculatorController.calculate);

module.exports = router;
