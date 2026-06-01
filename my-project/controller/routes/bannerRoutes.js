const express = require('express');
const bannerController = require('../bannerController');

const router = express.Router();

router.get('/', bannerController.getAll);

module.exports = router;
