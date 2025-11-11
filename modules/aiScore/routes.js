const express = require('express');
const router = express.Router();
const controllers = require('./conrollers');

/**
 * POST /api/ai-score/analyze
 * 分析品牌在各大AI平台中的收录情况
 * Body: { brandName: string }
 */
router.post('/analyze', controllers.AnalyzeBrandController);

module.exports = router;

