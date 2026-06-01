const jwt = require('jsonwebtoken');
const User = require('../../model/User');

async function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, error: 'Không có token xác thực' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);

    if (!user || user.status === 'banned') {
      return res.status(403).json({ success: false, error: 'Tài khoản bị khoá' });
    }

    req.user = {
      ...decoded,
      status: user.status,
      username: user.username,
      avatar_url: user.avatar_url,
    };
    return next();
  } catch (error) {
    return res.status(401).json({ success: false, error: 'Token không hợp lệ' });
  }
}

module.exports = authMiddleware;
