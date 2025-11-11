const { _res } = require('@middleware/errorHandler');
const { _fetch } = require('@utils/_fetch');
const { getCustomerByEmail, getGiftCardsByCustomer } = require('../../shopifyClient/models');
const { mysql } = require('../models/sqlQueries');
const { queryMysql } = require('@/DBhelper/dbManager');

/**
 * 根据 email 查询用户的所有 Gift Card
 * 包括：
 * 1. 通过本系统发放的（从数据库查询 gift_card_id）
 * 2. 通过其他途径发放的（从 Shopify 查询所有 gift cards 并过滤）
 */
const getGiftCardsByEmail = async (req, res, next) => {
  try {
    const { email, storeName } = req.body;
    const store = req._store.getStoreByName(storeName);

    if (!store) {
      return _res['400'](res, req.t('lottery.store_not_found'));
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      return _res['400'](res, req.t('lottery.invalid_email'));
    }

    console.log(`[getGiftCardsByEmail] 查询 email: ${email}, store: ${storeName} 的所有 Gift Card`);

    // 1. 先查询 customer ID
    const customerSearchQuery = `email:${email}`;
    const searchResult = await _fetch({
      store,
      query: getCustomerByEmail,
      variables: { query: customerSearchQuery }
    });

    let customerId = null;
    if (searchResult.data && searchResult.data.customers && searchResult.data.customers.edges.length > 0) {
      customerId = searchResult.data.customers.edges[0].node.id;
      console.log(`[getGiftCardsByEmail] 找到 customer ID: ${customerId}`);
    } else {
      console.log(`[getGiftCardsByEmail] 未找到 customer，将尝试通过 note 字段匹配`);
    }

    // 2. 从数据库查询本系统发放的 gift_card_id（用于优先匹配和附加信息）
    // 如果表不存在，跳过此步骤
    let claimRecords = [];
    const claimRecordMap = new Map();
    
    try {
      claimRecords = await queryMysql(
        mysql.lottery.getGiftCardsByEmail,
        [email, email, storeName]
      );
      
      if (claimRecords && claimRecords.length > 0) {
        claimRecords.forEach(record => {
          claimRecordMap.set(record.gift_card_id, record);
        });
        console.log(`[getGiftCardsByEmail] 从数据库查询到 ${claimRecords.length} 条本系统的发放记录`);
      }
    } catch (dbError) {
      // 数据库查询失败（例如表不存在），继续执行
      console.warn(`[getGiftCardsByEmail] 数据库查询失败，将仅从 Shopify 查询:`, dbError.message);
    }

    // 3. 直接用 email 搜索 Shopify gift cards
    // 根据 Shopify 文档，query 参数支持默认搜索多个字段，包括 customer email 和 note
    let allMatchedGiftCards = [];
    let hasNextPage = true;
    let cursor = null;
    const pageSize = 250;
    let totalQueried = 0;

    // 使用 email 作为搜索关键词，结合 status:enabled 条件
    const giftCardsSearchQuery = `${email} status:enabled`;
    console.log(`[getGiftCardsByEmail] 使用搜索条件: ${giftCardsSearchQuery}`);

    // 分页查询
    while (hasNextPage && totalQueried < 1000) {
      const result = await _fetch({
        store,
        query: getGiftCardsByCustomer,
        variables: {
          first: pageSize,
          after: cursor,
          query: giftCardsSearchQuery
        }
      });

      if (result.errors) {
        console.error(`[getGiftCardsByEmail] 查询 Gift Card 失败:`, result.errors);
        return _res['400'](res, req.t('lottery.gift_card_query_failed'), {
          errors: result.errors
        });
      }

      if (!result.data || !result.data.giftCards || !result.data.giftCards.edges) {
        console.log(`[getGiftCardsByEmail] 查询结果为空`);
        break;
      }

      const edges = result.data.giftCards.edges;
      totalQueried += edges.length;

      // Shopify 已经通过 query 参数过滤了，但我们再做一次精确匹配确保准确性
      const matchedInThisPage = edges
        .map(edge => edge.node)
        .filter(giftCard => {
          // 精确匹配条件：
          // 1. customer.id 匹配
          // 2. customer.email 完全匹配
          // 3. note 包含该 email
          // 4. gift_card_id 在数据库记录中
          
          const matchesCustomerId = customerId && giftCard.customer && giftCard.customer.id === customerId;
          const matchesCustomerEmail = giftCard.customer && giftCard.customer.email === email;
          const matchesNote = giftCard.note && giftCard.note.toLowerCase().includes(email.toLowerCase());
          const matchesClaimRecord = claimRecordMap.has(giftCard.id);

          return matchesCustomerId || matchesCustomerEmail || matchesNote || matchesClaimRecord;
        });

      allMatchedGiftCards = allMatchedGiftCards.concat(matchedInThisPage);

      // 更新分页信息
      hasNextPage = result.data.giftCards.pageInfo.hasNextPage;
      if (hasNextPage && edges.length > 0) {
        cursor = result.data.giftCards.pageInfo.endCursor;
      } else {
        hasNextPage = false;
      }

      console.log(`[getGiftCardsByEmail] 已查询 ${totalQueried} 个，过滤后找到 ${allMatchedGiftCards.length} 个匹配`);
    }

    // 4. 直接返回 Shopify 原始数据
    console.log(`[getGiftCardsByEmail] 查询完成，总共找到 ${allMatchedGiftCards.length} 个 Gift Card`);

    if (allMatchedGiftCards.length === 0) {
      return _res['200'](res, {
        email,
        storeName,
        total: 0,
        giftCards: []
      }, req.t('lottery.no_gift_cards'));
    }

    return _res['200'](res, {
      email,
      storeName,
      total: allMatchedGiftCards.length,
      queriedTotal: totalQueried,
      giftCards: allMatchedGiftCards
    }, req.t('lottery.gift_cards_fetched'));

  } catch (error) {
    console.error('[getGiftCardsByEmail] 查询 Gift Card 服务错误:', error);
    next(error);
  }
};

module.exports = getGiftCardsByEmail;
