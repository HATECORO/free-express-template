const { graphql } = require('../models/sqlQueries');
const { _res } = require('@middleware/errorHandler');

// 根据产品ID或SKU查询产品详情
const getProductByIdOrSku = async (req, res, next) => {
  try {
    const { productId, sku, storeName } = req.query;
    
    // 验证必要参数
    if (!productId && !sku) {
      return _res['400'](res, 'api.common.params_required');
    }
    
    // Get store configuration from request object
    const store = req._store.getStoreByName(storeName);
    if (!store) {
      return _res['400'](res, 'api.shopify.store_not_found');
    }
    
    let query;
    let queryType;
    
    // 根据传入参数选择查询方式
    if (productId) {
      // 通过产品ID查询
      let globalProductId = productId;
      if (!productId.startsWith('gid://shopify/Product/')) {
        globalProductId = `gid://shopify/Product/${productId}`;
      }
      query = graphql.shopify.getProductById.replace('{{productId}}', globalProductId);
      queryType = 'productId';
    } else {
      // 通过SKU查询
      query = graphql.shopify.getProductBySku.replace('{{sku}}', sku);
      queryType = 'sku';
    }
    
    // Send request to Shopify GraphQL API
    const response = await fetch(`https://${store.url}/admin/api/2025-04/graphql.json`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Access-Token': store.token
      },
      body: JSON.stringify({ query })
    });

    const result = await response.json();
    
    // Check for API returned errors
    if (result.errors) {
      console.error('Shopify GraphQL API errors:', result.errors);
      return _res['503'](res, null, {}, result.errors);
    }
    
    let productData;
    let storeInfo = result.data.shop;
    
    if (queryType === 'productId') {
      // 通过产品ID查询的结果
      productData = result.data.product;
      if (!productData) {
        return _res['201'](res);
      }
    } else {
      // 通过SKU查询的结果
      const variants = result.data.productVariants.edges;
      if (!variants || variants.length === 0) {
        return _res['201'](res);
      }
      
      // 从变体中获取产品信息
      const variantNode = variants[0].node;
      productData = variantNode.product;
      
      // 将匹配的变体信息添加到响应中
      productData.matchedVariant = {
        id: variantNode.id,
        title: variantNode.title,
        sku: variantNode.sku,
        barcode: variantNode.barcode,
        price: variantNode.price,
        compareAtPrice: variantNode.compareAtPrice,
        inventoryQuantity: variantNode.inventoryQuantity,
        availableForSale: variantNode.availableForSale,
        taxable: variantNode.taxable,
        position: variantNode.position,
        createdAt: variantNode.createdAt,
        updatedAt: variantNode.updatedAt,
        inventoryPolicy: variantNode.inventoryPolicy,
        selectedOptions: variantNode.selectedOptions,
        image: variantNode.image
      };
    }
    
    // Return product details and store info
    const responseData = {
      product: productData,
      store: storeInfo,
      queryType,
      queryValue: queryType === 'productId' ? productId : sku
    };
    
    return _res['200'](res, responseData);
  } catch (error) {
    console.error('Product query error:', error);
    next(error);
  }
};

module.exports = getProductByIdOrSku; 