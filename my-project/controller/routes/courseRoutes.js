const express = require('express');
const courseController = require('../courseController');
const authMiddleware = require('../middlewares/authMiddleware');
const optionalAuth = require('../middlewares/optionalAuth');

const router = express.Router();

router.get('/', courseController.getAll);
router.get('/filter', courseController.getFiltered);
router.get('/:id/detail', optionalAuth, courseController.getDetail);
router.get('/:id/my-review', authMiddleware, courseController.getMyReview);
router.post('/:id/review', authMiddleware, courseController.addReview);
router.post('/:id/comment', authMiddleware, courseController.addComment);
router.get('/:id', courseController.getById);

module.exports = router;
