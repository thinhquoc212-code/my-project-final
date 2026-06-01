const jwt = require('jsonwebtoken');

function adminAuth(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, error: 'Không có token xác thực' });
  }

  try {
    const user = jwt.verify(authHeader.split(' ')[1], process.env.JWT_SECRET);
    if (!['admin', 'instructor'].includes(user.role)) {
      return res.status(403).json({ success: false, error: 'Không có quyền' });
    }
    req.user = user;
    return next();
  } catch {
    return res.status(401).json({ success: false, error: 'Token không hợp lệ' });
  }
}

module.exports = adminAuth;
