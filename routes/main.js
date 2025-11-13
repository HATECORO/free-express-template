const express = require('express');
const router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', {
    _process: req._process,
    title: 'AI Brand Visibility Score',
    isEnglish: true
  });
});

router.post('/switch-lang', (req, res) => {
  const newLang = req.body.lang || 'en';
  res.cookie('lang', newLang, { maxAge: 900000, httpOnly: true });
  res.redirect('back');
});

/* GET contact page. */
router.get('/contact', function(req, res, next) {
  res.render('contact', {
    _process: req._process,
    title: 'Contact Us - AI Score',
    isEnglish: true
  });
});

module.exports = router; 