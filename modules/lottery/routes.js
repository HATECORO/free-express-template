const express = require('express');
const router = express.Router();
const controllers = require('./conrollers');

// 抽奖路由定义
router.post('/draw', controllers.drawLottery);

// 领取奖品路由
router.post('/claim', controllers.claimPrize);

// 抽奖路由定义
router.post('/draw-rays', controllers.drawRays);

// 检查奖品库存路由
router.post('/check-prize-stock', controllers.checkPrizeStock);

// 查询用户抽奖记录路由
router.post('/user-records', controllers.getUserRecords);

// 查询用户 Gift Card 路由
router.post('/gift-cards', controllers.getGiftCardsByEmail);

module.exports = router;
