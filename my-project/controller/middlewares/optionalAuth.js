const jwt = require('jsonwebtoken');
const User = require('../../model/User');

async function optionalAuth(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    req.user = null;
    return next();
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);
    req.user = !user || user.status === 'banned'
      ? null
      : {
          ...decoded,
          status: user.status,
          username: user.username,
          avatar_url: user.avatar_url,
        };
  } catch {
    req.user = null;
  }

  return next();
}

module.exports = optionalAuth;
