const { _res } = require('@middleware/errorHandler');
const fs = require('fs');
const path = require('path');
const { mysql } = require('../models/sqlQueries');
const { queryMysql, executeTransaction } = require('@/DBhelper/dbManager');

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

// 过滤可用奖品并归一化概率
const filterAndNormalizePrizes = (prizes) => {
  // 过滤出有库存的奖品
  const availablePrizes = prizes.filter(p => {
    // 排除 'none' 类型和无库存的奖品
    return p.prizeId !== 'none' && p.stock > 0;
  });
  
  if (availablePrizes.length === 0) {
    return [];
  }
  
  // 计算总概率
  const totalProbability = availablePrizes.reduce((sum, p) => sum + p.probability, 0);
  
  // 如果总概率为0，返回空数组
  if (totalProbability === 0) {
    console.warn('[filterAndNormalizePrizes] 警告：所有可用奖品的概率总和为0');
    return [];
  }
  
  // 归一化概率（使概率总和为1）
  const normalizedPrizes = availablePrizes.map(p => ({
    ...p,
    probability: p.probability / totalProbability
  }));
  
  console.log(`[filterAndNormalizePrizes] 过滤前: ${prizes.length} 个奖品, 过滤后: ${normalizedPrizes.length} 个有库存的奖品`);
  
  return normalizedPrizes;
};

// 记录抽奖（未中奖或奖品已用完）
const recordDrawOnly = async (email, storeName, activity, prize, isSubscribed, limit) => {
  try {
    // 存储完整的 prize 对象（包含 productDetail）
    const prizeDetail = JSON.stringify({
      ...prize,
      isSubscribed: isSubscribed
    });
    const limitJson = JSON.stringify(limit);
    
    await queryMysql(mysql.lottery.insertDrawRecord, [email, storeName, activity, prizeDetail, limitJson]);
  } catch (error) {
    console.error('记录抽奖失败:', error);
    throw error;
  }
};

// 记录抽奖和中奖
const recordDrawAndWin = async (email, storeName, activity, prize, isSubscribed, limit) => {
  try {
    // 存储完整的 prize 对象（包含 productDetail）
    const prizeDetail = JSON.stringify({
      ...prize,
      isSubscribed: isSubscribed
    });
    const limitJson = JSON.stringify(limit);
    
    // 1. 记录抽奖
    await queryMysql(mysql.lottery.insertDrawRecord, [email, storeName, activity, prizeDetail, limitJson]);
    
    // 2. 记录中奖
    const winResult = await queryMysql(mysql.lottery.insertWinRecord, [email, storeName, prize.prizeId, activity, limitJson, prizeDetail]);
    const winRecordId = winResult?.insertId || null;
    
    return winRecordId;
  } catch (error) {
    console.error('记录抽奖和中奖失败:', error);
    throw error;
  }
};


const canDrawLottery = async (email, storeName, activity, store, limit, activityPrizes, req) => {
  try {
    // 1. 解析 limit 参数，设置默认值
    const dayLimit = limit?.day ?? 1;
    const countLimit = limit?.count ?? 1;
    
    // 2. 查询用户在指定天数内的抽奖次数
    const drawCountResult = await queryMysql(mysql.lottery.getUserDrawCountByDays, [email, storeName, activity, dayLimit]);
    const userDrawCount = drawCountResult[0].count;
    
    // 3. 检查用户抽奖次数是否超过限制
    if (userDrawCount >= countLimit) {
      return { 
        canDraw: false, 
        reason: 'lottery.max_attempts_reached',
        drawCount: userDrawCount,
        limitDays: dayLimit,
        limitCount: countLimit
      };
    }

    // 4. 检查奖品库存 - 从奖品表检查库存，过滤掉 'none' 类型的奖品（未中奖）
    const validPrizes = activityPrizes.filter(p => p.prizeId !== 'none');
    
    if (validPrizes.length > 0) {
      try {
        // 检查每个有效奖品是否有库存（从奖品表的 stock 字段读取）
        const hasAnyStock = validPrizes.some(prizeItem => {
          return prizeItem.stock > 0;
        });
        
        if (!hasAnyStock) {
          return {
            canDraw: false,
            reason: 'lottery.all_prizes_out_of_stock',
            drawCount: userDrawCount,
            limitDays: dayLimit,
            limitCount: countLimit
          };
        }
      } catch (error) {
        console.error('[canDrawLottery] 检查奖品库存失败:', error);
        // 如果检查失败，假设有库存（避免因查询错误阻止抽奖）
        // 继续执行，允许抽奖
      }
    }

    // 5. 返回可以抽奖的状态
    return {
      canDraw: true,
      drawCount: userDrawCount,
      // isSubscribed: isSubscribed,
      remainingDraws: countLimit - userDrawCount,
      limitDays: dayLimit,
      limitCount: countLimit
    };
    
  } catch (error) {
    console.error('[canDrawLottery] 检查抽奖资格失败:', error);
    throw error;
  }
}



// 从数据库获取奖品配置
const getPrizesFromDatabase = async (storeName, activity) => {
  try {
    const prizesResult = await queryMysql(mysql.lottery.getPrizesByStoreAndActivity, [storeName, activity]);
    
    if (!prizesResult || prizesResult.length === 0) {
      return [];
    }
    
    // 将数据库记录转换为原来的奖品对象格式
    return prizesResult.map(row => {
      const prize = {
        prizeId: row.prize_id,
        value: row.value || '',
        type: row.type,
        sku: row.sku || null,
        max: row.max || 0,
        stock: row.stock !== undefined ? parseInt(row.stock) : 0,
        probability: parseFloat(row.probability) || 0,
        activity: row.activity,
        title: row.title || null,
        validate: row.validate || null,
        useLimit: row.use_limit || null,
        rules: row.rules || null,
        shouldCreate: row.should_create === 1,
        discountType: row.discount_type || null,
        discountValue: row.discount_value ? parseFloat(row.discount_value) : null,
        combinesWith: row.combines_with ? (typeof row.combines_with === 'string' ? JSON.parse(row.combines_with) : row.combines_with) : false,
        orderLimit: row.order_limit === 1,
        minimumRequirementAmount: row.minimum_requirement_amount ? parseFloat(row.minimum_requirement_amount) : null,
        requiredProducts: row.required_products ? (typeof row.required_products === 'string' ? JSON.parse(row.required_products) : row.required_products) : null,
        requiredQuantity: row.required_quantity || null,
        discountAppliesTo: row.discount_applies_to ? (typeof row.discount_applies_to === 'string' ? JSON.parse(row.discount_applies_to) : row.discount_applies_to) : null,
        discountQuantity: row.discount_quantity || null,
        variantId: row.variant_id || null,
        productId: row.product_id || null
      };
      
      // 解析 productDetail（JSON格式）
      if (row.product_detail) {
        try {
          prize.productDetail = typeof row.product_detail === 'string' ? JSON.parse(row.product_detail) : row.product_detail;
        } catch (e) {
          console.error('[getPrizesFromDatabase] 解析 product_detail 失败:', e);
          prize.productDetail = null;
        }
      }
      
      return prize;
    });
  } catch (error) {
    console.error('[getPrizesFromDatabase] 从数据库获取奖品失败:', error);
    throw error;
  }
};

// 扣减积分接口调用
const deductBonusPoints = async (bonusPointsValue, xToken) => {
  try {
    const apiUrl = `${process.env.DCHOMEAPI}/mem-service/api/v1/bigcommerce/change_user_bonus_points`;
    
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Token': xToken
      },
      body: JSON.stringify({
        bonusPointsValue: bonusPointsValue
      })
    });

    const result = await response.json();
    
    return {
      success: result.code === '000000' && result.success === true,
      code: result.code,
    };
  } catch (error) {
    console.error('[deductBonusPoints] 扣减积分接口调用失败:', error);
    return {
      success: false,
      code: 'SYSTEM_ERROR',
    };
  }
};

const drawRays = async (req, res, next) => {
  try {
    const { email, storeName, activity, limit } = req.body;
    const xToken = req.headers['x-token'];
    const store = req._store.getStoreByName(storeName);

    if (!xToken) {
      return _res['400'](res, req.t('lottery.x_token_required'));
    }

    if (!store) {
      return _res['400'](res, req.t('lottery.store_not_found'));
    }

    if (!limit) {
      return _res['400'](res, req.t('lottery.limit_required'));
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

    // 1.2 从数据库获取当前活动的奖品
    const activityPrizes = await getPrizesFromDatabase(storeName, activity);
    if (!activityPrizes || activityPrizes.length === 0) {
      return _res['400'](res, req.t('lottery.no_prizes_for_activity'));
    }

    // 2.查询用户是否已参加过抽奖，抽奖次数是否达到上限，奖品数量是否达到上限
    const canDrawResult = await canDrawLottery(email, storeName, activity, store, limit, activityPrizes, req);

    if (!canDrawResult.canDraw) {
      return _res['400'](res, req.t(canDrawResult.reason));
    }

    // 2.1 扣减积分检查 - 如果 costRays 为 0 或不存在，则跳过扣减操作
    const bonusPointsValue = limit?.costRays;
    if (bonusPointsValue != null && bonusPointsValue > 0) {
      const deductResult = await deductBonusPoints(bonusPointsValue, xToken);
      
      if (!deductResult.success) {
        if (deductResult.code === 'MEM003') {
          // 积分不足
          return _res['400'](res, req.t('lottery.insufficient_bonus_points'));
        } else {
          // 其他错误
          return _res['400'](res, req.t('lottery.bonus_points_deduct_failed'));
        }
      }
    }





    // 3. 过滤可用奖品并归一化概率
    const availablePrizes = filterAndNormalizePrizes(activityPrizes);
    
    // 如果没有可用奖品，返回未中奖
    if (availablePrizes.length === 0) {
      await recordDrawOnly(email, storeName, activity, {
        prizeId: 'none',
        name: '谢谢参与',
        type: 'none',
        value: '',
        probability: 0
      }, null, limit);
      
      return _res['200'](res, {
        success: false,
        prizeId: 'none',
        prizeType: 'none',
        prizeValue: '',
        drawTime: new Date().toISOString()
      }, req.t('lottery.thanks_for_participation'));
    }
    
    // 4. 执行抽奖算法（只从有库存的奖品中抽取）
    const drawnPrize = performLotteryDraw(availablePrizes);
    
    // 5. 判断是否中奖
    if (!drawnPrize || drawnPrize.prizeId === 'none') {
      // 没中奖，记录抽奖记录
      await recordDrawOnly(email, storeName, activity, drawnPrize || {
        prizeId: 'none',
        name: '谢谢参与',
        type: 'none',
        value: '',
        probability: 0
      }, null, limit);
      
      return _res['200'](res, {
        success: false,
        prizeId: 'none',
        prizeType: 'none',
        prizeValue: '',
        drawTime: new Date().toISOString()
      }, req.t('lottery.thanks_for_participation'));
    }
    
    // 6. 使用事务处理库存扣减和中奖记录（确保数据一致性）
    // 注意：在 cluster 模式下，数据库的 WHERE stock > 0 条件 + 行锁机制确保并发安全
    let winRecordId;
    let stockDepleted = false;
    
    try {
      const transactionResult = await executeTransaction(async (connection) => {
        // 6.1 扣减库存（原子操作，确保库存大于0才扣减）
        // SQL: UPDATE ... SET stock = stock - 1 WHERE ... AND stock > 0
        // 在高并发场景下，只有一个请求能成功扣减最后一个库存
        const [deductResult] = await connection.execute(
          mysql.lottery.deductPrizeStock, 
          [drawnPrize.prizeId, storeName, activity]
        );
        
        // 检查是否扣减成功（affectedRows = 0 表示库存已被其他请求扣完）
        if (deductResult.affectedRows === 0) {
          console.log(`[drawRays] 库存已耗尽（并发竞争失败）: ${drawnPrize.prizeId}`);
          // 返回库存不足标志，不抛出错误（让事务正常回滚）
          return { success: false, reason: 'STOCK_DEPLETED' };
        }
        
        console.log(`[drawRays] 库存扣减成功: ${drawnPrize.prizeId}, 受影响行数: ${deductResult.affectedRows}`);
        
        // 6.2 记录抽奖
        const prizeDetail = JSON.stringify({
          ...drawnPrize,
          isSubscribed: null
        });
        const limitJson = JSON.stringify(limit);
        
        await connection.execute(
          mysql.lottery.insertDrawRecord, 
          [email, storeName, activity, prizeDetail, limitJson]
        );
        
        // 6.3 记录中奖
        const [winResult] = await connection.execute(
          mysql.lottery.insertWinRecord, 
          [email, storeName, drawnPrize.prizeId, activity, limitJson, prizeDetail]
        );
        
        const recordId = winResult.insertId;
        console.log(`[drawRays] 中奖记录已创建: winRecordId=${recordId}`);
        
        return { success: true, winRecordId: recordId };
      });
      
      // 检查事务结果
      if (!transactionResult.success) {
        stockDepleted = true;
      } else {
        winRecordId = transactionResult.winRecordId;
      }
      
    } catch (transactionError) {
      // 捕获事务中的其他错误（非库存不足的异常情况）
      console.error(`[drawRays] 事务执行失败:`, transactionError);
      throw transactionError;
    }
    
    // 6.4 如果库存不足（并发竞争失败），直接返回未中奖
    if (stockDepleted) {
      console.log(`[drawRays] 因库存不足返回未中奖给用户: ${email}`);
      
      // 记录抽奖（未中奖）
      await recordDrawOnly(email, storeName, activity, {
        prizeId: 'none',
        name: '谢谢参与',
        type: 'none',
        value: '',
        probability: 0
      }, null, limit);
      
      return _res['200'](res, {
        success: false,
        prizeId: 'none',
        prizeType: 'none',
        prizeValue: '',
        drawTime: new Date().toISOString()
      }, req.t('lottery.thanks_for_participation'));
    }
    
    // 7. 如果是 product_coupon 类型，且 shouldCreate 为 true，创建折扣码
    // 或者如果是 coupon_code 类型，也创建折扣码
    // 如果配置了 requiredProducts，使用 BXGY 折扣类型（Buy X Get Y）
    let discountCodeInfo = null;
    if ((drawnPrize.type === 'product_coupon' && drawnPrize.sku && drawnPrize.shouldCreate === true) || 
        (drawnPrize.type === 'coupon_code')) {
      try {
        // 获取折扣类型和值，默认为 percentage 100%（免费）
        // 支持 discountType 和 discountCodeType 两种字段名
        const discountType = drawnPrize.discountType || drawnPrize.discountCodeType || 'percentage';
        const discountValue = drawnPrize.discountValue !== undefined ? drawnPrize.discountValue : 1;
        // 获取可叠加配置（可选，true：可叠加所有折扣，false：不可叠加，对象：自定义叠加配置，默认 false）
        const combinesWith = drawnPrize.combinesWith !== undefined ? drawnPrize.combinesWith : false;
        // 获取必须购买的商品ID列表（如果配置了，使用 BXGY 折扣类型）
        const requiredProducts = drawnPrize.requiredProducts !== undefined ? drawnPrize.requiredProducts : null;
        // 对于 coupon_code 类型，如果没有 sku，使用 prizeId 作为 sku
        const sku = drawnPrize.sku || drawnPrize.prizeId;
        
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
            sku,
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
            null,          // drawRays 中没有客户ID，让 createBxgyCoupon 自己查询
            combinesWith,  // 是否可叠加（true：可叠加所有折扣，false：不可叠加，对象：自定义叠加配置）
            discountAppliesTo, // 折扣应用到的商品ID列表（可选，优先级最高）
            discountQuantity  // 折扣应用到的商品数量
          );
          console.log(`[drawRays] 成功为用户 ${email} 创建 BXGY 优惠券: ${discountCodeInfo.discountCode}`);
        } else {
          // 使用标准的 Basic 折扣类型
          const { createProductCoupon } = require('./createProductCoupon');
          // 优先使用奖品配置中的variantId或productId（支持根级别或productDetail中）
          const variantId = drawnPrize.variantId || drawnPrize.productDetail?.variantId || null;
          const productId = drawnPrize.productId || drawnPrize.productDetail?.productId || null;
          // 获取 orderLimit，默认为 false（产品级别），coupon_code 类型通常为 true（订单级别）
          const orderLimit = drawnPrize.orderLimit === true;
          // 获取最低订单金额要求（可选，如 500 表示满500可用）
          const minimumRequirementAmount = drawnPrize.minimumRequirementAmount !== undefined ? drawnPrize.minimumRequirementAmount : null;
          
          discountCodeInfo = await createProductCoupon(
            store,
            email,
            sku,
            drawnPrize.prizeId,
            activity,
            storeName,      // 店铺名称（用于记录）
            winRecordId,   // 中奖记录ID（用于关联）
            discountType,  // 折扣类型：'percentage' 或 'fixed_amount'
            discountValue, // 折扣值
            variantId,     // 如果有变体，传递variantId
            productId,     // 如果没有变体，传递productId
            null,          // drawRays 中没有客户ID，让 createProductCoupon 自己查询
            combinesWith,  // 是否可叠加（true：可叠加所有折扣，false：不可叠加，对象：自定义叠加配置）
            orderLimit,    // 是否应用到订单级别
            minimumRequirementAmount // 最低订单金额要求（如 500 表示满500可用）
          );
          console.log(`[drawRays] 成功为用户 ${email} 创建优惠券: ${discountCodeInfo.discountCode}`);
        }
      } catch (couponError) {
        console.error('[drawRays] 创建优惠券失败:', couponError);
        // 创建优惠券失败不影响中奖记录，但需要记录错误
        // 可以选择返回错误或继续返回中奖结果（不包含优惠码）
        discountCodeInfo = null; // 确保失败时设置为 null
      }
    }
    
    // 8. 返回中奖结果
    const responseData = {
      success: true,
      prizeId: drawnPrize.prizeId,
      prizeType: drawnPrize.type,
      prizeValue: drawnPrize.value,
      prizeSku: drawnPrize.sku,
      prizeTitle: drawnPrize.title,
      prizeValidate: drawnPrize.validate,
      prizeUseLimit: drawnPrize.useLimit,
      prizeRules: drawnPrize.rules,
      prizeProductDetail: drawnPrize.productDetail,
      drawTime: new Date().toISOString()
    };
    
    // 如果成功创建了折扣码，添加到响应中
    if (discountCodeInfo && discountCodeInfo.success === true) {
      responseData.showDataCode = true;
      responseData.prizeValue = discountCodeInfo.discountCode;
      responseData.discountCodeId = discountCodeInfo.discountCodeId;
      console.log(`[drawRays] 折扣码信息已添加到响应: ${discountCodeInfo.discountCode}`);
    } else {
      console.log(`[drawRays] 折扣码信息未添加到响应 - discountCodeInfo:`, discountCodeInfo);
    }
    
    return _res['200'](res, responseData, req.t('lottery.congratulations'));


  } catch (error) {
    console.error('抽奖服务错误:', error);
    next(error);
  }
};

module.exports = drawRays;
