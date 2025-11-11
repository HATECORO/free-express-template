const { verifyToken } = require('../utils/jwtUtils');

const authMiddleware = (req, res, next) => {
  try {
    const token = req.headers['x-token']
    if (!token) {
      return res.status(401).json({ success: false, message: 'no token' });
    }
    const decoded = verifyToken(token);
    if (!decoded) {
      return res.status(401).json({ success: false, message: 'token invalid or expired' });
    }

    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ success: false, message: 'failed to authenticate' });
  }
};

module.exports = authMiddleware; 