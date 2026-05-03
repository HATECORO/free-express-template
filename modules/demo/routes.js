const express = require('express');
const router = express.Router();
const controllers = require('./controllers');





router.get('/demo2', controllers.DemoController);

module.exports = router;
