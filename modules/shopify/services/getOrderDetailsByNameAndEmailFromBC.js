const { _res } = require('@middleware/errorHandler');

// 从BigCommerce根据订单名称和邮箱查询订单详情
const getOrderDetailsByNameAndEmailFromBC = async (req, res, next) => {
  try {
    const { orderName, storeName, email } = req.query;

    // Get store configuration from request object
    const store = req._store.getStoreByName(storeName);
    if (!store) {
      return _res['400'](res);
    }
    const orderId = orderName;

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

    // 验证邮箱是否匹配 - 检查订单中的邮箱与请求参数中的邮箱是否一致
    if ((orderDetail?.billing_address?.email || orderDetail?.customer?.email || null) !== email) {
      // 如果订单中没有邮箱或邮箱不匹配，返回201（无内容）
      return _res['201'](res);
    }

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

    let productsWithImages = [...orderProducts];      

    // 获取订单物流信息（发货记录）
    let shipments = [];
    try {
      const shipmentsApiUrl = `https://api.bigcommerce.com/stores/${store.storeHash}/v2/orders/${orderId}/shipments`;
      
      const shipmentsResponse = await fetch(shipmentsApiUrl, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'X-Auth-Client': store.clientId,
          'X-Auth-Token': store.token,
          'Accept': 'application/json'
        }
      });

      if (shipmentsResponse.ok) {
        // 检查响应是否有内容
        const responseText = await shipmentsResponse.text();
        if (responseText.trim()) {
          try {
            const shipmentsData = JSON.parse(responseText);
            // 确保返回的是数组格式
            shipments = Array.isArray(shipmentsData) ? shipmentsData : [];
          } catch (parseError) {
            console.error('解析物流信息JSON失败:', parseError);
            shipments = []; // JSON解析失败时使用空数组
          }
        } else {
          // 响应为空时使用空数组
          shipments = [];
        }
      } else {
        console.error('获取物流信息失败:', shipmentsResponse.status, shipmentsResponse.statusText);
        shipments = []; // 确保是空数组而不是undefined
      }
    } catch (error) {
      console.error('获取物流信息时出错:', error);
      shipments = []; // 确保是空数组而不是undefined
    }

    // 组装最终的订单详情，确保所有字段都有默认值
    const enhancedOrderDetail = {
      ...orderDetail,
      products: Array.isArray(productsWithImages) ? productsWithImages : [],
      customerEmail: orderDetail?.billing_address?.email || orderDetail?.customer?.email || null,
      shipments: Array.isArray(shipments) ? shipments : []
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

module.exports = getOrderDetailsByNameAndEmailFromBC;
