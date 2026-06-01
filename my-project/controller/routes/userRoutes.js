const express = require('express');
const userController = require('../userController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

router.get('/profile', authMiddleware, userController.getProfile);
router.put('/profile', authMiddleware, userController.updateProfile);
router.get('/courses', authMiddleware, userController.getMyCourses);

module.exports = router;
