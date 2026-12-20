const express = require('express');
const controller = require('../controllers/clubs.controller');
const calculatorController = require('../controllers/calculator.controller');
const loadItem = require('../middlewares/load-item');

const router = express.Router();

const clubsRouter = express.Router();

clubsRouter.get('/', controller.list);

clubsRouter.get(
    '/:id',
    loadItem,
    controller.show
);

router.use('/clubs', clubsRouter);

router.get('/calculate', calculatorController.calculate);

module.exports = router;