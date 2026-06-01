const express = require('express');
const runeController = require('../runeController');

const router = express.Router();

router.get('/', runeController.getAll);

module.exports = router;
