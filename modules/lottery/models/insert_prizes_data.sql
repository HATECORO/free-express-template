-- 奖品数据迁移 SQL
-- 将 prize.js 文件中的数据插入到 shopify_lottery_prizes 表中
-- 注意：执行前请先执行 shopify_lottery_prizes.sql 创建表结构

-- 辅助函数：转义 SQL 字符串
-- 注意：在实际使用中，请使用参数化查询或转义函数

-- RenogyTest 店铺奖品数据
INSERT INTO `shopify_lottery_prizes` (
  `prize_id`, `store_name`, `activity`, `type`, `value`, `sku`, `max`, `stock`, `probability`,
  `title`, `validate`, `use_limit`, `rules`, `should_create`, `discount_type`, `discount_value`,
  `combines_with`, `order_limit`, `minimum_requirement_amount`, `product_detail`, `variant_id`, `product_id`
) VALUES
('RenogyTest1', 'RenogyTest', 'spring_festival', 'product_coupon', 'AVWRSQ32E8MP', 'RBT12100LFP-M-US', 100, 100, 0.3,
  NULL, NULL, NULL, NULL, 1, 'percentage', 1.00,
  'true', 0, NULL, '{"variantId":"gid://shopify/ProductVariant/43832130797622"}', 'gid://shopify/ProductVariant/43832130797622', NULL),

('RenogyTest2', 'RenogyTest', 'spring_festival', 'product_coupon', '79GPM9TRHBNP', 'RBT12100LFP-H-UK', 100, 100, 0.2,
  NULL, NULL, NULL, NULL, 1, 'percentage', 1.00,
  NULL, 0, NULL, '{"productId":"gid://shopify/Product/7837898637366"}', NULL, 'gid://shopify/Product/7837898637366'),

('RenogyTest3', 'RenogyTest', 'spring_festival', 'coupon_code', 'JA0QT370DAGY', NULL, 100, 100, 0.1,
  NULL, NULL, NULL, NULL, 0, 'fixed_amount', 30.00,
  'true', 1, 500.00, NULL, NULL, NULL),

('RenogyTest4', 'RenogyTest', 'spring_festival', 'coupon_code', 'XR1G2FZZVSH8', NULL, 100, 100, 0.1,
  NULL, NULL, NULL, NULL, 0, NULL, NULL,
  NULL, 0, NULL, NULL, NULL, NULL),

('RenogyTest5', 'RenogyTest', 'spring_festival', 'coupon_code', 'F6N3Y7N15FP8', NULL, 100, 100, 0.1,
  NULL, NULL, NULL, NULL, 0, NULL, NULL,
  NULL, 0, NULL, NULL, NULL, NULL),

('RenogyTest6', 'RenogyTest', 'spring_festival', 'gift_card', '20', NULL, 100, 100, 0.1,
  NULL, NULL, NULL, NULL, 0, NULL, NULL,
  NULL, 0, NULL, NULL, NULL, NULL),

('RenogyTest1-rays', 'RenogyTest', 'spring_festival2', 'product_coupon', 'AVWRSQ32E8MP', 'RBT12100LFP-M-US', 100, 100, 0.3,
  '$30', 'Valid until 2026-06-20', 'Available over $0', 'This is a test rule</br>This is a test rule', 1, 'percentage', 1.00,
  NULL, 0, NULL, '{"name":"Renogy Test 1","sku":"RBT12100LFP-M-US","price":100,"image":"https://www.renogy.com/cdn/shop/files/product-image-1_large.jpg?v=1730716800","link":"https://www.renogy.com/products/renogy-test-1","variantId":"gid://shopify/ProductVariant/43832130797622"}', 'gid://shopify/ProductVariant/43832130797622', NULL),

('RenogyTest3-rays', 'RenogyTest', 'spring_festival2', 'coupon_code', '', NULL, 100, 100, 0.5,
  '$30', 'Valid until 2026-06-20', 'Available over $0', 'This is a test rule</br>This is a test rule', 1, 'fixed_amount', 100.00,
  'true', 1, 500.00, NULL, NULL, NULL);

-- US 店铺奖品数据
INSERT INTO `shopify_lottery_prizes` (
  `prize_id`, `store_name`, `activity`, `type`, `value`, `sku`, `max`, `stock`, `probability`,
  `should_create`, `discount_type`, `discount_value`, `combines_with`, `product_detail`, `product_id`
) VALUES
('bfcm-US-01', 'US', '2025-black-friday', 'coupon_code', '62BF704', NULL, 500, 500, 0.46,
  0, NULL, NULL, NULL, NULL, NULL),

('bfcm-US-02', 'US', '2025-black-friday', 'coupon_code', '37BF271', NULL, 200, 200, 0.18,
  0, NULL, NULL, NULL, NULL, NULL),

('bfcm-US-03', 'US', '2025-black-friday', 'coupon_code', '91BF682', NULL, 10, 10, 0.01,
  0, NULL, NULL, NULL, NULL, NULL),

('bfcm-US-04', 'US', '2025-black-friday', 'product_coupon', '55BF493', 'RBM500-US', 50, 50, 0.05,
  1, 'percentage', 1.00, 'true', '{"productId":"gid://shopify/Product/8031739773043"}', 'gid://shopify/Product/8031739773043'),

('bfcm-US-05', 'US', '2025-black-friday', 'product_coupon', '49BF116', 'RNG-KIT-STARTER100D-WND30-US', 3, 3, 0.003,
  1, 'percentage', 1.00, 'true', '{"productId":"gid://shopify/Product/8031719784563"}', 'gid://shopify/Product/8031719784563'),

('bfcm-US-06', 'US', '2025-black-friday', 'product_coupon', '83BF791', 'RGB02SS-CM-G1-US', 80, 80, 0.07,
  1, 'percentage', 1.00, 'true', '{"productId":"gid://shopify/Product/8031711035507"}', 'gid://shopify/Product/8031711035507'),

('bfcm-US-07', 'US', '2025-black-friday', 'product_coupon', '24BF606', 'RLS01BH-BK-US', 100, 100, 0.09,
  1, 'percentage', 1.00, 'true', '{"productId":"gid://shopify/Product/8031747571827"}', 'gid://shopify/Product/8031747571827');

-- CA 店铺奖品数据
INSERT INTO `shopify_lottery_prizes` (
  `prize_id`, `store_name`, `activity`, `type`, `value`, `sku`, `max`, `stock`, `probability`,
  `should_create`, `discount_type`, `discount_value`, `combines_with`, `product_detail`, `variant_id`, `product_id`
) VALUES
('bfcm-CA-01', 'CA', '2025-black-friday', 'coupon_code', '28BF743', NULL, 500, 500, 0.75,
  0, NULL, NULL, NULL, NULL, NULL, NULL),

('bfcm-CA-02', 'CA', '2025-black-friday', 'product_coupon', '63BF219', 'RAD40ANL-RR08-CA', 100, 100, 0.01,
  1, 'percentage', 1.00, 'true', '{"variantId":"gid://shopify/ProductVariant/47464676131048"}', 'gid://shopify/ProductVariant/47464676131048', NULL),

('bfcm-CA-03', 'CA', '2025-black-friday', 'product_coupon', '47BF805', 'RCB-0WE01-CA', 30, 30, 0.12,
  1, 'percentage', 1.00, 'true', '{"variantId":"gid://shopify/ProductVariant/47464651161832"}', 'gid://shopify/ProductVariant/47464651161832', NULL),

('bfcm-CA-04', 'CA', '2025-black-friday', 'product_coupon', '15BF392', 'RBM500-CA', 20, 20, 0.15,
  1, 'percentage', 1.00, 'true', '{"productId":"gid://shopify/Product/9174729523432"}', NULL, 'gid://shopify/Product/9174729523432'),

('bfcm-CA-05', 'CA', '2025-black-friday', 'product_coupon', '92BF604', 'RSP220LSC-CA', 1, 1, 0.045,
  1, 'percentage', 1.00, 'true', '{"variantId":"gid://shopify/ProductVariant/47681643610344"}', 'gid://shopify/ProductVariant/47681643610344', NULL),

('bfcm-CA-06', 'CA', '2025-black-friday', 'gift_card', '100', NULL, 15, 15, 0.03,
  0, NULL, NULL, NULL, NULL, NULL, NULL),

('bfcm-CA-07', 'CA', '2025-black-friday', 'gift_card', '300', NULL, 5, 5, 0.0,
  0, NULL, NULL, NULL, NULL, NULL, NULL);

-- AU 店铺奖品数据
INSERT INTO `shopify_lottery_prizes` (
  `prize_id`, `store_name`, `activity`, `type`, `value`, `sku`, `max`, `stock`, `probability`,
  `should_create`, `discount_type`, `discount_value`, `combines_with`, `product_detail`, `variant_id`, `product_id`
) VALUES
('bfcm-AU-01', 'AU', '2025-black-friday', 'coupon_code', '25BFCM5', NULL, 500, 500, 0.45,
  0, NULL, NULL, NULL, NULL, NULL, NULL),

('bfcm-AU-02', 'AU', '2025-black-friday', 'product_coupon', 'RPP30GIFT', 'RPP30EF-LN-EC-AU', 50, 50, 0.02,
  1, 'percentage', 1.00, 'true', '{"productId":"gid://shopify/Product/7965310255197"}', NULL, 'gid://shopify/Product/7965310255197'),

('bfcm-AU-03', 'AU', '2025-black-friday', 'product_coupon', 'RSP80GIFT', 'RSP80EF-AU', 25, 25, 0.02,
  1, 'percentage', 1.00, 'true', '{"productId":"gid://shopify/Product/7941093752925"}', NULL, 'gid://shopify/Product/7941093752925'),

('bfcm-AU-04', 'AU', '2025-black-friday', 'coupon_code', '25BFCMS50', NULL, 500, 500, 0.399,
  0, NULL, NULL, NULL, NULL, NULL, NULL),

('bfcm-AU-05', 'AU', '2025-black-friday', 'gift_card', '500', NULL, 5, 5, 0.001,
  0, NULL, NULL, NULL, NULL, NULL, NULL),

('bfcm-AU-07', 'AU', '2025-black-friday', 'product_coupon', 'RBMGIFT', 'RBM500-AU', 19, 19, 0.05,
  1, 'percentage', 1.00, 'true', '{"variantId":"gid://shopify/ProductVariant/43535505358941"}', 'gid://shopify/ProductVariant/43535505358941', NULL),

('bfcm-AU-08', 'AU', '2025-black-friday', 'product_coupon', 'CANVASFR', 'RCB-0WE01-AU', 79, 79, 0.05,
  1, 'percentage', 1.00, 'true', '{"variantId":"gid://shopify/ProductVariant/43535491530845"}', 'gid://shopify/ProductVariant/43535491530845', NULL);

-- JP 店铺奖品数据
INSERT INTO `shopify_lottery_prizes` (
  `prize_id`, `store_name`, `activity`, `type`, `value`, `sku`, `max`, `stock`, `probability`,
  `should_create`, `discount_type`, `discount_value`, `combines_with`, `product_detail`, `product_id`
) VALUES
('bfcm-JP-01', 'JP', '2025-black-friday', 'coupon_code', '25BFCM5', NULL, 500, 500, 0.45,
  0, NULL, NULL, NULL, NULL, NULL),

('bfcm-JP-02', 'JP', '2025-black-friday', 'product_coupon', '0BKDF3', 'DDF-0BKDF3-JP', 100, 100, 0.05,
  1, 'percentage', 1.00, 'true', '{"productId":"gid://shopify/Product/10003657457952"}', 'gid://shopify/Product/10003657457952'),

('bfcm-JP-03', 'JP', '2025-black-friday', 'product_coupon', 'DBD0N3', 'DBD-0N3G2-JP', 100, 100, 0.05,
  1, 'percentage', 1.00, 'true', '{"productId":"gid://shopify/Product/10003657392416"}', 'gid://shopify/Product/10003657392416'),

('bfcm-JP-04', 'JP', '2025-black-friday', 'coupon_code', '25BFCM10', NULL, 500, 500, 0.409,
  0, NULL, NULL, NULL, NULL, NULL),

('bfcm-JP-05', 'JP', '2025-black-friday', 'gift_card', '50000', NULL, 3, 3, 0.001,
  0, NULL, NULL, NULL, NULL, NULL),

('bfcm-JP-07', 'JP', '2025-black-friday', 'product_coupon', '0BK16W', 'DDF-0BK16W-JP', 22, 22, 0.03,
  1, 'percentage', 1.00, 'true', '{"productId":"gid://shopify/Product/10003653755168"}', 'gid://shopify/Product/10003653755168'),

('bfcm-JP-08', 'JP', '2025-black-friday', 'coupon_code', '25BFCM8', NULL, 79, 79, 0.10,
  0, NULL, NULL, NULL, NULL, NULL);

-- UK 店铺奖品数据
INSERT INTO `shopify_lottery_prizes` (
  `prize_id`, `store_name`, `activity`, `type`, `value`, `max`, `stock`, `probability`
) VALUES
('bfcm-UK-01', 'UK', '2025-black-friday', 'coupon_code', '25BFCM5', 9999, 9999, 0.30),
('bfcm-UK-02', 'UK', '2025-black-friday', 'coupon_code', '25BF150', 9999, 9999, 0.25),
('bfcm-UK-03', 'UK', '2025-black-friday', 'coupon_code', '25BF120', 9999, 9999, 0.25),
('bfcm-UK-04', 'UK', '2025-black-friday', 'coupon_code', '25BF600', 9999, 9999, 0.089),
('bfcm-UK-05', 'UK', '2025-black-friday', 'gift_card', '300', 1, 1, 0.001);

-- DE 店铺奖品数据
INSERT INTO `shopify_lottery_prizes` (
  `prize_id`, `store_name`, `activity`, `type`, `value`, `sku`, `max`, `stock`, `probability`,
  `should_create`, `discount_type`, `discount_value`, `combines_with`, `product_detail`, `product_id`
) VALUES
('bfcm-DE-01', 'DE', '2025-black-friday', 'coupon_code', '25BF5', NULL, 9999, 9999, 0.10,
  0, NULL, NULL, NULL, NULL, NULL),

('bfcm-DE-02', 'DE', '2025-black-friday', 'coupon_code', '25BF201', NULL, 9999, 9999, 0.10,
  0, NULL, NULL, NULL, NULL, NULL),

('bfcm-DE-03', 'DE', '2025-black-friday', 'gift_card', '20', NULL, 3, 3, 0.09,
  0, NULL, NULL, NULL, NULL, NULL),

('bfcm-DE-04', 'DE', '2025-black-friday', 'product_coupon', '25BFB9', 'RBT2425LFP', 3, 3, 0.20,
  0, NULL, NULL, NULL, NULL, NULL),

('bfcm-DE-05', 'DE', '2025-black-friday', 'product_coupon', '25BF304', 'RNG-KIT-STCS100D-NC', 5, 5, 0.15,
  1, 'percentage', 1.00, 'true', '{"productId":"gid://shopify/Product/8638202052739"}', 'gid://shopify/Product/8638202052739'),

('bfcm-DE-06', 'DE', '2025-black-friday', 'product_coupon', '25BF453', 'RNG-KIT-BUNDLE100D-WND10', 5, 5, 0.15,
  1, 'percentage', 1.00, 'true', '{"productId":"gid://shopify/Product/8638199464067"}', 'gid://shopify/Product/8638199464067'),

('bfcm-DE-07', 'DE', '2025-black-friday', 'product_coupon', '25BF129', 'RKIT50DST', 10, 10, 0.20,
  1, 'percentage', 1.00, 'true', '{"productId":"gid://shopify/Product/8638198153347"}', 'gid://shopify/Product/8638198153347');

-- EU 店铺奖品数据
INSERT INTO `shopify_lottery_prizes` (
  `prize_id`, `store_name`, `activity`, `type`, `value`, `sku`, `max`, `stock`, `probability`,
  `should_create`, `discount_type`, `discount_value`, `combines_with`, `product_detail`, `product_id`
) VALUES
('bfcm-EU-01', 'EU', '2025-black-friday', 'coupon_code', '25BF5', NULL, 9999, 9999, 0.30,
  0, NULL, NULL, NULL, NULL, NULL),

('bfcm-EU-02', 'EU', '2025-black-friday', 'coupon_code', '25BFM8', NULL, 9999, 9999, 0.30,
  0, NULL, NULL, NULL, NULL, NULL),

('bfcm-EU-03', 'EU', '2025-black-friday', 'coupon_code', '25BFS3', NULL, 9999, 9999, 0.27,
  0, NULL, NULL, NULL, NULL, NULL),

('bfcm-EU-04', 'EU', '2025-black-friday', 'gift_card', '300', NULL, 1, 1, 0.001,
  0, NULL, NULL, NULL, NULL, NULL),

('bfcm-EU-05', 'EU', '2025-black-friday', 'coupon_code', '25BFC10', NULL, 9999, 9999, 0.10,
  0, NULL, NULL, NULL, NULL, NULL),

('bfcm-EU-06', 'EU', '2025-black-friday', 'product_coupon', '25BFC', 'RFM-0MC08', 5, 5, 0.01,
  1, 'percentage', 1.00, 'true', '{"productId":"gid://shopify/Product/8950032957697"}', 'gid://shopify/Product/8950032957697'),

('bfcm-EU-07', 'EU', '2025-black-friday', 'product_coupon', '25BFP', 'RSB2PS-RGP22', 5, 5, 0.01,
  1, 'percentage', 1.00, 'true', '{"productId":"gid://shopify/Product/8827108065537"}', 'gid://shopify/Product/8827108065537');

-- FR 店铺奖品数据
INSERT INTO `shopify_lottery_prizes` (
  `prize_id`, `store_name`, `activity`, `type`, `value`, `sku`, `max`, `stock`, `probability`,
  `should_create`, `discount_type`, `discount_value`, `combines_with`, `product_detail`, `product_id`
) VALUES
('bfcm-FR-01', 'FR', '2025-black-friday', 'coupon_code', '25BF5', NULL, 9999, 9999, 0.35,
  0, NULL, NULL, NULL, NULL, NULL),

('bfcm-FR-02', 'FR', '2025-black-friday', 'coupon_code', '25BFM8', NULL, 9999, 9999, 0.30,
  0, NULL, NULL, NULL, NULL, NULL),

('bfcm-FR-03', 'FR', '2025-black-friday', 'coupon_code', '25BFS3', NULL, 9999, 9999, 0.27,
  0, NULL, NULL, NULL, NULL, NULL),

('bfcm-FR-04', 'FR', '2025-black-friday', 'gift_card', '100', NULL, 1, 1, 0.001,
  0, NULL, NULL, NULL, NULL, NULL),

('bfcm-FR-05', 'FR', '2025-black-friday', 'coupon_code', '25BFC10', NULL, 9999, 9999, 0.05,
  0, NULL, NULL, NULL, NULL, NULL),

('bfcm-FR-06', 'FR', '2025-black-friday', 'product_coupon', '25BFC', 'RFM-0MC08', 5, 5, 0.01,
  1, 'percentage', 1.00, 'true', '{"productId":"gid://shopify/Product/10212387455269"}', 'gid://shopify/Product/10212387455269'),

('bfcm-FR-07', 'FR', '2025-black-friday', 'product_coupon', '25BFP', 'RSB2PS-RGP22', 5, 5, 0.01,
  1, 'percentage', 1.00, 'true', '{"productId":"gid://shopify/Product/9932923961637"}', 'gid://shopify/Product/9932923961637');

-- NL 店铺奖品数据
INSERT INTO `shopify_lottery_prizes` (
  `prize_id`, `store_name`, `activity`, `type`, `value`, `sku`, `max`, `stock`, `probability`,
  `should_create`, `discount_type`, `discount_value`, `combines_with`, `product_detail`, `product_id`
) VALUES
('bfcm-NL-01', 'NL', '2025-black-friday', 'coupon_code', '25BF5', NULL, 9999, 9999, 0.309,
  0, NULL, NULL, NULL, NULL, NULL),

('bfcm-NL-02', 'NL', '2025-black-friday', 'coupon_code', '25BFM8', NULL, 9999, 9999, 0.30,
  0, NULL, NULL, NULL, NULL, NULL),

('bfcm-NL-03', 'NL', '2025-black-friday', 'coupon_code', '25BFS3', NULL, 9999, 9999, 0.25,
  0, NULL, NULL, NULL, NULL, NULL),

('bfcm-NL-04', 'NL', '2025-black-friday', 'gift_card', '100', NULL, 1, 1, 0.001,
  0, NULL, NULL, NULL, NULL, NULL),

('bfcm-NL-05', 'NL', '2025-black-friday', 'coupon_code', '25BFC10', NULL, 9999, 9999, 0.05,
  0, NULL, NULL, NULL, NULL, NULL),

('bfcm-NL-06', 'NL', '2025-black-friday', 'product_coupon', '25BFC', 'RFM-0MC08', 5, 5, 0.04,
  1, 'percentage', 1.00, 'true', '{"productId":"gid://shopify/Product/8666123501722"}', 'gid://shopify/Product/8666123501722'),

('bfcm-NL-07', 'NL', '2025-black-friday', 'product_coupon', '25BFP', 'RSB2PS-RGP22', 5, 5, 0.04,
  0, NULL, NULL, NULL, NULL, NULL);

