const { _res } = require('@middleware/errorHandler');

const DemoService = async (req, res, next) => {
  try {
    console.log('Query params:', req.query);
    console.log('Path params:', req.params);
    return _res['200'](res, { query: req.query, params: req.params });
  } catch (error) {
    next(error);
  }
};

module.exports = DemoService;
