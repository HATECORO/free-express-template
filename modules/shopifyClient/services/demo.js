const { _res } = require('@middleware/errorHandler');
const { queryProduct } = require('../models');
const { _fetch } = require('@utils/_fetch');
const DemoService = async (req, res, next) => {
  try {
    const { storeName } = req.query;
    const store = req._store.getStoreByName(storeName);
    const result = await _fetch({ store, query: queryProduct });

    return _res['200'](res, result.data);
  } catch (error) {
    next(error);
  }
};

module.exports = DemoService;
