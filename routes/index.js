const express = require('express');
const router = express.Router();

router.use('/api/demo', require('../modules/demo/routes'));
router.use('/api/demo2', require('../modules/demo2/routes'));
router.use('/apidoc', require('./apidoc'));
router.use('/api/logs', require('./logs'));
router.get('/', (req, res) => {
  res.send('Hello World');
});

module.exports = router;
