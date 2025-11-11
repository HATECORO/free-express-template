/**
 * Shopify和BigCommerce店铺凭证配置
 */
module.exports = {
  stores: [
    {
      storeName: "RenogyTest",
      url: "renogy-test.myshopify.com",
      token: "shpat_REDACTED"
    },
    {
      storeName: "UK",
      url: "renogy-uk.myshopify.com",
      token: "shpat_REDACTED"
    },
    {
      storeName: "DE",
      url: "renogy-de.myshopify.com",
      token: "shpat_REDACTED"
    },
    {
      storeName: "EU",
      url: "renogy-eu.myshopify.com",
      token: "shpat_REDACTED"
    },
    {
      storeName: "CA",
      url: "renogy-ca.myshopify.com",
      token: "shpat_REDACTED"
    },
    {
      storeName: "US",
      url: "rvi38u-rz.myshopify.com",
      token: "shpat_REDACTED"
    },
    {
      storeName: "NL",
      url: "renogy-nl.myshopify.com",
      token: "shpat_REDACTED"
    },
    {
      storeName: "FR",
      url: "renogy-fr.myshopify.com",
      token: "shpat_REDACTED"
    },
    {
      storeName: "JP",
      url: "renogy-jp.myshopify.com",
      token: "shpat_REDACTED"
    },
    {
      storeName: "AU",
      url: "renogy-au.myshopify.com",
      token: "shpat_REDACTED"
    },
    {
      storeName: "ES",
      url: "renogy-es.myshopify.com",
      token: "shpat_REDACTED"
    },
    {
      storeName: "IT",
      url: "renogy-it.myshopify.com",
      token: "shpat_REDACTED"
    },
    {
      storeName: "AllenTest",
      url: "test-checkout-allen-2.myshopify.com",
      token: "shpat_REDACTED"
    },
    {
      storeName: "BCUS",
      platform: "bigcommerce",
      storeHash: "fhnch", 
      clientId: "BIGCOMMERCE_CLIENT_ID_REDACTED",   // 需要替换成实际的客户端ID
      token: "BIGCOMMERCE_TOKEN_REDACTED",   // 需要替换成实际的访问令牌
      apiUrl: "https://api.bigcommerce.com/stores/fhnch/v3/",
      postStore: 'rvi38u-rz'
    }, 
    {
      storeName: "BCJP",
      platform: "bigcommerce",
      storeHash: "hbz73o1vks", 
      clientId: "BIGCOMMERCE_CLIENT_ID_REDACTED",   // 需要替换成实际的客户端ID
      token: "BIGCOMMERCE_TOKEN_REDACTED",   // 需要替换成实际的访问令牌
      apiUrl: "https://api.bigcommerce.com/stores/hbz73o1vks/v3/",
      postStore: 'renogy-jp'
    }, 
    {
      storeName: "BCAU",
      platform: "bigcommerce",
      storeHash: "7q1w4er834", 
      clientId: "BIGCOMMERCE_CLIENT_ID_REDACTED",   // 需要替换成实际的客户端ID
      token: "BIGCOMMERCE_TOKEN_REDACTED",   // 需要替换成实际的访问令牌
      apiUrl: "https://api.bigcommerce.com/stores/7q1w4er834/v3/",
      postStore: 'renogy-au'
    },
  ]
}; 