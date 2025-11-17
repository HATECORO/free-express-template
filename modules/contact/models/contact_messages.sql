-- 联系表单消息表
-- 用于存储用户通过联系表单提交的消息
CREATE TABLE IF NOT EXISTS `contact_messages` (
  `id` INT(11) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `user_id` INT(11) UNSIGNED DEFAULT NULL COMMENT '用户ID（未登录用户为NULL）',
  `name` VARCHAR(100) NOT NULL COMMENT '姓名',
  `email` VARCHAR(255) NOT NULL COMMENT '邮箱',
  `brand` VARCHAR(255) DEFAULT NULL COMMENT '品牌名称（可选）',
  `message` TEXT NOT NULL COMMENT '消息内容',
  `ip_address` VARCHAR(45) DEFAULT NULL COMMENT '用户IP地址',
  `user_agent` VARCHAR(500) DEFAULT NULL COMMENT '用户代理（浏览器信息）',
  `status` ENUM('pending', 'read', 'replied', 'archived') NOT NULL DEFAULT 'pending' COMMENT '状态：pending-待处理, read-已读, replied-已回复, archived-已归档',
  `admin_notes` TEXT DEFAULT NULL COMMENT '管理员备注',
  `replied_at` TIMESTAMP NULL DEFAULT NULL COMMENT '回复时间',
  `replied_by` INT(11) UNSIGNED DEFAULT NULL COMMENT '回复人ID（管理员）',
  `extend_field_1` VARCHAR(255) DEFAULT NULL COMMENT '预留扩展字段1',
  `extend_field_2` VARCHAR(255) DEFAULT NULL COMMENT '预留扩展字段2',
  `extend_field_3` TEXT DEFAULT NULL COMMENT '预留扩展字段3',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_email` (`email`),
  KEY `idx_status` (`status`),
  KEY `idx_created_at` (`created_at`),
  KEY `idx_user_created` (`user_id`, `created_at`),
  CONSTRAINT `fk_contact_messages_user_id` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='联系表单消息表';

