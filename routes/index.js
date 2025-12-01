const express = require('express');
const router = express.Router();

router.use('/api/auth', require('../modules/auth/routes'));
router.use('/api/request2b', require('../modules/request2b/routes'));
router.use('/api/shopify', require('../modules/shopify/routes'));
router.use('/api/demo', require('../modules/demo/routes'));
router.use('/api/shopify-client', require('../modules/shopifyClient/routes'));
router.use('/api/lottery', require('../modules/lottery/routes'));
router.use('/api/ai-score', require('../modules/aiScore/routes'));
router.use('/api/contact', require('../modules/contact/routes'));
router.use('/profile', require('../modules/profile/routes'));

router.use('/apidoc', require('./apidoc'));
router.use('/api/logs', require('./logs'));
router.use('/', require('./main'));
module.exports = router;
