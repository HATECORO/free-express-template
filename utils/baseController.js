const { _valid } = require('@middleware/errorHandler');

// Base controller class
class BaseController {
  // Create controller with validation
  static create(validation, service) {
    return async (req, res, next) => {
      try {
        // Validate if validation rules exist
        if (validation) {
          const validator = _valid(validation);
          await validator(req, res, (err) => {
            if (err) return next(err);
            // Validation passed, call service
            service(req, res, next);
          });
        } else {
          // No validation, call service directly
          service(req, res, next);
        }
      } catch (error) {
        console.error('Controller error:', error);
        next(error);
      }
    };
  }
}

// Decorator-style syntax
const base = (params = {}) => (service) => {
  return BaseController.create(params, service);
};

// Simplified syntax sugar
const controller = {
  // Controller with parameter validation
  with: (params) => (service) => base(params)(service),
  
  // Controller without validation
  simple: (service) => base()(service),
  
  // Shortcut for required parameters only
  required: (requiredParams) => (service) => base({ requiredParams })(service)
};

module.exports = BaseController;
module.exports.base = base;
module.exports.controller = controller; 