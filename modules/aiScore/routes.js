const express = require('express');
const router = express.Router();
const controllers = require('./conrollers');
const { optionalAuth } = require('../../middleware/authMiddleware');

/**
 * POST /api/ai-score/analyze
 * 分析品牌在各大AI平台中的收录情况
 * Body: { brandName: string }
 * 支持可选认证：如果用户已登录，会记录user_id；如果未登录，user_id为null
 */
router.post('/analyze', optionalAuth, controllers.AnalyzeBrandController);

module.exports = router;

