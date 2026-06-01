const express = require('express');
const { body } = require('express-validator');
const authController = require('../authController');

const router = express.Router();

router.post(
  '/register',
  [
    body('username')
      .trim()
      .isLength({ min: 3, max: 20 })
      .withMessage('Username phải từ 3 đến 20 ký tự'),
    body('email')
      .isEmail()
      .withMessage('Email không hợp lệ')
      .normalizeEmail(),
    body('password')
      .isLength({ min: 6 })
      .withMessage('Password phải có ít nhất 6 ký tự'),
  ],
  authController.register,
);

router.post(
  '/login',
  [
    body('email')
      .notEmpty()
      .withMessage('Email không được để trống')
      .isEmail()
      .withMessage('Email không hợp lệ')
      .normalizeEmail(),
    body('password')
      .notEmpty()
      .withMessage('Password không được để trống'),
  ],
  authController.login,
);

module.exports = router;
