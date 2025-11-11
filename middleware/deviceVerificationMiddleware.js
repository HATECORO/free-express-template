/**
 * Simple Device Verification Middleware
 * Check if the request comes from a real device/browser
 */

// Configuration from environment variables
const DEVICE_VERIFICATION_ENABLED = process.env.DEVICE_VERIFICATION_ENABLED === 'true';

/**
 * Check if User-Agent looks like a real browser/device
 */
function isRealDevice(userAgent) {
  if (!userAgent) return false;
  
  // Real browsers/devices patterns
  const realDevicePatterns = [
    /Mozilla.*Chrome/i,
    /Mozilla.*Firefox/i,
    /Mozilla.*Safari/i,
    /Mozilla.*Edge/i,
    /Opera/i,
    /Mobile.*Safari/i,
    /Android.*Chrome/i,
    /iPhone.*Safari/i,
    /iPad.*Safari/i,
  ];
  
  // Check if matches real device patterns
  const isRealBrowser = realDevicePatterns.some(pattern => pattern.test(userAgent));
  
  // Exclude obvious bots/scripts
  const botPatterns = [
    /curl/i,
    /wget/i,
    /python/i,
    /node/i,
    /postman/i,
    /insomnia/i,
    /httpie/i,
    /axios/i,
    /fetch/i,
  ];
  
  const isBot = botPatterns.some(pattern => pattern.test(userAgent));
  
  return isRealBrowser && !isBot;
}

/**
 * Check if request has basic browser headers
 */
function hasBrowserHeaders(req) {
  const headers = req.headers;
  
  // More lenient check - only require User-Agent and Accept
  // Accept-Language might be missing in some legitimate requests
  return !!(
    headers['user-agent'] &&
    headers['accept']
  );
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
  
  // Check if it's a real device
  if (!isRealDevice(userAgent)) {
    console.log(`[DeviceVerification] Not a real device - User-Agent: ${userAgent}`);
    return res.status(403).json({
      success: false,
      message: 'Access denied: Real device required',
      code: 'DEVICE_VERIFICATION_FAILED',
      userAgent: userAgent
    });
  }
  
  // Check if has basic browser headers
  if (!hasBrowserHeaders(req)) {
    console.log(`[DeviceVerification] Missing browser headers`);
    return res.status(403).json({
      success: false,
      message: 'Access denied: Browser headers required',
      code: 'MISSING_BROWSER_HEADERS',
      missingHeaders: {
        'user-agent': !!req.headers['user-agent'],
        'accept': !!req.headers['accept'],
        'accept-language': !!req.headers['accept-language']
      }
    });
  }
  

  next();
}

module.exports = deviceVerificationMiddleware; 