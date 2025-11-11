module.exports = {
    "RenogyTest": [
        {
            "prizeId": 'RenogyTest1',
            "value":"AVWRSQ32E8MP",
            "type": "product_coupon",
            "sku": "RBT12100LFP-M-US",
            "max": 100,
            "probability": 0.3,
            "shouldCreate": true,
            "discountType": "percentage",
            // "requiredProducts": [
            //     "gid://shopify/Product/7871448088630",
            //     "gid://shopify/ProductVariant/43832130797622"
            // ],
            // "discountType": "fixed_amount",
            "discountValue": 1,
            "combinesWith": true,
            "activity": "spring_festival",
            "productDetail": {
                "variantId": "gid://shopify/ProductVariant/43832130797622"
            }
        },
        {
            "prizeId": 'RenogyTest2',
            "value":"79GPM9TRHBNP",
            "type": "product_coupon",
            "sku": "RBT12100LFP-H-UK",
            "max": 100,
            "probability": 0.2,
            "shouldCreate": true,
            "discountType": "percentage",
            // "discountType": "fixed_amount",
            "discountValue": 1,
            "activity": "spring_festival",
            "productDetail": {
                "productId": "gid://shopify/Product/7837898637366"
            }
        },
        {
            "prizeId": 'RenogyTest3',
            "value":"JA0QT370DAGY",
            "type": "coupon_code",
            "max": 100,
            "probability": 0.1,
            "combinesWith": true,
            "discountType": "fixed_amount",
            "discountValue": 30,
            "orderLimit": true,
            "minimumRequirementAmount": 500,
            "activity": "spring_festival"
        },
        {
            "prizeId": 'RenogyTest4',
            "value":"XR1G2FZZVSH8",
            "type": "coupon_code",
            "max": 100,
            "probability": 0.1,
            "activity": "spring_festival"
        },
        {
            "prizeId": 'RenogyTest6',
            "value":"20",
            "type": "gift_card",
            "max": 100,
            "probability": 0.1,
            "activity": "spring_festival"
        },
        {
            "prizeId": 'RenogyTest5',
            "value":"F6N3Y7N15FP8",
            "type": "coupon_code",
            "max": 100,
            "probability": 0.1,
            "activity": "spring_festival"
        },
        {
            "prizeId": 'RenogyTest1-rays',
            "value":"AVWRSQ32E8MP",
            "type": "product_coupon",
            "sku": "RBT12100LFP-M-US",
            "title": "$30",
            "validate": "Valid until 2026-06-20",
            "max": 100,
            "probability": 0.3,
            "activity": "spring_festival2",
            "useLimit": "Available over $0",
            "rules": "This is a test rule</br>This is a test rule",
            "shouldCreate": true,
            "discountType": "percentage",
            // "discountType": "fixed_amount",
            "discountValue": 1,
            "productDetail": {
                "name": "Renogy Test 1",
                "sku": "RBT12100LFP-M-US",
                "price": 100,
                "image": "https://www.renogy.com/cdn/shop/files/product-image-1_large.jpg?v=1730716800",
                "link": "https://www.renogy.com/products/renogy-test-1",
                "variantId": "gid://shopify/ProductVariant/43832130797622"
            }
        },
        // {
        //     "prizeId": 'RenogyTest2-rays',
        //     "value":"79GPM9TRHBNP",
        //     "type": "product_coupon",
        //     "sku": "RBT12300LFP-M-UK",
        //     "max": 100,
        //     "title": "$30",
        //     "useLimit": "Available over $0",
        //     "validate": "Valid until 2026-06-20",
        //     "probability": 0.03,
        //     "activity": "spring_festival2",
        //     "rules": "This is a test rule</br>This is a test rule",
        //     "productDetail": {
        //         "name": "Renogy Test 1",
        //         "sku": "RBT12100LFP-M-US",
        //         "price": 100,
        //         "image": "https://www.renogy.com/cdn/shop/files/product-image-1_large.jpg?v=1730716800",
        //         "link": "https://www.renogy.com/products/renogy-test-1",
        //         "variantId": "1234567890",
        //     }
        // },
        {
            "prizeId": 'RenogyTest3-rays',
            "value":"",
            "type": "coupon_code",
            "max": 100,
            "title": "$30",
            "useLimit": "Available over $0",
            "validate": "Valid until 2026-06-20",
            "probability": 0.5,
            "activity": "spring_festival2",
            "rules": "This is a test rule</br>This is a test rule",
            "orderLimit": true,
            "minimumRequirementAmount": 500,
            "shouldCreate": true,
            "discountType": "fixed_amount",
            "discountValue": 100,
            "combinesWith": true,
        },
        // {
        //     "prizeId": 'RenogyTest4-rays',
        //     "value":"XR1G2FZZVSH8",
        //     "type": "coupon_code",
        //     "max": 100,
        //     "title": "$30",
        //     "useLimit": "Available over $0",
        //     "validate": "Valid until 2026-06-20",
        //     "probability": 0.1,
        //     "activity": "spring_festival2",
        //     "rules": "This is a test rule</br>This is a test rule",
        // },
        // {
        //     "prizeId": 'RenogyTest5-rays',
        //     "value":"F6N3Y7N15FP8",
        //     "type": "coupon_code",
        //     "max": 100,
        //     "title": "$30",
        //     "useLimit": "Available over $0",
        //     "validate": "Valid until 2026-06-20",
        //     "probability": 0.1,
        //     "activity": "spring_festival2",
        //     "rules": "This is a test rule</br>This is a test rule",
        // },
        // {
        //     "prizeId": 'RenogyTest6-rays',
        //     "value":"20",
        //     "type": "gift_card",
        //     "max": 100,
        //     "title": "$20",
        //     "useLimit": "Available over $0",
        //     "validate": "Valid until 2026-06-20",
        //     "probability": 0.1,
        //     "activity": "spring_festival2",
        //     "rules": "This is a test rule</br>This is a test rule",
        // }
    ],
    "US": [
        {
            "prizeId": 'bfcm-US-01',
            "value":"62BF704",
            "type": "coupon_code",
            "max": 500,
            "probability": 0.46,
            "activity": "2025-black-friday"
        },
        {
            "prizeId": 'bfcm-US-02',
            "value":"37BF271",
            "type": "coupon_code",
            "max": 200,
            "probability": 0.18,
            "activity": "2025-black-friday"
        },
        {
            "prizeId": 'bfcm-US-03',
            "value":"91BF682",
            "type": "coupon_code",
            "max": 10,
            "probability": 0.01,
            "activity": "2025-black-friday"
        },
        {
            "prizeId": 'bfcm-US-04',
            "value":"55BF493",
            "type": "product_coupon",
            "sku": "RBM500-US",
            "max": 50,
            "probability": 0.05,
            "activity": "2025-black-friday",
            "shouldCreate": true,
            "discountType": "percentage",
            "discountValue": 1,
            "combinesWith": true,
            "productDetail": {
                "productId": "gid://shopify/Product/8031739773043"
            }
        },
        {
            "prizeId": 'bfcm-US-05',
            "value":"49BF116",
            "type": "product_coupon",
            "sku": "RNG-KIT-STARTER100D-WND30-US",
            "max": 3,
            "probability": 0.003,
            "activity": "2025-black-friday",
            "shouldCreate": true,
            "discountType": "percentage",
            "discountValue": 1,
            "combinesWith": true,
            "productDetail": {
                "productId": "gid://shopify/Product/8031719784563"
            }
        },
        {
            "prizeId": 'bfcm-US-06',
            "value":"83BF791",
            "type": "product_coupon",
            "sku": "RGB02SS-CM-G1-US",
            "max": 80,
            "probability": 0.07,
            "activity": "2025-black-friday",
            "shouldCreate": true,
            "discountType": "percentage",
            "discountValue": 1,
            "combinesWith": true,
            "productDetail": {
                "productId": "gid://shopify/Product/8031711035507"
            }
        },
        {
            "prizeId": 'bfcm-US-07',
            "value":"24BF606",
            "type": "product_coupon",
            "sku": "RLS01BH-BK-US",
            "max": 100,
            "probability": 0.09,
            "activity": "2025-black-friday",
            "shouldCreate": true,
            "discountType": "percentage",
            "discountValue": 1,
            "combinesWith": true,
            "productDetail": {
                "productId": "gid://shopify/Product/8031747571827"
            }
        }
    ],
    "CA": [
        {
            "prizeId": 'bfcm-CA-01',
            "value":"28BF743",
            "type": "coupon_code",
            "max": 500,
            "probability": 0.75,
            "activity": "2025-black-friday"
        },
        {
            "prizeId": 'bfcm-CA-02',
            "value":"63BF219",
            "type": "product_coupon",
            "sku": "RAD40ANL-RR08-CA",
            "max": 100,
            "probability": 0.01,
            "activity": "2025-black-friday",
            "shouldCreate": true,
            "discountType": "percentage",
            "discountValue": 1,
            "combinesWith": true,
            "productDetail": {
                "variantId": "gid://shopify/ProductVariant/47464676131048"
            }
        },
        {
            "prizeId": 'bfcm-CA-03',
            "value":"47BF805",
            "type": "product_coupon",
            "sku": "RCB-0WE01-CA",
            "max": 30,
            "probability": 0.12,
            "activity": "2025-black-friday",
            "shouldCreate": true,
            "discountType": "percentage",
            "discountValue": 1,
            "combinesWith": true,
            "productDetail": {
                "variantId": "gid://shopify/ProductVariant/47464651161832"
            }
        },
        {
            "prizeId": 'bfcm-CA-04',
            "value":"15BF392",
            "type": "product_coupon",
            "sku": "RBM500-CA",
            "max": 20,
            "probability": 0.15,
            "activity": "2025-black-friday",
            "shouldCreate": true,
            "discountType": "percentage",
            "discountValue": 1,
            "combinesWith": true,
            "productDetail": {
                "productId": "gid://shopify/Product/9174729523432"
            }
        },
        {
            "prizeId": 'bfcm-CA-05',
            "value":"92BF604",
            "type": "product_coupon",
            "sku": "RSP220LSC-CA",
            "max": 1,
            "probability": 0.045,
            "activity": "2025-black-friday",
            "shouldCreate": true,
            "discountType": "percentage",
            "discountValue": 1,
            "combinesWith": true,
            "productDetail": {
                "variantId": "gid://shopify/ProductVariant/47681643610344"
            }
        },
        {
            "prizeId": 'bfcm-CA-06',
            "value":"100",
            "type": "gift_card",
            "max": 15,
            "probability": 0.03,
            "activity": "2025-black-friday"
        },
        {
            "prizeId": 'bfcm-CA-07',
            "value":"300",
            "type": "gift_card",
            "max": 5,
            "probability": 0.0,
            "activity": "2025-black-friday"
        }
    ],
    "AU": [
        {
            "prizeId": 'bfcm-AU-01',
            "value":"25BFCM5",
            "type": "coupon_code",
            "max": 500,
            "probability": 0.45,
            "activity": "2025-black-friday"
        },
        {
            "prizeId": 'bfcm-AU-02',
            "value":"RPP30GIFT",
            "type": "product_coupon",
            "sku": "RPP30EF-LN-EC-AU",
            "max": 50,
            "probability": 0.02,
            "activity": "2025-black-friday",
            "shouldCreate": true,
            "discountType": "percentage",
            "discountValue": 1,
            "combinesWith": true,
            "productDetail": {
                "productId": "gid://shopify/Product/7965310255197"
            }
        },
        {
            "prizeId": 'bfcm-AU-03',
            "value":"RSP80GIFT",
            "type": "product_coupon",
            "sku": "RSP80EF-AU",
            "max": 25,
            "probability": 0.02,
            "activity": "2025-black-friday",
            "shouldCreate": true,
            "discountType": "percentage",
            "discountValue": 1,
            "combinesWith": true,
            "productDetail": {
                "productId": "gid://shopify/Product/7941093752925"
            }
        },
        {
            "prizeId": 'bfcm-AU-04',
            "value":"25BFCMS50",
            "type": "coupon_code",
            "max": 500,
            "probability": 0.399,
            "activity": "2025-black-friday"
        },
        {
            "prizeId": 'bfcm-AU-05',
            "value":"500",
            "type": "gift_card",
            "max": 5,
            "probability": 0.001,
            "activity": "2025-black-friday"
        },
        {
            "prizeId": 'bfcm-AU-07',
            "value":"RBMGIFT",
            "type": "product_coupon",
            "sku": "RBM500-AU",
            "max": 19,
            "probability": 0.05,
            "activity": "2025-black-friday",
            "shouldCreate": true,
            "discountType": "percentage",
            "discountValue": 1,
            "combinesWith": true,
            "productDetail": {
                "variantId": "gid://shopify/ProductVariant/43535505358941"
            }
        },
        {
            "prizeId": 'bfcm-AU-08',
            "value":"CANVASFR",
            "type": "product_coupon",
            "sku": "RCB-0WE01-AU",
            "max": 79,
            "probability": 0.05,
            "activity": "2025-black-friday",
            "shouldCreate": true,
            "discountType": "percentage",
            "discountValue": 1,
            "combinesWith": true,
            "productDetail": {
                "variantId": "gid://shopify/ProductVariant/43535491530845"
            }
        }
    ],
    "JP": [
        {
            "prizeId": 'bfcm-JP-01',
            "value":"25BFCM5",
            "type": "coupon_code",
            "max": 500,
            "probability": 0.45,
            "activity": "2025-black-friday"
        },
        {
            "prizeId": 'bfcm-JP-02',
            "value":"0BKDF3",
            "type": "product_coupon",
            "sku": "DDF-0BKDF3-JP",
            "max": 100,
            "probability": 0.05,
            "activity": "2025-black-friday",
            "shouldCreate": true,
            "discountType": "percentage",
            "discountValue": 1,
            "combinesWith": true,
            "productDetail": {
                "productId": "gid://shopify/Product/10003657457952"
            }
        },
        {
            "prizeId": 'bfcm-JP-03',
            "value":"DBD0N3",
            "type": "product_coupon",
            "sku": "DBD-0N3G2-JP",
            "max": 100,
            "probability": 0.05,
            "activity": "2025-black-friday",
            "shouldCreate": true,
            "discountType": "percentage",
            "discountValue": 1,
            "combinesWith": true,
            "productDetail": {
                "productId": "gid://shopify/Product/10003657392416"
            }
        },
        {
            "prizeId": 'bfcm-JP-04',
            "value":"25BFCM10",
            "type": "coupon_code",
            "max": 500,
            "probability": 0.409,
            "activity": "2025-black-friday"
        },
        {
            "prizeId": 'bfcm-JP-05',
            "value":"50000",
            "type": "gift_card",
            "max": 3,
            "probability": 0.001,
            "activity": "2025-black-friday"
        },
        {
            "prizeId": 'bfcm-JP-07',
            "value":"0BK16W",
            "type": "product_coupon",
            "sku": "DDF-0BK16W-JP",
            "max": 22,
            "probability": 0.03,
            "activity": "2025-black-friday",
            "shouldCreate": true,
            "discountType": "percentage",
            "discountValue": 1,
            "combinesWith": true,
            "productDetail": {
                "productId": "gid://shopify/Product/10003653755168"
            }
        },
        {
            "prizeId": 'bfcm-JP-08',
            "value":"25BFCM8",
            "type": "coupon_code",
            "max": 79,
            "probability": 0.10,
            "activity": "2025-black-friday"
        }
    ],
    "UK": [
        {
            "prizeId": 'bfcm-UK-01',
            "value":"25BFCM5",
            "type": "coupon_code",
            "max": 9999,
            "probability": 0.30,
            "activity": "2025-black-friday"
        },
        {
            "prizeId": 'bfcm-UK-02',
            "value":"25BF150",
            "type": "coupon_code",
            "max": 9999,
            "probability": 0.25,
            "activity": "2025-black-friday"
        },
        {
            "prizeId": 'bfcm-UK-03',
            "value":"25BF120",
            "type": "coupon_code",
            "max": 9999,
            "probability": 0.25,
            "activity": "2025-black-friday"
        },
        {
            "prizeId": 'bfcm-UK-04',
            "value":"25BF600",
            "type": "coupon_code",
            "max": 9999,
            "probability": 0.089,
            "activity": "2025-black-friday"
        },
        {
            "prizeId": 'bfcm-UK-05',
            "value":"300",
            "type": "gift_card",
            "max": 1,
            "probability": 0.001,
            "activity": "2025-black-friday"
        },
        // {
        //     "prizeId": 'bfcm-UK-06',
        //     "value":"25BFC",
        //     "type": "product_coupon",
        //     "sku": "RCB-0WE01-UK",
        //     "max": 10,
        //     "probability": 0.05,
        //     "activity": "2025-black-friday"
        // },
        // {
        //     "prizeId": 'bfcm-UK-07',
        //     "value":"25BFM",
        //     "type": "product_coupon",
        //     "sku": "RMC-0BK01-UK",
        //     "max": 10,
        //     "probability": 0.05,
        //     "activity": "2025-black-friday"
        // }
    ],
    "DE": [
        {
            "prizeId": 'bfcm-DE-01',
            "value":"25BF5",
            "type": "coupon_code",
            "max": 9999,
            "probability": 0.10,
            "activity": "2025-black-friday"
        },
        {
            "prizeId": 'bfcm-DE-02',
            "value":"25BF201",
            "type": "coupon_code",
            "max": 9999,
            "probability": 0.10,
            "activity": "2025-black-friday"
        },
        {
            "prizeId": 'bfcm-DE-03',
            "value":"20",
            "type": "gift_card",
            "max": 3,
            "probability": 0.09,
            "activity": "2025-black-friday"
        },
        {
            "prizeId": 'bfcm-DE-04',
            "value":"25BFB9",
            "type": "product_coupon",
            "sku": "RBT2425LFP",
            "max": 3,
            "probability": 0.20,
            "activity": "2025-black-friday"
        },
        {
            "prizeId": 'bfcm-DE-05',
            "value":"25BF304",
            "type": "product_coupon",
            "sku": "RNG-KIT-STCS100D-NC",
            "max": 5,
            "probability": 0.15,
            "activity": "2025-black-friday",
            "shouldCreate": true,
            "discountType": "percentage",
            "discountValue": 1,
            "combinesWith": true,
            "productDetail": {
                "productId": "gid://shopify/Product/8638202052739"
            }
        },
        {
            "prizeId": 'bfcm-DE-06',
            "value":"25BF453",
            "type": "product_coupon",
            "sku": "RNG-KIT-BUNDLE100D-WND10",
            "max": 5,
            "probability": 0.15,
            "activity": "2025-black-friday",
            "shouldCreate": true,
            "discountType": "percentage",
            "discountValue": 1,
            "combinesWith": true,
            "productDetail": {
                "productId": "gid://shopify/Product/8638199464067"
            }
        },
        {
            "prizeId": 'bfcm-DE-07',
            "value":"25BF129",
            "type": "product_coupon",
            "sku": "RKIT50DST",
            "max": 10,
            "probability": 0.20,
            "activity": "2025-black-friday",
            "shouldCreate": true,
            "discountType": "percentage",
            "discountValue": 1,
            "combinesWith": true,
            "productDetail": {
                "productId": "gid://shopify/Product/8638198153347"
            }
        }
    ],
    "EU": [
        {
            "prizeId": 'bfcm-EU-01',
            "value":"25BF5",
            "type": "coupon_code",
            "max": 9999,
            "probability": 0.30,
            "activity": "2025-black-friday"
        },
        {
            "prizeId": 'bfcm-EU-02',
            "value":"25BFM8",
            "type": "coupon_code",
            "max": 9999,
            "probability": 0.30,
            "activity": "2025-black-friday"
        },
        {
            "prizeId": 'bfcm-EU-03',
            "value":"25BFS3",
            "type": "coupon_code",
            "max": 9999,
            "probability": 0.27,
            "activity": "2025-black-friday"
        },
        {
            "prizeId": 'bfcm-EU-04',
            "value":"300",
            "type": "gift_card",
            "max": 1,
            "probability": 0.001,
            "activity": "2025-black-friday"
        },
        {
            "prizeId": 'bfcm-EU-05',
            "value":"25BFC10",
            "type": "coupon_code",
            "max": 9999,
            "probability": 0.10,
            "activity": "2025-black-friday"
        },
        {
            "prizeId": 'bfcm-EU-06',
            "value":"25BFC",
            "type": "product_coupon",
            "sku": "RFM-0MC08",
            "max": 5,
            "probability": 0.01,
            "activity": "2025-black-friday",
            "shouldCreate": true,
            "discountType": "percentage",
            "discountValue": 1,
            "combinesWith": true,
            "productDetail": {
                "productId": "gid://shopify/Product/8950032957697"
            }
        },
        {
            "prizeId": 'bfcm-EU-07',
            "value":"25BFP",
            "type": "product_coupon",
            "sku": "RSB2PS-RGP22",
            "max": 5,
            "probability": 0.01,
            "activity": "2025-black-friday",
            "shouldCreate": true,
            "discountType": "percentage",
            "discountValue": 1,
            "combinesWith": true,
            "productDetail": {
                "productId": "gid://shopify/Product/8827108065537"
            }
        }
    ],
    "FR": [
        {
            "prizeId": 'bfcm-FR-01',
            "value":"25BF5",
            "type": "coupon_code",
            "max": 9999,
            "probability": 0.35,
            "activity": "2025-black-friday"
        },
        {
            "prizeId": 'bfcm-FR-02',
            "value":"25BFM8",
            "type": "coupon_code",
            "max": 9999,
            "probability": 0.30,
            "activity": "2025-black-friday"
        },
        {
            "prizeId": 'bfcm-FR-03',
            "value":"25BFS3",
            "type": "coupon_code",
            "max": 9999,
            "probability": 0.27,
            "activity": "2025-black-friday"
        },
        {
            "prizeId": 'bfcm-FR-04',
            "value":"100",
            "type": "gift_card",
            "max": 1,
            "probability": 0.001,
            "activity": "2025-black-friday"
        },
        {
            "prizeId": 'bfcm-FR-05',
            "value":"25BFC10",
            "type": "coupon_code",
            "max": 9999,
            "probability": 0.05,
            "activity": "2025-black-friday"
        },
        {
            "prizeId": 'bfcm-FR-06',
            "value":"25BFC",
            "type": "product_coupon",
            "sku": "RFM-0MC08",
            "max": 5,
            "probability": 0.01,
            "activity": "2025-black-friday",
            "shouldCreate": true,
            "discountType": "percentage",
            "discountValue": 1,
            "combinesWith": true,
            "productDetail": {
                "productId": "gid://shopify/Product/10212387455269"
            }
        },
        {
            "prizeId": 'bfcm-FR-07',
            "value":"25BFP",
            "type": "product_coupon",
            "sku": "RSB2PS-RGP22",
            "max": 5,
            "probability": 0.01,
            "activity": "2025-black-friday",
            "shouldCreate": true,
            "discountType": "percentage",
            "discountValue": 1,
            "combinesWith": true,
            "productDetail": {
                "productId": "gid://shopify/Product/9932923961637"
            }
        }
    ],
    "NL": [
        {
            "prizeId": 'bfcm-NL-01',
            "value":"25BF5",
            "type": "coupon_code",
            "max": 9999,
            "probability": 0.309,
            "activity": "2025-black-friday"
        },
        {
            "prizeId": 'bfcm-NL-02',
            "value":"25BFM8",
            "type": "coupon_code",
            "max": 9999,
            "probability": 0.30,
            "activity": "2025-black-friday"
        },
        {
            "prizeId": 'bfcm-NL-03',
            "value":"25BFS3",
            "type": "coupon_code",
            "max": 9999,
            "probability": 0.25,
            "activity": "2025-black-friday"
        },
        {
            "prizeId": 'bfcm-NL-04',
            "value":"100",
            "type": "gift_card",
            "max": 1,
            "probability": 0.001,
            "activity": "2025-black-friday"
        },
        {
            "prizeId": 'bfcm-NL-05',
            "value":"25BFC10",
            "type": "coupon_code",
            "max": 9999,
            "probability": 0.05,
            "activity": "2025-black-friday"
        },
        {
            "prizeId": 'bfcm-NL-06',
            "value":"25BFC",
            "type": "product_coupon",
            "sku": "RFM-0MC08",
            "max": 5,
            "probability": 0.04,
            "activity": "2025-black-friday",
            "shouldCreate": true,
            "discountType": "percentage",
            "discountValue": 1,
            "combinesWith": true,
            "productDetail": {
                "productId": "gid://shopify/Product/8666123501722"
            }
        },
        {
            "prizeId": 'bfcm-NL-07',
            "value":"25BFP",
            "type": "product_coupon",
            "sku": "RSB2PS-RGP22",
            "max": 5,
            "probability": 0.04,
            "activity": "2025-black-friday"
        }
    ]
}

