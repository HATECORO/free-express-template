const express = require('express');
const router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', {
    _process: req._process,
    title: res.locals.isEnglish ? 'AI Brand Visibility Score' : 'AI品牌收录评分',
    isEnglish: res.locals.isEnglish || false
  });
});

router.post('/switch-lang', (req, res) => {
  const newLang = req.body.lang || 'en';
  res.cookie('lang', newLang, { maxAge: 900000, httpOnly: true });
  res.redirect('back');
});

module.exports = router; 