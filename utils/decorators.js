// Decorator API for controller creation
const { base, controller: controllerUtils } = require('./baseController');

// Main Controller decorator
const Controller = (params = {}) => (service) => {
  return base(params)(service);
};

// Decorator shortcuts and utilities
const decorators = {
  // Main decorator
  Controller,
  
  // HTTP method decorators
  Get: (params) => Controller(params),
  Post: (params) => Controller(params),
  Put: (params) => Controller(params),
  Delete: (params) => Controller(params),
  
  // Validation decorators
  RequiredParams: (requiredParams) => (service) => Controller({ requiredParams })(service),
  ValidateBody: (schema) => (service) => Controller({ bodySchema: schema })(service),
  
  // Simple controller
  Simple: (service) => Controller()(service)
};

// Export decorators
module.exports = {
  Controller,
  ...decorators,
  // Legacy compatibility
  base,
  controller: controllerUtils
}; 