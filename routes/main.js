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

/* GET login page. */
router.get('/login', function(req, res, next) {
  res.render('login', {
    _process: req._process,
    title: 'Login - AI Score',
    isEnglish: true
  });
});

/* GET register page. */
router.get('/register', function(req, res, next) {
  res.render('register', {
    _process: req._process,
    title: 'Register - AI Score',
    isEnglish: true
  });
});

module.exports = router; 