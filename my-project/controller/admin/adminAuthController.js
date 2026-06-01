const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../../model/User');

async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, error: 'Vui lòng nhập email và mật khẩu' });
    }

    const user = await User.findByEmailWithPassword(email);
    if (!user || !['admin', 'instructor'].includes(user.role)) {
      return res.status(401).json({ success: false, error: 'Email hoặc mật khẩu sai' });
    }

    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) {
      return res.status(401).json({ success: false, error: 'Email hoặc mật khẩu sai' });
    }

    const payload = {
      id: user.id,
      email: user.email,
      role: user.role,
      username: user.username,
    };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1d' });

    return res.json({
      success: true,
      data: {
        token,
        user: payload,
      },
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = { login };
