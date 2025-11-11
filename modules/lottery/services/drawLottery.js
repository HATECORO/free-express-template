const { _res } = require('@middleware/errorHandler');
const fs = require('fs');
const path = require('path');
const prize = require('../prize/prize');
const { mysql } = require('../models/sqlQueries');
const { queryMysql } = require('@/DBhelper/dbManager');

// 抽奖算法函数（基于概率）
const performLotteryDraw = (prizes) => {
  if (!prizes || prizes.length === 0) {
    return null;
  }
  
  // 生成随机数 0-1
  const random = Math.random();
  let cumulativeProbability = 0;
  
  // 按概率抽奖
  for (const prize of prizes) {
    cumulativeProbability += prize.probability;
    if (random <= cumulativeProbability) {
      return prize;
    }
  }
  
  // 如果没有抽中任何奖品，返回null（未中奖）
  return null;
};

// 记录抽奖（未中奖或奖品已用完）
const recordDrawOnly = async (email, storeName, activity, prize, isSubscribed) => {
  try {
    // 存储完整的 prize 对象（包含 productDetail）
    const prizeDetail = JSON.stringify({
      ...prize,
      isSubscribed: isSubscribed
    });
    
    await queryMysql(mysql.lottery.insertDrawRecord, [email, storeName, activity, prizeDetail, null]);
  } catch (error) {
    console.error('记录抽奖失败:', error);
    throw error;
  }
};

// 记录抽奖和中奖
const recordDrawAndWin = async (email, storeName, activity, prize, isSubscribed) => {
  try {
    // 存储完整的 prize 对象（包含 productDetail）
    const prizeDetail = JSON.stringify({
      ...prize,
      isSubscribed: isSubscribed
    });
    
    // 1. 记录抽奖
    await queryMysql(mysql.lottery.insertDrawRecord, [email, storeName, activity, prizeDetail, null]);
    
    // 2. 记录中奖，并返回插入的ID
    const winResult = await queryMysql(mysql.lottery.insertWinRecord, [email, storeName, prize.prizeId, activity, null, prizeDetail]);
    // MySQL2 execute 返回 [rows, fields]，rows 包含 insertId
    const winRecordId = winResult?.insertId || null;
    
    return winRecordId;
  } catch (error) {
    console.error('记录抽奖和中奖失败:', error);
    throw error;
  }
};


const canDrawLottery = async (email, storeName, activity, store, req) => {
  try {
    // 1. 查询用户抽奖记录数量
    const drawCountResult = await queryMysql(mysql.lottery.getUserDrawCount, [email, storeName, activity]);
    const userDrawCount = drawCountResult[0].count;
    
    // 2. 检查用户抽奖次数是否超过限制
    const maxAttempts = (storeName === 'JP' || storeName === 'AU') ? 5 : 1;
    if (userDrawCount >= maxAttempts) {
      return { 
        canDraw: false, 
        reason: 'lottery.max_attempts_reached',
        drawCount: userDrawCount
      };
    }
    
    // 3. 确保用户已订阅（优化：只需一次请求）
    let isSubscribed = true;
    let customerId = null;
    try {
      // 从请求中获取tagName（如果前端传递了的话）
      const tagName = req.body.tagName || null;
      const subscribeResult = await subscribeUser(email, store, tagName);
      customerId = subscribeResult.customerId || null;
    } catch (subscribeError) {
      console.error('[canDrawLottery] 订阅用户失败:', subscribeError);
      // 订阅失败不影响抽奖，继续执行
      isSubscribed = false;
    }
    
    // 4. 返回可以抽奖的状态
    return {
      canDraw: true,
      drawCount: userDrawCount,
      isSubscribed: isSubscribed,
      customerId: customerId, // 返回客户ID，供后续使用
      remainingDraws: maxAttempts - userDrawCount
    };
    
  } catch (error) {
    console.error('[canDrawLottery] 检查抽奖资格失败:', error);
    throw error;
  }
}

// 订阅用户函数（优化版：只需一次请求，内部判断是否已订阅）
const subscribeUser = async (email, store, tagName = null) => {
  const { subscript, updateCustomer, updateCustomerTags, getCustomerByEmail } = require('../../shopifyClient/models');
  const { _fetch } = require('@utils/_fetch');
  
  try {
    // 查询客户是否已存在
    const searchQuery = `email:${email}`;
    const searchResult = await _fetch({ 
      store, 
      query: getCustomerByEmail,
      variables: { query: searchQuery }
    });

    const marketingConsent = {
      marketingState: "SUBSCRIBED",
      marketingOptInLevel: "SINGLE_OPT_IN"
    };

    if (searchResult.data.customers.edges.length > 0) {
      // 客户存在
      const existingCustomer = searchResult.data.customers.edges[0].node;
      const isAlreadySubscribed = existingCustomer.emailMarketingConsent?.marketingState === "SUBSCRIBED";
      
      if (isAlreadySubscribed) {
        return { action: 'already_subscribed', isSubscribed: true, customerId: existingCustomer.id };
      }
      
      // 客户未订阅，更新订阅状态
      const updateVariables = {
        input: {
          customerId: existingCustomer.id,
          emailMarketingConsent: marketingConsent
        }
      };

      await _fetch({ 
        store, 
        query: updateCustomer,
        variables: updateVariables
      });

      // 如果有tagName参数，更新客户标签
      if (tagName) {
        const existingTags = existingCustomer.tags || [];
        const newTags = [...existingTags];
        
        // 如果标签不存在，则添加
        if (!newTags.includes(tagName)) {
          newTags.push(tagName);
        }

        const tagUpdateVariables = {
          input: {
            id: existingCustomer.id,
            tags: newTags
          }
        };

        await _fetch({ 
          store, 
          query: updateCustomerTags,
          variables: tagUpdateVariables
        });
      }
      
      return { action: 'updated', isSubscribed: true, customerId: existingCustomer.id };
    } else {
      // 客户不存在，创建新客户
      const createInput = {
        email: email,
        emailMarketingConsent: marketingConsent
      };

      // 如果有tagName参数，添加标签
      if (tagName) {
        createInput.tags = [tagName];
      }

      const createVariables = {
        input: createInput
      };

      const createResult = await _fetch({ 
        store, 
        query: subscript,
        variables: createVariables
      });

      const createdCustomer = createResult.data.customerCreate.customer;
      const customerId = createdCustomer?.id || null;
      
      return { action: 'created', isSubscribed: true, customerId: customerId };
    }
  } catch (error) {
    console.error('订阅用户失败:', error);
    throw error;
  }
}


const drawLottery = async (req, res, next) => {
  try {
    const { email, storeName, activity } = req.body;
    const store = req._store.getStoreByName(storeName);
    const prizes = prize[storeName];

    if (!store || !prizes) {
      return _res['400'](res, req.t('lottery.store_not_found'));
    }

    // 1.验证email是否正常邮箱格式
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return _res['400'](res, req.t('lottery.invalid_email'));
    }

    // 1.1 验证activity参数
    if (!activity) {
      return _res['400'](res, req.t('lottery.activity_required'));
    }

    // 1.2 过滤出当前活动的奖品
    const activityPrizes = prizes.filter(p => p.activity === activity);
    if (!activityPrizes || activityPrizes.length === 0) {
      return _res['400'](res, req.t('lottery.no_prizes_for_activity'));
    }

    // 2.查询用户是否已参加过抽奖，抽奖次数是否达到上限，奖品数量是否达到上限
    const canDrawResult = await canDrawLottery(email, storeName, activity, store, req);

    if (!canDrawResult.canDraw) {
      return _res['400'](res, req.t(canDrawResult.reason));
    }

    // 3. 执行抽奖算法
    const drawnPrize = performLotteryDraw(activityPrizes);
    
    // 4. 判断是否中奖
    if (!drawnPrize || drawnPrize.prizeId === 'none') {
      // 没中奖，记录抽奖记录
      await recordDrawOnly(email, storeName, activity, drawnPrize || {
        prizeId: 'none',
        name: '谢谢参与',
        type: 'none',
        value: '',
        probability: 0
      }, canDrawResult.isSubscribed);
      
      return _res['200'](res, {
        success: false,
        prizeId: 'none',
        prizeType: 'none',
        prizeValue: '',
        drawTime: new Date().toISOString()
      }, req.t('lottery.thanks_for_participation'));
    }
    
    // 5. 中奖了，检查奖品库存
    const winCountResult = await queryMysql(mysql.lottery.getPrizeWinCount, [storeName, drawnPrize.prizeId, activity]);
    const currentWinCount = winCountResult[0].win_count;
    
    // 6. 如果奖品已达上限，返回未中奖
    if (currentWinCount >= drawnPrize.max) {
      await recordDrawOnly(email, storeName, activity, {
        prizeId: 'none',
        name: '谢谢参与',
        type: 'none',
        value: '',
        probability: 0
      }, canDrawResult.isSubscribed);
      
      return _res['200'](res, {
        success: false,
        prizeId: 'none',
        prizeType: 'none',
        prizeValue: '',
        drawTime: new Date().toISOString()
      }, req.t('lottery.thanks_for_participation'));
    }
    
    // 7. 奖品还有库存，记录抽奖和中奖记录
    const winRecordId = await recordDrawAndWin(email, storeName, activity, drawnPrize, canDrawResult.isSubscribed);
    
    // 8. 如果是 product_coupon 类型，且 shouldCreate 为 true，创建折扣码
    // 如果配置了 requiredProducts，使用 BXGY 折扣类型（Buy X Get Y）
    let discountCodeInfo = null;
    if (drawnPrize.type === 'product_coupon' && drawnPrize.sku && drawnPrize.shouldCreate === true) {
      try {
        // 获取折扣类型和值，默认为 percentage 100%（免费）
        const discountType = drawnPrize.discountType || 'percentage';
        const discountValue = drawnPrize.discountValue !== undefined ? drawnPrize.discountValue : 1;
        // 获取可叠加配置（可选，true：可叠加所有折扣，false：不可叠加，对象：自定义叠加配置，默认 false）
        const combinesWith = drawnPrize.combinesWith !== undefined ? drawnPrize.combinesWith : false;
        // 获取必须购买的商品ID列表（如果配置了，使用 BXGY 折扣类型）
        const requiredProducts = drawnPrize.requiredProducts !== undefined ? drawnPrize.requiredProducts : null;
        
        if (requiredProducts) {
          // 使用 BXGY 折扣类型（Buy X Get Y）
          const { createBxgyCoupon } = require('./createProductCoupon');
          // 获取必须购买的数量（默认 1）
          const requiredQuantity = drawnPrize.requiredQuantity !== undefined ? drawnPrize.requiredQuantity : 1;
          // 优先使用奖品配置中的variantId或productId（支持根级别或productDetail中）
          const variantId = drawnPrize.variantId || drawnPrize.productDetail?.variantId || null;
          const productId = drawnPrize.productId || drawnPrize.productDetail?.productId || null;
          // 获取折扣应用到的商品（可选，优先级最高）
          const discountAppliesTo = drawnPrize.discountAppliesTo !== undefined ? drawnPrize.discountAppliesTo : null;
          // 获取折扣应用到的商品数量（默认 1）
          const discountQuantity = drawnPrize.discountQuantity !== undefined ? drawnPrize.discountQuantity : 1;
          
          discountCodeInfo = await createBxgyCoupon(
            store,
            email,
            drawnPrize.sku,
            drawnPrize.prizeId,
            activity,
            storeName,      // 店铺名称（用于记录）
            winRecordId,   // 中奖记录ID（用于关联）
            discountType,  // 折扣类型：'percentage' 或 'fixed_amount'
            discountValue, // 折扣值
            requiredProducts, // 必须购买的商品ID列表（customerBuys）
            requiredQuantity, // 必须购买的数量
            variantId,     // 获得折扣的商品变体ID（customerGets）
            productId,     // 获得折扣的商品ID（customerGets）
            canDrawResult.customerId, // 传递客户ID，避免重复查询
            combinesWith,  // 是否可叠加（true：可叠加所有折扣，false：不可叠加，对象：自定义叠加配置）
            discountAppliesTo, // 折扣应用到的商品ID列表（可选，优先级最高）
            discountQuantity  // 折扣应用到的商品数量
          );
          console.log(`[drawLottery] 成功为用户 ${email} 创建 BXGY 优惠券: ${discountCodeInfo.discountCode}`);
        } else {
          // 使用标准的 Basic 折扣类型
          const { createProductCoupon } = require('./createProductCoupon');
          // 优先使用奖品配置中的variantId或productId（支持根级别或productDetail中）
          const variantId = drawnPrize.variantId || drawnPrize.productDetail?.variantId || null;
          const productId = drawnPrize.productId || drawnPrize.productDetail?.productId || null;
          
          discountCodeInfo = await createProductCoupon(
            store,
            email,
            drawnPrize.sku,
            drawnPrize.prizeId,
            activity,
            storeName,      // 店铺名称（用于记录）
            winRecordId,   // 中奖记录ID（用于关联）
            discountType,  // 折扣类型：'percentage' 或 'fixed_amount'
            discountValue, // 折扣值
            variantId,     // 如果有变体，传递variantId
            productId,     // 如果没有变体，传递productId
            canDrawResult.customerId, // 传递客户ID，避免重复查询
            combinesWith   // 是否可叠加（true：可叠加所有折扣，false：不可叠加，对象：自定义叠加配置）
          );
          console.log(`[drawLottery] 成功为用户 ${email} 创建产品优惠券: ${discountCodeInfo.discountCode}`);
        }
      } catch (couponError) {
        console.error('[drawLottery] 创建产品优惠券失败:', couponError);
        // 创建优惠券失败不影响中奖记录，但需要记录错误
        // 可以选择返回错误或继续返回中奖结果（不包含优惠码）
        discountCodeInfo = null; // 确保失败时设置为 null
      }
    }
    
    // 9. 返回中奖结果
    const responseData = {
      success: true,
      prizeId: drawnPrize.prizeId,
      prizeType: drawnPrize.type,
      prizeValue: drawnPrize.value,
      prizeSku: drawnPrize.sku,
      drawTime: new Date().toISOString()
    };
    
    // 如果成功创建了折扣码，添加到响应中
    if (discountCodeInfo && discountCodeInfo.success === true) {
      responseData.showDataCode = true
      responseData.prizeValue = discountCodeInfo.discountCode;
      responseData.discountCodeId = discountCodeInfo.discountCodeId;
      console.log(`[drawLottery] 折扣码信息已添加到响应: ${discountCodeInfo.discountCode}`);
    } else {
      console.log(`[drawLottery] 折扣码信息未添加到响应 - discountCodeInfo:`, discountCodeInfo);
    }
    
    return _res['200'](res, responseData, req.t('lottery.congratulations'));


  } catch (error) {
    console.error('抽奖服务错误:', error);
    next(error);
  }
};

module.exports = drawLottery;
