const express = require('express');
const postCategoryController = require('../postCategoryController');

const router = express.Router();

router.get('/', postCategoryController.getAll);

module.exports = router;
