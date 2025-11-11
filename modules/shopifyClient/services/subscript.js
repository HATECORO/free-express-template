const { _res } = require('@middleware/errorHandler');
const { subscript, updateCustomer, updateCustomerTags, getCustomerByEmail } = require('../models');
const { _fetch } = require('@utils/_fetch');

const SubscriptService = async (req, res, next) => {
  try {
    const { storeName, Email, tagName } = req.query;
    const store = req._store.getStoreByName(storeName);

    // 先检查客户是否已存在
    const searchQuery = `email:${Email}`;
    const searchResult = await _fetch({ 
      store, 
      query: getCustomerByEmail,
      variables: { query: searchQuery }
    });

    let result;
    const marketingConsent = {
      marketingState: "SUBSCRIBED",
      marketingOptInLevel: "SINGLE_OPT_IN"
    };

    if (searchResult.data.customers.edges.length > 0) {
      console.log('Customer exists, updating subscription...');
      const existingCustomer = searchResult.data.customers.edges[0].node;
      
      // 更新邮件营销同意状态
      const updateVariables = {
        input: {
          customerId: existingCustomer.id,
          emailMarketingConsent: marketingConsent
        }
      };

      result = await _fetch({ 
        store, 
        query: updateCustomer,
        variables: updateVariables
      });

      // 如果有tagName参数，更新客户标签
      if (tagName) {
        console.log('Adding tag to existing customer...');
        const existingTags = existingCustomer.tags || [];
        const newTags = [...existingTags];
        
        // 如果标签不存在，则添加
        if (!newTags.includes(tagName)) {
          newTags.push(tagName);
        }

        const tagUpdateVariables = {
          input: {
            id: existingCustomer.id,
            tags: newTags
          }
        };

        await _fetch({ 
          store, 
          query: updateCustomerTags,
          variables: tagUpdateVariables
        });
      }
    } else {
      // 客户不存在，创建新客户
      console.log('Customer does not exist, creating new customer...');
      const createInput = {
        email: Email,
        emailMarketingConsent: marketingConsent
      };

      // 如果有tagName参数，添加标签
      if (tagName) {
        createInput.tags = [tagName];
      }

      const createVariables = {
        input: createInput
      };

      result = await _fetch({ 
        store, 
        query: subscript,
        variables: createVariables
      });
    }

    return _res['200'](res, result);
  } catch (error) {
    console.log(error);
    next(error);
  }
};

module.exports = SubscriptService;
