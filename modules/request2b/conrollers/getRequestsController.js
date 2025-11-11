const { Simple } = require('@utils/decorators');
const { getRequests: getRequestsService } = require('../services');

// Controller decorator
const getRequestsController = Simple(getRequestsService);

module.exports = getRequestsController;
