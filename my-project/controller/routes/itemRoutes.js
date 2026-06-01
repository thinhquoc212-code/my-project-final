const express = require('express');
const itemController = require('../itemController');

const router = express.Router();

router.get('/', itemController.getAll);

module.exports = router;
