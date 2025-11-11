// middleware/languageMiddleware.js
const fs = require('fs');
const path = require('path');
const hbs = require('hbs');

// Load language files
const languages = {
  en: JSON.parse(fs.readFileSync(path.join(__dirname, '../lang/en.json'), 'utf8')),
  zh: JSON.parse(fs.readFileSync(path.join(__dirname, '../lang/zh.json'), 'utf8')),
  de: JSON.parse(fs.readFileSync(path.join(__dirname, '../lang/de.json'), 'utf8')),
  ja: JSON.parse(fs.readFileSync(path.join(__dirname, '../lang/ja.json'), 'utf8')),
  fr: JSON.parse(fs.readFileSync(path.join(__dirname, '../lang/fr.json'), 'utf8')),
  nl: JSON.parse(fs.readFileSync(path.join(__dirname, '../lang/nl.json'), 'utf8'))
};

// Register Handlebars helper
hbs.registerHelper('lang', function (key, options) {
  const keys = key.split('.');
  const lang = this.currentLang || 'en'; // Use 'en' as fallback
  let translation = languages[lang];

  keys.forEach(k => {
    translation = translation[k];
  });

  if (options.hash) {
    for (const prop in options.hash) {
      translation = translation.replace(new RegExp(`{${prop}}`, 'g'), options.hash[prop]);
    }
  }

  return translation;
});

/**
 * 获取国际化文本
 * @param {string} key - 点分隔的语言键，例如 'api.common.success'
 * @param {string} lang - 语言代码，默认为 'en'
 * @param {Object} params - 替换参数
 * @returns {string} 翻译后的文本
 */
function getTranslation(key, lang = 'en', params = {}) {
  const keys = key.split('.');
  let translation = languages[lang] || languages['en']; // 如果找不到指定语言，使用英语作为后备

  for (const k of keys) {
    if (!translation || !translation[k]) {
      // 如果找不到翻译，返回键名
      return key;
    }
    translation = translation[k];
  }

  // 替换参数
  if (params && typeof translation === 'string') {
    for (const prop in params) {
      translation = translation.replace(new RegExp(`{${prop}}`, 'g'), params[prop]);
    }
  }

  return translation;
}

// Middleware to set language
function languageMiddleware(req, res, next) {
  // 默认使用英语
  let currentLang = 'en';
  
  // 优先检查cookie中的语言设置
  if (req.cookies && req.cookies.lang && languages[req.cookies.lang]) {
    currentLang = req.cookies.lang;
  }
  // 其次检查URL查询参数中是否明确指定了语言
  else if (req.query.lang && languages[req.query.lang]) {
    currentLang = req.query.lang;
  }
  
  // 设置语言相关的本地变量
  res.locals.currentLang = currentLang;
  res.locals.isEnglish = currentLang === 'en';
  
  // 添加翻译辅助函数到请求对象
  req.t = (key, params = {}) => getTranslation(key, currentLang, params);
  
  next();
}

module.exports = {
  languageMiddleware,
  getTranslation
};
