const express = require('express');
const controller = require('../controllers/calculator.controller');

const router = express.Router();

router.get('/', controller.calculate);

module.exports = router;