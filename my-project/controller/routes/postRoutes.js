const express = require('express');
const postController = require('../postController');

const router = express.Router();

router.get('/', postController.getAll);
router.get('/featured', postController.getFeatured);
router.get('/:slug', postController.getBySlug);

module.exports = router;
