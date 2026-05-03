const express = require('express');
const router = express.Router();
const controllers = require('./controllers');





router.post('/demo3', controllers.DemoController);

module.exports = router;
