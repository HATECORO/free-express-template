const { _res } = require('@middleware/errorHandler');
const prize = require('../prize/prize');
const { mysql } = require('../models/sqlQueries');
const { queryMysql } = require('@/DBhelper/dbManager');
const giftCardCreate = require('../models/giftCardCreate');
const { _fetch } = require('@utils/_fetch');

/**
 * 领取奖品服务
 * 用户提供 email、prizeId、storeName，以及可选的 fixEmail
 * 1. 验证用户是否中奖
 * 2. 获取奖品的 value
 * 3. 为指定的 email (fixEmail 或原 email) 创建 Gift Card
 * 4. 记录发放情况
 */
const claimPrize = async (req, res, next) => {
  try {
    const { email, prizeId, storeName, activity, fixEmail } = req.body;
    const store = req._store.getStoreByName(storeName);
    const prizes = prize[storeName];

    // 验证店铺和奖品配置
    if (!store || !prizes) {
      return _res['400'](res, req.t('lottery.store_not_found'));
    }

    // 1. 验证email格式
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return _res['400'](res, req.t('lottery.invalid_email'));
    }

    // 如果提供了 fixEmail，也要验证格式
    if (fixEmail && !emailRegex.test(fixEmail)) {
      return _res['400'](res, req.t('lottery.invalid_fix_email'));
    }

    // 1.1 验证activity参数
    if (!activity) {
      return _res['400'](res, req.t('lottery.activity_required'));
    }

    // 2. 查询中奖记录
    const winRecords = await queryMysql(
      mysql.lottery.getWinRecordByPrizeAndEmail,
      [email, storeName, prizeId, activity]
    );

    if (!winRecords || winRecords.length === 0) {
      return _res['400'](res, req.t('lottery.no_win_record'));
    }

    const winRecord = winRecords[0];

    // 3. 从奖品配置中获取奖品详情（需要匹配 activity）
    const prizeDetail = prizes.find(p => p.prizeId === prizeId && p.activity === activity);
    if (!prizeDetail) {
      return _res['400'](res, req.t('lottery.prize_not_found'));
    }

    // 4. 验证奖品类型是否为 gift_card
    if (prizeDetail.type !== 'gift_card') {
      return _res['400'](res, req.t('lottery.prize_not_gift_card'));
    }

    // 5. 获取奖品金额 (value)
    const giftCardValue = parseFloat(prizeDetail.value);
    if (isNaN(giftCardValue) || giftCardValue <= 0) {
      return _res['400'](res, req.t('lottery.invalid_prize_value'));
    }

    // 6. 确定要创建 Gift Card 的邮箱
    const targetEmail = fixEmail || email;

    // 7. 先查询客户是否存在
    const { getCustomerByEmail } = require('../../shopifyClient/models');
    const searchQuery = `email:${targetEmail}`;
    const searchResult = await _fetch({
      store,
      query: getCustomerByEmail,
      variables: { query: searchQuery }
    });

    let customerId = null;
    if (searchResult.data.customers.edges.length > 0) {
      customerId = searchResult.data.customers.edges[0].node.id;
    }

    // 8. 创建 Gift Card
    const giftCardInput = {
      initialValue: giftCardValue,
      note: `Lottery prize for ${targetEmail} - Prize: ${prizeDetail.name}`
    };

    // 如果客户存在，关联到客户
    if (customerId) {
      giftCardInput.customerId = customerId;
    }

    const giftCardResult = await _fetch({
      store,
      query: giftCardCreate,
      variables: { input: giftCardInput }
    });

    // 9. 检查是否有错误
    if (giftCardResult.data.giftCardCreate.userErrors && giftCardResult.data.giftCardCreate.userErrors.length > 0) {
      console.error(`[claimPrize] Gift Card 创建失败:`, giftCardResult.data.giftCardCreate.userErrors);
      
      // 记录发放失败
      const errorMessage = JSON.stringify(giftCardResult.data.giftCardCreate.userErrors);
      await queryMysql(
        mysql.lottery.insertClaimRecord,
        [
          winRecord.id,           // win_record_id
          email,                   // email
          fixEmail || null,        // fix_email
          targetEmail,             // target_email
          storeName,               // store_name
          prizeId,                 // prize_id
          activity,                // activity
          null,                    // gift_card_id
          null,                    // gift_card_code
          null,                    // gift_card_balance
          null,                    // gift_card_currency
          customerId || null,      // customer_id
          'failed',                // status
          errorMessage             // error_message
        ]
      );
      
      return _res['400'](res, req.t('lottery.gift_card_create_failed'), {
        errors: giftCardResult.data.giftCardCreate.userErrors
      });
    }

    // 10. Gift Card 创建成功，记录发放信息
    const giftCard = giftCardResult.data.giftCardCreate.giftCard;
    const giftCardCode = giftCardResult.data.giftCardCreate.giftCardCode;

    // 记录发放成功
    try {
      await queryMysql(
        mysql.lottery.insertClaimRecord,
        [
          winRecord.id,                    // win_record_id
          email,                           // email
          fixEmail || null,                // fix_email
          targetEmail,                     // target_email
          storeName,                       // store_name
          prizeId,                         // prize_id
          activity,                        // activity
          giftCard.id,                     // gift_card_id
          giftCardCode,                    // gift_card_code
          parseFloat(giftCard.balance.amount), // gift_card_balance
          giftCard.balance.currencyCode,   // gift_card_currency
          customerId || null,              // customer_id
          'success',                       // status
          null                             // error_message
        ]
      );
    } catch (recordError) {
      // 记录发放信息失败不影响返回结果，但需要记录日志
      console.error('[claimPrize] 记录发放信息失败:', recordError);
    }

    // 11. 返回成功结果
    return _res['200'](res, {
      success: true,
      giftCard: {
        id: giftCard.id,
        code: giftCardCode,
        balance: giftCard.balance.amount,
        currency: giftCard.balance.currencyCode,
        recipientEmail: targetEmail,
        createdAt: giftCard.createdAt,
        expiresOn: giftCard.expiresOn
      },
      prize: {
        prizeId: prizeDetail.prizeId,
        name: prizeDetail.name,
        type: prizeDetail.type,
        value: prizeDetail.value
      }
    }, req.t('lottery.prize_claimed_success'));

  } catch (error) {
    console.error('[claimPrize] 领奖服务错误:', error);
    next(error);
  }
};

module.exports = claimPrize;

