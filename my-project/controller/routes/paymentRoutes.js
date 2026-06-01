const express = require('express');
const paymentController = require('../paymentController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

router.post('/create', authMiddleware, paymentController.createPayment);

module.exports = router;
