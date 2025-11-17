-- 分析记录表
-- 用于记录用户提交的品牌分析请求和响应
CREATE TABLE IF NOT EXISTS `analysis_records` (
  `id` INT(11) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `user_id` INT(11) UNSIGNED DEFAULT NULL COMMENT '用户ID（未登录用户为NULL）',
  `brand_name` VARCHAR(255) NOT NULL COMMENT '品牌名称',
  `request_data` JSON DEFAULT NULL COMMENT '请求数据（JSON格式，包含所有请求参数）',
  `response_data` JSON DEFAULT NULL COMMENT '响应数据（JSON格式，包含完整的分析结果）',
  `analysis_method` VARCHAR(50) DEFAULT NULL COMMENT '分析方法（gpt/openai/deepseek/simulation/sample）',
  `ai_provider` VARCHAR(50) DEFAULT NULL COMMENT 'AI平台提供商（openai/deepseek等）',
  `overall_score` INT(11) DEFAULT NULL COMMENT '总体评分',
  `ip_address` VARCHAR(45) DEFAULT NULL COMMENT '用户IP地址',
  `user_agent` VARCHAR(500) DEFAULT NULL COMMENT '用户代理（浏览器信息）',
  `status` ENUM('success', 'failed', 'error') NOT NULL DEFAULT 'success' COMMENT '请求状态：success-成功, failed-失败, error-错误',
  `error_message` TEXT DEFAULT NULL COMMENT '错误信息（如果请求失败）',
  `response_time_ms` INT(11) DEFAULT NULL COMMENT '响应时间（毫秒）',
  `extend_field_1` VARCHAR(255) DEFAULT NULL COMMENT '预留扩展字段1',
  `extend_field_2` VARCHAR(255) DEFAULT NULL COMMENT '预留扩展字段2',
  `extend_field_3` TEXT DEFAULT NULL COMMENT '预留扩展字段3',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_brand_name` (`brand_name`),
  KEY `idx_analysis_method` (`analysis_method`),
  KEY `idx_status` (`status`),
  KEY `idx_created_at` (`created_at`),
  KEY `idx_user_created` (`user_id`, `created_at`),
  CONSTRAINT `fk_analysis_records_user_id` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='分析记录表';

