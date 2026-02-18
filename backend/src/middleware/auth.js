const jwt = require('jsonwebtoken');

function authRequired(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: '缺少有效授权令牌' });
  }

  const token = authHeader.slice(7);
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'default_secret');
    req.user = payload;
    return next();
  } catch (error) {
    return res.status(401).json({ message: '令牌无效或已过期' });
  }
}

module.exports = { authRequired };
