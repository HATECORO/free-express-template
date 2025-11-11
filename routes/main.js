const express = require('express');
const router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Security Warning</title>
      <style>
        body { background: #000; color: #0f0; font-family: monospace; padding: 20px; }
        h1 { color: #f00; }
        .warning { font-size: 18px; margin: 20px 0; }
        .blink { animation: blink 1s linear infinite; }
        @keyframes blink { 50% { opacity: 0; } }
      </style>
    </head>
    <body>
      <h1 class="blink">⚠ UNAUTHORIZED ACCESS DETECTED ⚠</h1>
      <div class="warning">
        WARNING: This system is protected by advanced security measures and continuous monitoring.
      </div>
      <p>
        All access attempts are logged and monitored. Your IP address, device fingerprint, 
        and geolocation have been recorded for security purposes.
      </p>
      <p>
        Any malicious activities or attack attempts will be traced and reported to law enforcement agencies.
        Malicious actions are violations of the Computer Fraud and Abuse Act (18 U.S.C. § 1030)
        and may result in criminal charges with penalties including imprisonment up to 20 years
        and fines up to $250,000.
      </p>
      <p>
        This system employs counter-intrusion measures that may affect unauthorized systems.
        Disconnect immediately if you are not an authorized user.
      </p>
      <div class="blink warning">
        SYSTEM DEFENDERS ENGAGED - COUNTERMEASURES ACTIVE
      </div>
    </body>
    </html>
  `);
});

router.post('/switch-lang', (req, res) => {
  const newLang = req.body.lang || 'en';
  res.cookie('lang', newLang, { maxAge: 900000, httpOnly: true });
  res.redirect('back');
});

module.exports = router; 