const { queryPg } = require('@/DBhelper/dbManager');
const { postgres } = require('../models/sqlQueries');
const { _res } = require('@middleware/errorHandler');

// 从BigCommerce查询追踪信息和订单详情
const getTrackingAndOrderDetailByTrackingNoFromBC = async (req, res, next) => {
  try {
    const { trackingNo, storeName, noOrder } = req.query;

    // Get store configuration from request object
    const store = req._store.getStoreByName(storeName);
    if (!store) {
      return _res['400'](res);
    }
    const queryUrl = store.postStore

    const orderTracks = await queryPg(
      postgres.shopify.getOrderTrackByTrackingNo,
      [trackingNo, queryUrl]
    );

    if (!orderTracks || orderTracks.length <= 0) return _res['201'](res);

    const orderTrack = orderTracks[0];

    if (noOrder) {
      return _res['200'](res, orderTrack);
    } 
    const orderId = orderTrack.orderNo;

    if (!orderId) return _res['201'](res);

    // 获取订单基本信息
    const orderApiUrl = `https://api.bigcommerce.com/stores/${store.storeHash}/v2/orders/${orderId}`;
    
    const response = await fetch(orderApiUrl, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'X-Auth-Client': store.clientId,
        'X-Auth-Token': store.token,
        'Accept': 'application/json'
      }
    });

    if (!response.ok) {
      const errorText = await response.text();
      return _res['503'](res, null, {}, {
        error: `BigCommerce REST API error: ${response.status} ${response.statusText}`,
        details: errorText
      });
    }

    const orderDetail = await response.json();

    // 获取订单商品信息
    const productsApiUrl = `https://api.bigcommerce.com/stores/${store.storeHash}/v2/orders/${orderId}/products`;
    
    const productsResponse = await fetch(productsApiUrl, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'X-Auth-Client': store.clientId,
        'X-Auth-Token': store.token,
        'Accept': 'application/json'
      }
    });

    if (!productsResponse.ok) {
      const errorText = await productsResponse.text();
      return _res['503'](res, null, {}, {
        error: `BigCommerce Products API error: ${productsResponse.status} ${productsResponse.statusText}`,
        details: errorText
      });
    }

    const orderProducts = await productsResponse.json();

    // 为产品添加默认的图片字段，提高响应速度
    let productsWithImages = [...orderProducts];
    
    if (orderProducts && orderProducts.length > 0) {
      productsWithImages = orderProducts.map(product => ({
        ...product,
        primary_image: null, // 暂时设为 null，如需图片可取消注释相关代码
        images: [],          // 暂时设为空数组，如需图片可取消注释相关代码
        product_name: product?.name || '',
        sku: product?.sku || ''
      }));
    } else {
      productsWithImages = [];
    }

    // 组装最终的订单详情，确保所有字段都有默认值
    const enhancedOrderDetail = {
      ...orderDetail,
      orderTrack,
      products: Array.isArray(productsWithImages) ? productsWithImages : [],
      customerEmail: orderDetail?.billing_address?.email || orderDetail?.customer?.email || null,
    };

    const responseData = {
      orderDetail: enhancedOrderDetail
    };
    
    return _res['200'](res, responseData);

  } catch (error) {
    return _res['503'](res, null, {}, {
      error: `请求过程中出错: ${error.message}`,
      details: error.stack
    });
  }
};

module.exports = getTrackingAndOrderDetailByTrackingNoFromBC;
