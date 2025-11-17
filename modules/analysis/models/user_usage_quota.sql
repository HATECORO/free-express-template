-- 用户使用配额表
-- 用于记录用户的分析使用次数和配额限制
CREATE TABLE IF NOT EXISTS `user_usage_quota` (
  `id` INT(11) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `user_id` INT(11) UNSIGNED DEFAULT NULL COMMENT '用户ID（未登录用户为NULL，通过IP+UserAgent识别）',
  `ip_address` VARCHAR(45) DEFAULT NULL COMMENT 'IP地址（未登录用户使用）',
  `user_agent_hash` VARCHAR(64) DEFAULT NULL COMMENT 'UserAgent哈希值（未登录用户使用，用于识别同一设备）',
  `quota_type` ENUM('free', 'paid', 'unlimited') NOT NULL DEFAULT 'free' COMMENT '配额类型：free-免费, paid-付费, unlimited-无限',
  `total_quota` INT(11) UNSIGNED NOT NULL DEFAULT 0 COMMENT '总配额（0表示无限制）',
  `used_count` INT(11) UNSIGNED NOT NULL DEFAULT 0 COMMENT '已使用次数',
  `remaining_quota` INT(11) UNSIGNED DEFAULT NULL COMMENT '剩余配额（NULL表示无限制）',
  `reset_at` TIMESTAMP NULL DEFAULT NULL COMMENT '配额重置时间（NULL表示不重置）',
  `expires_at` TIMESTAMP NULL DEFAULT NULL COMMENT '配额过期时间（NULL表示永不过期）',
  `is_active` TINYINT(1) NOT NULL DEFAULT 1 COMMENT '是否激活（1:是, 0:否）',
  `extend_field_1` VARCHAR(255) DEFAULT NULL COMMENT '预留扩展字段1',
  `extend_field_2` VARCHAR(255) DEFAULT NULL COMMENT '预留扩展字段2',
  `extend_field_3` TEXT DEFAULT NULL COMMENT '预留扩展字段3',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_user_id` (`user_id`),
  KEY `idx_ip_user_agent` (`ip_address`, `user_agent_hash`),
  KEY `idx_quota_type` (`quota_type`),
  KEY `idx_is_active` (`is_active`),
  KEY `idx_expires_at` (`expires_at`),
  KEY `idx_created_at` (`created_at`),
  CONSTRAINT `fk_user_usage_quota_user_id` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='用户使用配额表';

