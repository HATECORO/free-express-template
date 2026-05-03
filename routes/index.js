const express = require('express');
const router = express.Router();

router.use('/api/auth', require('../modules/auth/routes'));
router.use('/api/demo', require('../modules/demo/routes'));

router.use('/apidoc', require('./apidoc'));
router.use('/api/logs', require('./logs'));
module.exports = router;
