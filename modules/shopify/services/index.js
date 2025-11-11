const getOrderTrackByTrackingNo = require('./getOrderTrackByTrackingNo');
const getOrderDetailsByNameAndEmail = require('./getOrderDetailsByNameAndEmail');
const getTrackingAndOrderDetailByTrackingNo = require('./getTrackingAndOrderDetailByTrackingNo');
const getTrackingAndOrderDetailByTrackingNoFromBC = require('./getTrackingAndOrderDetailByTrackingNoFromBC');
const getOrderDetailsByNameAndEmailFromBC = require('./getOrderDetailsByNameAndEmailFromBC');
const getOrderDetailsByOrderId = require('./getOrderDetailsByOrderId');
const getProductByIdOrSku = require('./getProductByIdOrSku');
const metafieldService = require('./metafieldService');

module.exports = {
    getOrderTrackByTrackingNo,
    getOrderDetailsByNameAndEmail,
    getTrackingAndOrderDetailByTrackingNo,
    getTrackingAndOrderDetailByTrackingNoFromBC,
    getOrderDetailsByNameAndEmailFromBC,
    getOrderDetailsByOrderId,
    getProductByIdOrSku,
    metafieldService
};