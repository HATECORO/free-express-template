const express = require('express');
const router = express.Router();

router.use('/api/demo', require('../modules/demo/routes'));
router.use('/apidoc', require('./apidoc'));
router.use('/api/logs', require('./logs'));
router.use('/', (req, res) => {
  res.send('Hello World');
});

module.exports = router;
