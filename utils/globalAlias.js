const path = require('path');
const Module = require('module');

// 保存原始的require方法
const originalRequire = Module.prototype.require;

// 🚀 酷炫的别名配置 - 可以轻松扩展
const aliasMap = {
  '@': path.resolve(__dirname, '..'),           // 根目录
  '@utils': path.resolve(__dirname, '../utils'), // utils目录
  '@middleware': path.resolve(__dirname, '../middleware'), // middleware目录
  '@modules': path.resolve(__dirname, '../modules'), // modules目录
  '@models': path.resolve(__dirname, '../models') // models目录（如果需要）
};

// 🎯 重写require方法以支持多种别名
Module.prototype.require = function(id) {
  // 检查是否是别名路径
  for (const [alias, realPath] of Object.entries(aliasMap)) {
    if (id.startsWith(alias + '/') || id === alias) {
      const resolvedPath = id.replace(alias, realPath);
      return originalRequire.call(this, resolvedPath);
    }
  }
  
  // 不是别名，使用原始require
  return originalRequire.call(this, id);
};