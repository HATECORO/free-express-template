/**
 * AI适配器模块导出
 */

const BaseAIAdapter = require('./baseAIAdapter');
const OpenAIAdapter = require('./openAIAdapter');
const DeepSeekAdapter = require('./deepSeekAdapter');
const { createAdapter, createAdapterFromEnv, getAvailableAdapters, ADAPTER_TYPES } = require('./aiAdapterFactory');

module.exports = {
  BaseAIAdapter,
  OpenAIAdapter,
  DeepSeekAdapter,
  createAdapter,
  createAdapterFromEnv,
  getAvailableAdapters,
  ADAPTER_TYPES
};

