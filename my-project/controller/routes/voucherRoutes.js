const express = require('express');
const voucherController = require('../voucherController');

const router = express.Router();

router.post('/validate', voucherController.validate);

module.exports = router;
