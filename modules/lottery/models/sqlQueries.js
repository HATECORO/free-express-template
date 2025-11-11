/**
 * 抽奖模块相关的SQL查询语句
 */

// MySQL查询语句 - 抽奖相关
const mysql = {
  lottery: {
    // 查询用户抽奖记录数量
    getUserDrawCount: 'SELECT COUNT(*) as count FROM shopify_lottery_draws WHERE email = ? AND store_name = ? AND activity = ?',
    
    // 查询用户在指定天数内的抽奖次数
    getUserDrawCountByDays: 'SELECT COUNT(*) as count FROM shopify_lottery_draws WHERE email = ? AND store_name = ? AND activity = ? AND created_at >= DATE_SUB(NOW(), INTERVAL ? DAY)',
    
    // 插入抽奖记录
    insertDrawRecord: `
      INSERT INTO shopify_lottery_draws (email, store_name, activity, prize_detail, \`limit\`) 
      VALUES (?, ?, ?, ?, ?)
    `,
    
    // 查询某个奖品的中奖次数
    getPrizeWinCount: 'SELECT COUNT(*) as win_count FROM shopify_lottery_wins WHERE store_name = ? AND prize_id = ? AND activity = ?',
    
    // 插入中奖记录
    insertWinRecord: `
      INSERT INTO shopify_lottery_wins (email, store_name, prize_id, activity, \`limit\`, prize_detail) 
      VALUES (?, ?, ?, ?, ?, ?)
    `,
    
    // 查询用户的中奖历史
    getUserWinHistory: `
      SELECT prize_id, created_at
      FROM shopify_lottery_wins 
      WHERE email = ? AND store_name = ? AND activity = ?
      ORDER BY created_at DESC
    `,
    
    // 查询所有奖品的中奖统计
    getPrizeWinStats: `
      SELECT prize_id, COUNT(*) as win_count 
      FROM shopify_lottery_wins 
      WHERE store_name = ? AND activity = ?
      GROUP BY prize_id
    `,
    
    // 查询某个奖品的中奖记录
    getPrizeWinRecords: `
      SELECT email, created_at
      FROM shopify_lottery_wins 
      WHERE store_name = ? AND prize_id = ? AND activity = ?
      ORDER BY created_at DESC
    `,
    
    // 查询用户抽奖历史（包含奖品详情）
    getUserDrawHistory: `
      SELECT prize_detail, created_at
      FROM shopify_lottery_draws 
      WHERE email = ? AND store_name = ? AND activity = ?
      ORDER BY created_at DESC
    `,
    
    // 查询用户是否已订阅（从抽奖记录中获取）
    checkUserSubscription: `
      SELECT JSON_EXTRACT(prize_detail, '$.isSubscribed') as is_subscribed 
      FROM shopify_lottery_draws 
      WHERE email = ? AND store_name = ? AND activity = ?
      ORDER BY created_at DESC 
      LIMIT 1
    `,
    
    // 根据 prizeId 和 email 查询中奖记录（已废弃，保留兼容性）
    getWinRecordByPrizeAndEmail: `
      SELECT id, email, store_name, prize_id, activity, created_at
      FROM shopify_lottery_wins 
      WHERE email = ? AND store_name = ? AND prize_id = ? AND activity = ?
      LIMIT 1
    `,
    
    
    // 根据 email、storeName 和 activity 查询所有抽奖记录（从 shopify_lottery_draws）
    getUserDrawRecordsByEmailAndStore: `
      SELECT id, email, store_name, activity, prize_detail, \`limit\`, created_at
      FROM shopify_lottery_draws 
      WHERE email = ? AND store_name = ? AND activity = ?
      ORDER BY created_at DESC
    `,
    
    // 根据 winRecordId 查询中奖记录
    getWinRecordById: `
      SELECT id, email, store_name, prize_id, activity, created_at
      FROM shopify_lottery_wins 
      WHERE id = ? AND email = ? AND store_name = ? AND prize_id = ? AND activity = ?
      LIMIT 1
    `,
    
    // 查询所有未发放的中奖记录（按时间排序，最早的在前）
    getUnclaimedWinRecords: `
      SELECT w.id, w.email, w.store_name, w.prize_id, w.activity, w.created_at
      FROM shopify_lottery_wins w
      LEFT JOIN shopify_lottery_claims c ON w.id = c.win_record_id AND c.status = 'success'
      WHERE w.email = ? 
        AND w.store_name = ? 
        AND w.prize_id = ? 
        AND w.activity = ?
        AND c.id IS NULL
      ORDER BY w.created_at ASC
    `,
    
    // 查询所有未发放的中奖记录（不限制奖品）
    getAllUnclaimedWinRecords: `
      SELECT w.id, w.email, w.store_name, w.prize_id, w.activity, w.created_at
      FROM shopify_lottery_wins w
      LEFT JOIN shopify_lottery_claims c ON w.id = c.win_record_id AND c.status = 'success'
      WHERE w.email = ? 
        AND w.store_name = ? 
        AND w.activity = ?
        AND c.id IS NULL
      ORDER BY w.created_at ASC
    `,
    
    // ========== 奖品发放记录相关查询 ==========
    
    // 插入发放记录
    insertClaimRecord: `
      INSERT INTO shopify_lottery_claims (
        win_record_id, email, fix_email, target_email, store_name, prize_id, activity,
        gift_card_id, gift_card_code, gift_card_balance, gift_card_currency, customer_id,
        status, error_message
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `,
    
    // 查询某个中奖记录是否已经发放过
    checkClaimExists: `
      SELECT id, status, gift_card_id, gift_card_code, created_at
      FROM shopify_lottery_claims 
      WHERE win_record_id = ? AND status = 'success'
      LIMIT 1
    `,
    
    // 查询用户的发放记录
    getUserClaimRecords: `
      SELECT 
        c.id, c.win_record_id, c.email, c.fix_email, c.target_email,
        c.gift_card_id, c.gift_card_code, c.gift_card_balance, c.gift_card_currency,
        c.status, c.error_message, c.created_at,
        w.prize_id, w.activity
      FROM shopify_lottery_claims c
      INNER JOIN shopify_lottery_wins w ON c.win_record_id = w.id
      WHERE c.email = ? AND c.store_name = ?
      ORDER BY c.created_at DESC
    `,
    
    // 查询某个奖品的发放统计
    getPrizeClaimStats: `
      SELECT 
        prize_id,
        COUNT(*) as total_claims,
        SUM(CASE WHEN status = 'success' THEN 1 ELSE 0 END) as success_claims,
        SUM(CASE WHEN status = 'failed' THEN 1 ELSE 0 END) as failed_claims
      FROM shopify_lottery_claims
      WHERE store_name = ? AND prize_id = ? AND activity = ?
      GROUP BY prize_id
    `,
    
    // 查询发放记录详情（包含中奖记录信息）
    getClaimRecordDetail: `
      SELECT 
        c.*,
        w.email as win_email,
        w.created_at as win_created_at
      FROM shopify_lottery_claims c
      INNER JOIN shopify_lottery_wins w ON c.win_record_id = w.id
      WHERE c.id = ?
    `,
    
    // 根据 email 查询所有成功发放的 gift card 记录
    getGiftCardsByEmail: `
      SELECT 
        gift_card_id,
        email,
        fix_email,
        target_email,
        prize_id,
        activity,
        created_at
      FROM shopify_lottery_claims 
      WHERE (email = ? OR target_email = ?) 
        AND store_name = ? 
        AND status = 'success'
        AND gift_card_id IS NOT NULL
      ORDER BY created_at DESC
    `,
    
    // ========== 折扣码创建记录相关查询 ==========
    
    // 插入折扣码创建记录
    insertDiscountCodeRecord: `
      INSERT INTO shopify_lottery_discount_codes (
        win_record_id, email, store_name, prize_id, activity,
        discount_code_id, discount_code, variant_id, product_id, sku, customer_id,
        status, error_message
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `,
    
    // 查询用户的折扣码创建记录
    getUserDiscountCodeRecords: `
      SELECT 
        id, win_record_id, email, store_name, prize_id, activity,
        discount_code_id, discount_code, variant_id, product_id, sku, customer_id,
        status, error_message, created_at
      FROM shopify_lottery_discount_codes 
      WHERE email = ? AND store_name = ?
      ORDER BY created_at DESC
    `,
    
    // 根据中奖记录ID查询折扣码记录
    getDiscountCodeByWinRecordId: `
      SELECT 
        id, discount_code_id, discount_code, variant_id, product_id, sku,
        status, error_message, created_at
      FROM shopify_lottery_discount_codes 
      WHERE win_record_id = ? AND status = 'success'
      LIMIT 1
    `,
    
    // 查询某个奖品的折扣码创建统计
    getPrizeDiscountCodeStats: `
      SELECT 
        prize_id,
        COUNT(*) as total_created,
        SUM(CASE WHEN status = 'success' THEN 1 ELSE 0 END) as success_created,
        SUM(CASE WHEN status = 'failed' THEN 1 ELSE 0 END) as failed_created
      FROM shopify_lottery_discount_codes
      WHERE store_name = ? AND prize_id = ? AND activity = ?
      GROUP BY prize_id
    `,
    
    // 根据折扣码ID查询记录
    getDiscountCodeRecordById: `
      SELECT 
        id, win_record_id, email, store_name, prize_id, activity,
        discount_code_id, discount_code, variant_id, product_id, sku, customer_id,
        status, error_message, created_at
      FROM shopify_lottery_discount_codes 
      WHERE discount_code_id = ?
      LIMIT 1
    `,
    
    // 根据折扣码代码查询记录
    getDiscountCodeRecordByCode: `
      SELECT 
        id, win_record_id, email, store_name, prize_id, activity,
        discount_code_id, discount_code, variant_id, product_id, sku, customer_id,
        status, error_message, created_at
      FROM shopify_lottery_discount_codes 
      WHERE discount_code = ? AND store_name = ?
      LIMIT 1
    `,
    
    // ========== 奖品配置相关查询 ==========
    
    // 根据店铺名称和活动标识查询所有启用的奖品
    getPrizesByStoreAndActivity: `
      SELECT 
        prize_id, store_name, activity, type, value, sku, max, stock, probability,
        title, validate, use_limit, rules, should_create, discount_type, discount_value,
        combines_with, order_limit, minimum_requirement_amount, required_products,
        required_quantity, discount_applies_to, discount_quantity, product_detail,
        variant_id, product_id
      FROM shopify_lottery_prizes 
      WHERE store_name = ? AND activity = ? AND is_active = 1
      ORDER BY probability ASC
    `,
    
    // 根据店铺名称查询所有奖品
    getPrizesByStore: `
      SELECT 
        prize_id, store_name, activity, type, value, sku, max, stock, probability,
        title, validate, use_limit, rules, should_create, discount_type, discount_value,
        combines_with, order_limit, minimum_requirement_amount, required_products,
        required_quantity, discount_applies_to, discount_quantity, product_detail,
        variant_id, product_id
      FROM shopify_lottery_prizes 
      WHERE store_name = ? AND is_active = 1
      ORDER BY activity, probability ASC
    `,
    
    // 根据奖品ID查询奖品详情
    getPrizeById: `
      SELECT 
        prize_id, store_name, activity, type, value, sku, max, stock, probability,
        title, validate, use_limit, rules, should_create, discount_type, discount_value,
        combines_with, order_limit, minimum_requirement_amount, required_products,
        required_quantity, discount_applies_to, discount_quantity, product_detail,
        variant_id, product_id
      FROM shopify_lottery_prizes 
      WHERE prize_id = ? AND store_name = ? AND activity = ? AND is_active = 1
      LIMIT 1
    `,
    
    // 扣减奖品库存（原子操作，确保库存大于0才扣减）
    deductPrizeStock: `
      UPDATE shopify_lottery_prizes 
      SET stock = stock - 1 
      WHERE prize_id = ? AND store_name = ? AND activity = ? AND stock > 0
    `,
    
    // 查询奖品库存
    getPrizeStock: `
      SELECT stock 
      FROM shopify_lottery_prizes 
      WHERE prize_id = ? AND store_name = ? AND activity = ? AND is_active = 1
      LIMIT 1
    `
  }
};

module.exports = {
  mysql
};
