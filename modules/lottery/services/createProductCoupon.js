const { _fetch } = require('@utils/_fetch');
const { getCustomerByEmail } = require('../../shopifyClient/models');
const discountCodeCreate = require('../models/discountCodeCreate');
const { mysql } = require('../models/sqlQueries');
const { queryMysql } = require('@/DBhelper/dbManager');

/**
 * 生成随机优惠码（使用时间戳保证唯一性）
 * @param {string} prefix - 优惠码前缀
 * @param {number} timestampLength - 时间戳编码长度（不包括前缀和随机部分）
 * @param {number} randomLength - 随机字符长度
 * @returns {string} 随机优惠码
 */
const generateRandomCode = (prefix = 'LOTTERY', timestampLength = 8, randomLength = 4) => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // 排除容易混淆的字符（Base32字符集，排除0/O/I/1）
  
  // 1. 获取当前时间戳（毫秒）
  const timestamp = Date.now();
  
  // 2. 将时间戳转换为Base32编码
  let timestampPart = '';
  let num = timestamp;
  while (num > 0 && timestampPart.length < timestampLength) {
    timestampPart = chars[num % chars.length] + timestampPart;
    num = Math.floor(num / chars.length);
  }
  
  // 如果时间戳部分不够长，前面补0（用字符集第一个字符）
  while (timestampPart.length < timestampLength) {
    timestampPart = chars[0] + timestampPart;
  }
  
  // 3. 生成随机部分
  let randomPart = '';
  for (let i = 0; i < randomLength; i++) {
    randomPart += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  
  // 4. 组合：前缀-时间戳部分-随机部分
  return `${prefix}-${timestampPart}${randomPart}`;
};

/**
 * 根据SKU查询商品变体ID
 * @param {object} store - 店铺配置
 * @param {string} sku - 商品SKU
 * @returns {Promise<string|null>} 商品变体ID，如果未找到返回null
 */
const getProductVariantIdBySku = async (store, sku) => {
  try {
    const searchQuery = `sku:${sku}`;
    const result = await _fetch({
      store,
      query: discountCodeCreate.getProductVariantBySku,
      variables: { query: searchQuery }
    });

    if (result.data.productVariants.edges.length > 0) {
      return result.data.productVariants.edges[0].node.id;
    }
    return null;
  } catch (error) {
    console.error('[getProductVariantIdBySku] 查询商品变体失败:', error);
    throw error;
  }
};

/**
 * 创建产品优惠券（根据 discountType 和 discountValue 创建折扣）
 * @param {object} store - 店铺配置
 * @param {string} email - 客户邮箱
 * @param {string} sku - 商品SKU
 * @param {string} prizeId - 奖品ID
 * @param {string} activity - 活动名称
 * @param {string} storeName - 店铺名称（用于记录）
 * @param {number} winRecordId - 中奖记录ID（可选，用于关联）
 * @param {string} discountType - 折扣类型：'percentage' 或 'fixed_amount'
 * @param {number|string} discountValue - 折扣值：percentage 时是 0-1 之间的小数（如 0.1 表示 10%，1 表示 100%），fixed_amount 时是固定金额（字符串，如 "20.00"）
 * @param {string} variantId - 商品变体ID（可选，如果产品有变体则提供）
 * @param {string} productId - 商品ID（可选，如果产品没有变体则提供）
 * @param {string} customerId - 客户ID（可选，如果提供则跳过查询）
 * @param {boolean|object|null} combinesWith - 是否可叠加（true：可叠加所有折扣，false：不可叠加，对象：自定义叠加配置，默认 false）
 * @param {boolean} orderLimit - 是否应用到订单级别（true：订单级别，false：产品级别，默认 false）
 * @param {number|string|null} minimumRequirementAmount - 最低订单金额要求（可选，如 500 表示满500可用）
 * @returns {Promise<object>} 创建的折扣码信息
 */
const createProductCoupon = async (store, email, sku, prizeId, activity, storeName, winRecordId = null, discountType = 'percentage', discountValue = 1, variantId = null, productId = null, customerId = null, combinesWith = true, orderLimit = false, minimumRequirementAmount = null) => {
  try {
    // 1. 查询客户ID（如果未提供）
    if (!customerId) {
      const searchQuery = `email:${email}`;
      const customerResult = await _fetch({
        store,
        query: getCustomerByEmail,
        variables: { query: searchQuery }
      });

      if (customerResult.data.customers.edges.length > 0) {
        customerId = customerResult.data.customers.edges[0].node.id;
      } else {
        // 如果客户不存在，无法创建绑定到客户的折扣码
        throw new Error(`Customer not found for email: ${email}`);
      }
    }

    // 2. 验证折扣类型和值
    if (discountType !== 'percentage' && discountType !== 'fixed_amount') {
      throw new Error(`Invalid discountType: ${discountType}. Must be 'percentage' or 'fixed_amount'`);
    }

    // 3. 生成随机优惠码
    const discountCode = generateRandomCode('LOTTERY', 12);

    // 4. 构建折扣码的items配置
    // 如果 orderLimit 为 true，设置 items: { all: true }（应用到订单级别，所有商品）
    // 如果 orderLimit 为 false 或未设置，则设置 items 为特定产品（应用到产品级别）
    let itemsConfig = null;
    if (orderLimit) {
      // 订单级别：设置 items: { all: true }，折扣应用到所有商品
      itemsConfig = {
        all: true
      };
    } else {
      // 产品级别：需要设置 items 配置，指定折扣应用到哪些产品
      // 如果提供了variantId，使用productVariantsToAdd（有变体的产品）
      // 如果提供了productId，使用productsToAdd（没有变体的产品）
      if (variantId) {
        // 有变体，使用变体ID
        itemsConfig = {
          products: {
            productVariantsToAdd: [variantId]
          }
        };
      } else if (productId) {
        // 没有变体，使用产品ID
        itemsConfig = {
          products: {
            productsToAdd: [productId]
          }
        };
      } else {
        // 如果都没有提供，尝试根据SKU查询（降级方案）
        const queriedVariantId = await getProductVariantIdBySku(store, sku);
        if (queriedVariantId) {
          itemsConfig = {
            products: {
              productVariantsToAdd: [queriedVariantId]
            }
          };
        } else {
          throw new Error(`Product variant or product not found for SKU: ${sku}. Please provide variantId or productId in prize configuration.`);
        }
      }
    }

    // 5. 构建折扣码的 value 配置
    let discountValueConfig;
    if (discountType === 'percentage') {
      // percentage: discountValue 是 0-1 之间的小数（如 0.1 表示 10%，1 表示 100%）
      const percentageValue = parseFloat(discountValue);
      if (isNaN(percentageValue) || percentageValue < 0 || percentageValue > 1) {
        throw new Error(`Invalid discountValue for percentage: ${discountValue}. Must be between 0 and 1`);
      }
      discountValueConfig = {
        percentage: percentageValue
      };
    } else {
      // fixed_amount: discountValue 是固定金额（可以是数字或字符串，如 100 或 "100.00"）
      const amount = parseFloat(discountValue);
      if (isNaN(amount) || amount <= 0) {
        throw new Error(`Invalid discountValue for fixed_amount: ${discountValue}. Must be a positive number`);
      }
      // 格式化为两位小数的字符串（如 "100.00"）
      const amountValue = amount.toFixed(2);
      discountValueConfig = {
        discountAmount: {
          amount: amountValue,
          appliesOnEachItem: false // 固定金额应用到整个订单，不是每个商品
        }
      };
    }

    // 6. 构建最低订单金额要求（如果提供）
    let minimumRequirement = null;
    if (minimumRequirementAmount != null) {
      const minAmount = parseFloat(minimumRequirementAmount);
      if (isNaN(minAmount) || minAmount <= 0) {
        throw new Error(`Invalid minimumRequirementAmount: ${minimumRequirementAmount}. Must be a positive number`);
      }
      // 格式化为两位小数的字符串（如 "500.00"）
      // Shopify API 要求 greaterThanOrEqualToSubtotal 是 Decimal 类型（字符串），不是对象
      // 根据 schema: DiscountMinimumSubtotalInput.greaterThanOrEqualToSubtotal: Decimal
      const minAmountValue = minAmount.toFixed(2);
      minimumRequirement = {
        subtotal: {
          greaterThanOrEqualToSubtotal: minAmountValue
        }
      };
    }

    // 7. 构建折扣码输入
    const basicCodeDiscount = {
      title: `Lottery Prize - ${sku} - ${activity}`,
      code: discountCode,
      customerSelection: {
        customers: {
          add: [customerId]
        }
      },
      customerGets: {
        value: discountValueConfig,
        // items 字段是必需的，根据 orderLimit 设置：
        // - orderLimit 为 true：items: { all: true }（应用到所有商品，订单级别）
        // - orderLimit 为 false：items: { products: {...} }（应用到特定产品，产品级别）
        items: itemsConfig
      },
      // 如果提供了最低订单金额要求，添加 minimumRequirement 字段
      ...(minimumRequirement !== null && { minimumRequirement }),
      // 设置可叠加：根据配置决定是否允许与其他折扣叠加使用
      // combinesWith 为 true：可叠加所有折扣（产品折扣、订单折扣、运费折扣）
      // combinesWith 为 false 或未设置：不可叠加（默认）
      // combinesWith 为对象：自定义叠加配置
      ...(combinesWith === true ? {
        combinesWith: {
          orderDiscounts: true,  // 可与订单折扣叠加
          productDiscounts: true, // 可与产品折扣叠加
          shippingDiscounts: true // 可与运费折扣叠加
        }
      } : (typeof combinesWith === 'object' && combinesWith !== null ? { combinesWith } : {})),
      appliesOncePerCustomer: true, // 每个客户只能使用一次
      usageLimit: 1, // 整个优惠券只能使用1次（总使用次数限制）
      startsAt: new Date().toISOString(),
      endsAt: null // 永不过期，或根据需要设置过期时间
    };

    // 7. 创建折扣码
    const variables = {
      basicCodeDiscount
    };
    
    const result = await _fetch({
      store,
      query: discountCodeCreate.createDiscountCode,
      variables
    });

    // 8. 检查错误
    if (result.data.discountCodeBasicCreate.userErrors && result.data.discountCodeBasicCreate.userErrors.length > 0) {
      const errors = result.data.discountCodeBasicCreate.userErrors;
      console.error('[createProductCoupon] 创建折扣码失败:', errors);
      throw new Error(`Failed to create discount code: ${errors.map(e => e.message).join(', ')}`);
    }

    const discountNode = result.data.discountCodeBasicCreate.codeDiscountNode;
    const createdCode = discountNode.codeDiscount.codes.nodes[0]?.code || discountCode;

    // 9. 记录到数据库
    try {
      await queryMysql(
        mysql.lottery.insertDiscountCodeRecord,
        [
          winRecordId,                    // win_record_id
          email,                          // email
          storeName,                      // store_name
          prizeId,                        // prize_id
          activity,                       // activity
          discountNode.id,                // discount_code_id
          createdCode,                    // discount_code
          variantId || null,              // variant_id
          productId || null,              // product_id
          sku,                            // sku
          customerId,                     // customer_id
          'success',                      // status
          null                            // error_message
        ]
      );
    } catch (recordError) {
      // 记录失败不影响返回结果，但需要记录日志
      console.error('[createProductCoupon] 记录折扣码创建信息失败:', recordError);
    }

    return {
      success: true,
      discountCodeId: discountNode.id,
      discountCode: createdCode,
      variantId: variantId || null,
      productId: productId || null,
      customerId: customerId
    };
  } catch (error) {
    console.error('[createProductCoupon] 创建产品优惠券失败:', error);
    
    // 如果创建失败，也记录到数据库（状态为failed）
    try {
      const errorMessage = error.message || JSON.stringify(error);
      await queryMysql(
        mysql.lottery.insertDiscountCodeRecord,
        [
          winRecordId,                    // win_record_id
          email,                          // email
          storeName,                      // store_name
          prizeId,                        // prize_id
          activity,                       // activity
          null,                           // discount_code_id
          null,                           // discount_code
          variantId || null,              // variant_id
          productId || null,              // product_id
          sku,                            // sku
          null,                           // customer_id
          'failed',                       // status
          errorMessage                    // error_message
        ]
      );
    } catch (recordError) {
      console.error('[createProductCoupon] 记录失败信息失败:', recordError);
    }
    
    throw error;
  }
};

/**
 * 创建 BXGY 折扣码（Buy X Get Y - 买X送Y折扣）
 * @param {object} store - 店铺配置
 * @param {string} email - 客户邮箱
 * @param {string} sku - 商品SKU（用于标题）
 * @param {string} prizeId - 奖品ID
 * @param {string} activity - 活动名称
 * @param {string} storeName - 店铺名称（用于记录）
 * @param {number} winRecordId - 中奖记录ID（可选，用于关联）
 * @param {string} discountType - 折扣类型：'percentage' 或 'fixed_amount'
 * @param {number|string} discountValue - 折扣值：percentage 时是 0-1 之间的小数（如 0.1 表示 10%，1 表示 100%），fixed_amount 时是固定金额
 * @param {string|string[]} requiredProducts - 必须购买的商品ID列表（如 ["gid://shopify/Product/7871448088630"]）
 * @param {number} requiredQuantity - 必须购买的数量（默认 1）
 * @param {string} variantId - 获得折扣的商品变体ID（可选，如 "gid://shopify/ProductVariant/43832130797622"）
 * @param {string} productId - 获得折扣的商品ID（可选，如 "gid://shopify/Product/7871448088630"）
 * @param {string} customerId - 客户ID（可选，如果提供则跳过查询）
 * @param {boolean|object|null} combinesWith - 是否可叠加（true：可叠加所有折扣，false：不可叠加，对象：自定义叠加配置，默认 false）
 * @param {string|string[]|null} discountAppliesTo - 折扣应用到的商品ID列表（可选，优先级最高，如果提供则使用此参数）
 * @param {number} discountQuantity - 折扣应用到的商品数量（默认 1）
 * @returns {Promise<object>} 创建的折扣码信息
 */
const createBxgyCoupon = async (store, email, sku, prizeId, activity, storeName, winRecordId = null, discountType = 'percentage', discountValue = 1, requiredProducts = null, requiredQuantity = 1, variantId = null, productId = null, customerId = null, combinesWith = false, discountAppliesTo = null, discountQuantity = 1) => {
  try {
    // 1. 查询客户ID（如果未提供）
    if (!customerId) {
      const searchQuery = `email:${email}`;
      const customerResult = await _fetch({
        store,
        query: getCustomerByEmail,
        variables: { query: searchQuery }
      });

      if (customerResult.data.customers.edges.length > 0) {
        customerId = customerResult.data.customers.edges[0].node.id;
      } else {
        throw new Error(`Customer not found for email: ${email}`);
      }
    }

    // 2. 验证折扣类型和值
    if (discountType !== 'percentage' && discountType !== 'fixed_amount') {
      throw new Error(`Invalid discountType: ${discountType}. Must be 'percentage' or 'fixed_amount'`);
    }

    // 3. 验证必须购买的商品
    if (!requiredProducts || (Array.isArray(requiredProducts) && requiredProducts.length === 0)) {
      throw new Error('requiredProducts is required for BXGY discount');
    }

    // 4. 生成随机优惠码
    const discountCode = generateRandomCode('LOTTERY', 12);

    // 5. 构建 customerBuys（客户必须购买的商品）
    // 支持产品ID和变体ID，自动识别并分别处理
    const requiredProductsArray = Array.isArray(requiredProducts) ? requiredProducts : [requiredProducts];
    const productIds = [];
    const variantIds = [];
    
    requiredProductsArray.forEach(id => {
      if (id.includes('/ProductVariant/')) {
        variantIds.push(id);
      } else if (id.includes('/Product/')) {
        productIds.push(id);
      } else {
        // 如果格式不正确，尝试作为产品ID处理
        productIds.push(id);
      }
    });
    
    const customerBuysItems = {};
    if (productIds.length > 0 && variantIds.length > 0) {
      // 如果同时有产品ID和变体ID，需要分别处理
      customerBuysItems.products = {};
      if (productIds.length > 0) {
        customerBuysItems.products.productsToAdd = productIds;
      }
      if (variantIds.length > 0) {
        customerBuysItems.products.productVariantsToAdd = variantIds;
      }
    } else if (productIds.length > 0) {
      // 只有产品ID
      customerBuysItems.products = {
        productsToAdd: productIds
      };
    } else if (variantIds.length > 0) {
      // 只有变体ID
      customerBuysItems.products = {
        productVariantsToAdd: variantIds
      };
    } else {
      throw new Error('requiredProducts must contain at least one valid product or variant ID');
    }
    
    const customerBuys = {
      items: customerBuysItems,
      value: {
        quantity: String(requiredQuantity) // UnsignedInt64 需要字符串格式
      }
    };

    // 6. 构建 customerGets（客户获得的折扣）
    // 注意：BXGY 折扣不支持 all: true，必须指定具体的商品或集合
    // 优先级：discountAppliesTo > variantId/productId
    let discountAppliesToArray = null;
    if (discountAppliesTo) {
      // 如果提供了 discountAppliesTo，优先使用
      discountAppliesToArray = Array.isArray(discountAppliesTo) ? discountAppliesTo : [discountAppliesTo];
    } else if (variantId || productId) {
      // 如果没有提供 discountAppliesTo，但提供了 variantId 或 productId，使用这些参数
      discountAppliesToArray = [];
      if (variantId) {
        discountAppliesToArray.push(variantId);
      }
      if (productId && !variantId) {
        // 只有在没有 variantId 的情况下才添加 productId
        discountAppliesToArray.push(productId);
      }
    } else {
      // 如果都没有提供，抛出错误
      throw new Error('customerGets requires either discountAppliesTo, variantId, or productId to be specified');
    }
    
    // 支持产品ID和变体ID，自动识别并分别处理
    const discountProductIds = [];
    const discountVariantIds = [];
    
    discountAppliesToArray.forEach(id => {
      if (id.includes('/ProductVariant/')) {
        discountVariantIds.push(id);
      } else if (id.includes('/Product/')) {
        discountProductIds.push(id);
      } else {
        // 如果格式不正确，尝试作为产品ID处理
        discountProductIds.push(id);
      }
    });
    
    const customerGetsItems = {};
    if (discountProductIds.length > 0 && discountVariantIds.length > 0) {
      // 如果同时有产品ID和变体ID，需要分别处理
      customerGetsItems.products = {};
      if (discountProductIds.length > 0) {
        customerGetsItems.products.productsToAdd = discountProductIds;
      }
      if (discountVariantIds.length > 0) {
        customerGetsItems.products.productVariantsToAdd = discountVariantIds;
      }
    } else if (discountProductIds.length > 0) {
      // 只有产品ID
      customerGetsItems.products = {
        productsToAdd: discountProductIds
      };
    } else if (discountVariantIds.length > 0) {
      // 只有变体ID
      customerGetsItems.products = {
        productVariantsToAdd: discountVariantIds
      };
    } else {
      throw new Error('customerGets must contain at least one valid product or variant ID');
    }

    // 7. 构建折扣值（BXGY 折扣的 effect 字段）
    let discountEffect = null;
    if (discountType === 'percentage') {
      const percentageValue = parseFloat(discountValue);
      if (isNaN(percentageValue) || percentageValue < 0 || percentageValue > 1) {
        throw new Error(`Invalid discountValue for percentage: ${discountValue}. Must be between 0 and 1`);
      }
      discountEffect = {
        percentage: percentageValue
      };
    } else {
      // BXGY 折扣的 fixed_amount 使用 amount 字段（Decimal 类型，字符串）
      const amount = parseFloat(discountValue);
      if (isNaN(amount) || amount <= 0) {
        throw new Error(`Invalid discountValue for fixed_amount: ${discountValue}. Must be a positive number`);
      }
      const amountValue = amount.toFixed(2);
      discountEffect = {
        amount: amountValue
      };
    }

    const customerGets = {
      items: customerGetsItems,
      value: {
        discountOnQuantity: {
          effect: discountEffect,
          quantity: String(discountQuantity) // UnsignedInt64 需要字符串格式
        }
      }
    };

    // 8. 构建 BXGY 折扣码输入
    // 注意：BXGY 折扣需要设置 customerSelection 字段来指定客户选择，不能为空
    // 如果 customerId 存在，限制到特定客户；否则设置为所有客户
    // 注意：customerId 应该总是存在，因为如果查询失败会抛出错误
    const customerSelectionValue = customerId ? {
      customers: {
        add: [customerId]
      }
    } : {
      all: true // 所有客户都可以使用（理论上不会执行到这里，因为 customerId 查询失败会抛出错误）
    };
    
    const bxgyCodeDiscount = {
      title: `Lottery Prize BXGY - ${sku} - ${activity}`,
      code: discountCode,
      customerSelection: customerSelectionValue, // 使用 customerSelection 而不是 context
      customerBuys: customerBuys,
      customerGets: customerGets,
      // 设置可叠加
      ...(combinesWith === true ? {
        combinesWith: {
          orderDiscounts: true,
          productDiscounts: true,
          shippingDiscounts: true
        }
      } : (typeof combinesWith === 'object' && combinesWith !== null ? { combinesWith } : {})),
      appliesOncePerCustomer: true,
      usageLimit: 1,
      startsAt: new Date().toISOString(),
      endsAt: null
    };

    // 9. 创建 BXGY 折扣码
    const variables = {
      bxgyCodeDiscount
    };
    
    const result = await _fetch({
      store,
      query: discountCodeCreate.createBxgyDiscountCode,
      variables
    });

    // 10. 检查错误
    if (result.data.discountCodeBxgyCreate.userErrors && result.data.discountCodeBxgyCreate.userErrors.length > 0) {
      const errors = result.data.discountCodeBxgyCreate.userErrors;
      console.error('[createBxgyCoupon] 创建 BXGY 折扣码失败:', errors);
      throw new Error(`Failed to create BXGY discount code: ${errors.map(e => e.message).join(', ')}`);
    }

    const discountNode = result.data.discountCodeBxgyCreate.codeDiscountNode;
    const createdCode = discountNode.codeDiscount.codes.nodes[0]?.code || discountCode;

    // 11. 记录到数据库
    try {
      await queryMysql(
        mysql.lottery.insertDiscountCodeRecord,
        [
          winRecordId,
          email,
          storeName,
          prizeId,
          activity,
          discountNode.id,
          createdCode,
          null, // variant_id
          requiredProductsArray[0] || null, // product_id（使用第一个必须购买的商品）
          sku,
          customerId,
          'success',
          null
        ]
      );
    } catch (recordError) {
      console.error('[createBxgyCoupon] 记录折扣码创建信息失败:', recordError);
    }

    return {
      success: true,
      discountCodeId: discountNode.id,
      discountCode: createdCode,
      customerId: customerId,
      requiredProducts: requiredProductsArray
    };
  } catch (error) {
    console.error('[createBxgyCoupon] 创建 BXGY 优惠券失败:', error);
    
    // 如果创建失败，也记录到数据库（状态为failed）
    try {
      const errorMessage = error.message || JSON.stringify(error);
      const requiredProductsArray = requiredProducts ? (Array.isArray(requiredProducts) ? requiredProducts : [requiredProducts]) : [];
      await queryMysql(
        mysql.lottery.insertDiscountCodeRecord,
        [
          winRecordId,
          email,
          storeName,
          prizeId,
          activity,
          null,
          null,
          null,
          requiredProductsArray[0] || null,
          sku,
          null,
          'failed',
          errorMessage
        ]
      );
    } catch (recordError) {
      console.error('[createBxgyCoupon] 记录失败信息失败:', recordError);
    }
    
    throw error;
  }
};

module.exports = {
  createProductCoupon,
  createBxgyCoupon,
  generateRandomCode,
  getProductVariantIdBySku
};

