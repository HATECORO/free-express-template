-- 奖品发放记录表
-- 用于记录用户领取奖品（Gift Card）的情况
CREATE TABLE IF NOT EXISTS `shopify_lottery_claims` (
  `id` INT(11) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `win_record_id` INT(11) UNSIGNED NOT NULL COMMENT '关联的中奖记录ID (shopify_lottery_wins.id)',
  `email` VARCHAR(255) NOT NULL COMMENT '原始中奖邮箱',
  `fix_email` VARCHAR(255) DEFAULT NULL COMMENT '修正后的邮箱（如果提供）',
  `target_email` VARCHAR(255) NOT NULL COMMENT '实际发放的目标邮箱',
  `store_name` VARCHAR(100) NOT NULL COMMENT '店铺名称',
  `prize_id` VARCHAR(50) NOT NULL COMMENT '奖品ID',
  `activity` VARCHAR(100) NOT NULL COMMENT '活动标识',
  `gift_card_id` VARCHAR(255) DEFAULT NULL COMMENT 'Shopify Gift Card ID',
  `gift_card_code` VARCHAR(255) DEFAULT NULL COMMENT 'Gift Card 代码',
  `gift_card_balance` DECIMAL(10, 2) DEFAULT NULL COMMENT 'Gift Card 余额',
  `gift_card_currency` VARCHAR(10) DEFAULT NULL COMMENT '货币代码',
  `customer_id` VARCHAR(255) DEFAULT NULL COMMENT '关联的客户ID（如果有）',
  `status` ENUM('success', 'failed') NOT NULL DEFAULT 'success' COMMENT '发放状态',
  `error_message` TEXT DEFAULT NULL COMMENT '错误信息（如果发放失败）',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  KEY `idx_win_record_id` (`win_record_id`),
  KEY `idx_email` (`email`),
  KEY `idx_target_email` (`target_email`),
  KEY `idx_store_prize_activity` (`store_name`, `prize_id`, `activity`),
  KEY `idx_status` (`status`),
  KEY `idx_created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='奖品发放记录表';

