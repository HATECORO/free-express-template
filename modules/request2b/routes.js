const express = require('express');
const router = express.Router();

// Import controllers (elegant index import)
const controllers = require('./conrollers');

// 路由定义
router.get('/requests', controllers.getRequests);

module.exports = router;
