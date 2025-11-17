const express = require('express');
const router = express.Router();
const { createContactMessageController } = require('./conrollers');
const { optionalAuth } = require('../../middleware/authMiddleware');

// 创建联系消息（支持登录和未登录用户）
router.post('/submit', optionalAuth, createContactMessageController);

module.exports = router;

