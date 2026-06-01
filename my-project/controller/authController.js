const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { validationResult } = require('express-validator');
const User = require('../model/User');

function success(res, data, status = 200) {
  return res.status(status).json({ success: true, data });
}

function fail(res, status, error) {
  return res.status(status).json({ success: false, error });
}

function getValidationErrors(req) {
  const errors = validationResult(req);

  if (errors.isEmpty()) {
    return null;
  }

  return errors.array().map((error) => error.msg).join(', ');
}

async function register(req, res, next) {
  try {
    const validationError = getValidationErrors(req);
    if (validationError) {
      return fail(res, 400, validationError);
    }

    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return fail(res, 400, 'Vui lòng nhập đầy đủ username, email và password');
    }

    const existedUser = await User.findByEmail(email);
    if (existedUser) {
      return fail(res, 409, 'Email đã được sử dụng');
    }

    const password_hash = await bcrypt.hash(password, 10);
    await User.create({ username, email, password_hash });

    return success(res, { message: 'Đăng ký thành công' }, 201);
  } catch (error) {
    return next(error);
  }
}

async function login(req, res, next) {
  try {
    const validationError = getValidationErrors(req);
    if (validationError) {
      return fail(res, 400, validationError);
    }

    const { email, password } = req.body;

    if (!email || !password) {
      return fail(res, 400, 'Vui lòng nhập email và password');
    }

    const user = await User.findByEmailWithPassword(email);
    if (!user) {
      return fail(res, 401, 'Email hoặc mật khẩu không đúng');
    }

    if (user.status === 'banned') {
      return fail(res, 403, 'Tài khoản bị khoá');
    }

    const isValidPassword = await bcrypt.compare(password, user.password_hash);
    if (!isValidPassword) {
      return fail(res, 401, 'Email hoặc mật khẩu không đúng');
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' },
    );

    return success(res, {
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
        status: user.status,
        avatar_url: user.avatar_url,
      },
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  register,
  login,
};
