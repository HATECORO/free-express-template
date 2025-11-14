const express = require('express');
const router = express.Router();
const { registerController, loginController, getUserController, verifyEmailController } = require('./conrollers');
const authMiddleware = require('@middleware/authMiddleware');

// 注册
router.post('/register', registerController);

// 登录
router.post('/login', loginController);

// 验证邮箱
router.get('/verify-email', verifyEmailController);

// 获取当前用户信息（需要认证）
router.get('/me', authMiddleware, getUserController);

module.exports = router;

