const jwt = require('jsonwebtoken');

function generateToken(payload) {
    // 使用JWT_KEY或SECRETKEY环境变量
    const secretKey = process.env.JWT_KEY || process.env.SECRETKEY;
    return jwt.sign(payload, secretKey, { expiresIn: process.env.EXPIREDAY })
}

function verifyToken(token) {
  try {
    // 使用JWT_KEY或SECRETKEY环境变量
    const secretKey = process.env.JWT_KEY || process.env.SECRETKEY;
    const decoded = jwt.verify(token, secretKey);
    return decoded;
  } catch (error) {
    return null;
  }
}

module.exports = {
  generateToken,
  verifyToken,
};