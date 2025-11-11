/**
 * Simple whitelist middleware
 * Read configuration from environment variables and verify if request domain is in allowed list
 */

const fs = require('fs');
const path = require('path');

// Load configuration from environment variables
const isEnabled = process.env.WHITELIST_ENABLED === 'true';
const domainsString = process.env.WHITELIST_DOMAINS || 'localhost,127.0.0.1';

// Parse domain list
const allowedDomains = domainsString.split(',').map(domain => domain.trim()).filter(domain => domain);


/**
 * Check if domain matches pattern (supports wildcards)
 */
function matchesDomain(domain, pattern) {
  if (pattern === domain) return true;
  
  // Handle wildcard *.example.com
  if (pattern.startsWith('*.')) {
    const baseDomain = pattern.slice(2);
    return domain.endsWith('.' + baseDomain) || domain === baseDomain;
  }
  
  return false;
}

/**
 * Check if domain is in whitelist
 */
function isDomainAllowed(domain) {
  if (!domain) return false;
  
  return allowedDomains.some(allowedDomain => 
    matchesDomain(domain, allowedDomain)
  );
}

/**
 * Extract domain from request
 */
function extractDomain(req) {
  
  // 优先检查自定义头部 X-Origin-Domain (来自JavaScript的明确域名标识)
  if (req.headers['x-origin-domain']) {
    return req.headers['x-origin-domain'];
  }

  // 优先检查 Referer header (页面来源)
  if (req.headers.referer) {
    const url = new URL(req.headers.referer);
    return url.hostname;
  }

  // 然后检查 Origin header (跨域请求)
  if (req.headers.origin) {
    const url = new URL(req.headers.origin);
    return url.hostname;
  }

  return null;
}



/**
 * Whitelist middleware function
 */
function whitelistMiddleware(req, res, next) {
  const domain = extractDomain(req);
  
  if (!isEnabled) {
    return next();
  }

  // If no domain can be extracted, reject the request
  if (!domain) {
    const error = 'No valid domain found in request headers';
    return next(new Error(error));
  }
  
  // Check if domain is in whitelist
  if (isDomainAllowed(domain)) {
    return next();
  }
  
  next(new Error(domain + ' not in whitelist'));
}

module.exports = whitelistMiddleware; 