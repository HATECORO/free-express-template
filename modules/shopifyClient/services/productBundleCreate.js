const { _res } = require('@middleware/errorHandler');
const { productBundleCreate } = require('../models');
const { _fetch } = require('@utils/_fetch');

const ProductBundleCreateService = async (req, res, next) => {
  try {

    const { storeName, title, components } = req.body;



    const store = req._store.getStoreByName(storeName);

    if (!title || !components) {
      return _res['400'](res, 'api.common.invalid_params', {
        params: 'title and components'
      });
    }

    let componentsArray = components;
    // 验证 components 结构
    if (!Array.isArray(componentsArray) || componentsArray.length === 0) {
      return _res['400'](res, { error: 'Components must be a non-empty array' });
    }

    // 验证每个 component 的基本结构
    for (let i = 0; i < componentsArray.length; i++) {
      const component = componentsArray[i];
      if (!component.productId) {
        return _res['400'](res, { 
          error: `Component at index ${i} is missing required 'productId' field` 
        });
      }
    }
    // 构建 GraphQL 变量 - 使用传递的 optionSelections 数据
    const variables = {
      input: {
        title: title,
        components: componentsArray.map(component => {
          const mappedComponent = {
            quantity: component.quantity || 1,
            productId: component.productId
          };

          // 处理 optionSelections - 转换为 Shopify 期望的格式
          if (component.optionSelections && Array.isArray(component.optionSelections)) {
            mappedComponent.optionSelections = component.optionSelections.map(option => ({
              name: option.name, // Shopify API 仍然需要 name 字段
              componentOptionId: option.componentOptionId,
              values: Array.isArray(option.values) ? option.values : [option.values] // 确保 values 是数组
            }));
          } else {
            mappedComponent.optionSelections = [];
          }

          return mappedComponent;
        })
      }
    };


    // 调用 Shopify GraphQL API
    const result = await _fetch({ 
      store, 
      query: productBundleCreate,
      variables: variables
    });

    console.log(result.data)

    return _res['200'](res, result.data.productBundleCreate);
  } catch (error) {
    console.log('ProductBundleCreate Error:', error);
    next(error);
  }
};

module.exports = ProductBundleCreateService;