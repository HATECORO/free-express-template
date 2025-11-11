const express = require('express');
const router = express.Router();
const controllers = require('./conrollers');





router.get('/demo2', controllers.DemoController);

module.exports = router;
