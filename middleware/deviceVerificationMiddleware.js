/**
 * Simple Device Verification Middleware
 * Check if the request comes from a real device/browser
 */

// Configuration from environment variables
const DEVICE_VERIFICATION_ENABLED = process.env.DEVICE_VERIFICATION_ENABLED === 'true';

/**
 * Check if User-Agent looks like a real browser/device.
 * Keep this lenient: iOS in-app WebViews (Facebook/Instagram/WeChat/Gmail)
 * often omit "Safari" from the UA.
 */
function isRealDevice(userAgent) {
  if (!userAgent) return false;

  const isRealBrowser = (
    /Mozilla/i.test(userAgent) && (
      /AppleWebKit/i.test(userAgent) ||
      /Gecko\//i.test(userAgent) ||
      /iPhone|iPad|iPod|Android|Mobile/i.test(userAgent) ||
      /Chrome|Firefox|Safari|Edge|Edg|OPR|Opera|CriOS|FxiOS|EdgiOS|SamsungBrowser/i.test(userAgent)
    )
  );

  // Only block obvious scripts; avoid generic tokens like "fetch" / "node"
  const botPatterns = [
    /^curl\//i,
    /^wget\//i,
    /python-requests/i,
    /python-urllib/i,
    /^python\//i,
    /PostmanRuntime/i,
    /^postman/i,
    /insomnia/i,
    /^httpie/i,
    /^axios\//i,
    /node-fetch/i,
    /^Go-http-client/i,
  ];

  const isBot = botPatterns.some(pattern => pattern.test(userAgent));

  return isRealBrowser && !isBot;
}

/**
 * Device verification middleware
 */
function deviceVerificationMiddleware(req, res, next) {
  // Skip if device verification is disabled
  if (!DEVICE_VERIFICATION_ENABLED) {
    return next();
  }
  
  // Skip for certain paths
  const skipPaths = [
    '/api/logs', 
    '/health', 
    '/ping', 
    '/static', 
    '/assets',
    '/css',
    '/js',
    '/img',
    '/fonts',
    '/favicon.ico',
    '/robots.txt'
  ];
  if (skipPaths.some(path => req.path.startsWith(path))) {
    console.log(`[DeviceVerification] Skipping verification for path: ${req.path}`);
    return next();
  }
  
  const userAgent = req.headers['user-agent'] || '';
  
  if (!isRealDevice(userAgent)) {
    console.log(`[DeviceVerification] Not a real device - User-Agent: ${userAgent}`);
    return res.status(403).json({
      success: false,
      message: 'Access denied: Real device required',
      code: 'DEVICE_VERIFICATION_FAILED',
      userAgent: userAgent
    });
  }

  next();
}

module.exports = deviceVerificationMiddleware;
