const express = require('express');
const router = express.Router();
const { getProfilePage, getRecordDetailPage, getUserRecordsApi, getRecordDetailApi } = require('./conrollers');
const authMiddleware = require('../../middleware/authMiddleware');

// 页面路由（需要认证）
router.get('/', authMiddleware, getProfilePage);
router.get('/detail/:id', authMiddleware, getRecordDetailPage);

// API路由（需要认证）
router.get('/api/records', authMiddleware, getUserRecordsApi);
router.get('/api/records/:id', authMiddleware, getRecordDetailApi);

module.exports = router;

