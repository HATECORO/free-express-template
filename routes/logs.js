/**
 * 日志API路由
 * 通过API接口返回日志内容，而不是直接暴露日志文件
 */
const express = require('express');
const router = express.Router();
const fs = require('fs');
const fsPromises = require('fs').promises;
const path = require('path');
const readline = require('readline');

/**
 * @api {get} /api/logs/access 获取访问日志
 * @apiName GetAccessLogs
 * @apiGroup Logs
 * 
 * @apiParam {Number} [lines=100] 返回的最大行数
 * @apiParam {Number} [offset=0] 起始行偏移
 * @apiParam {Boolean} [download=false] 是否下载文件
 * 
 * @apiSuccess {Number} code 状态码
 * @apiSuccess {String} msg 提示信息
 * @apiSuccess {Object} data 日志内容
 */
router.get('/access', async (req, res, next) => {
  const lines = parseInt(req.query.lines) || 100;
  const offset = parseInt(req.query.offset) || 0;
  const download = req.query.download === 'true';
  
  const logPath = path.join(__dirname, '../logs/access.log');
  
  try {
    // 检查文件是否存在
    await fsPromises.access(logPath, fs.constants.R_OK);
    
    // 如果是下载请求，直接返回文件
    if (download) {
      res.setHeader('Content-Disposition', 'attachment; filename=access.log');
      res.setHeader('Content-Type', 'text/plain');
      fs.createReadStream(logPath).pipe(res);
      return;
    }
    
    // 获取文件大小
    const stats = await fsPromises.stat(logPath);
    const fileSize = stats.size;
    
    // 如果文件很大（超过10MB），使用流式处理
    if (fileSize > 10 * 1024 * 1024) {
      // 创建可读流
      const fileStream = fs.createReadStream(logPath);
      const rl = readline.createInterface({
        input: fileStream,
        crlfDelay: Infinity
      });
      
      let lineCount = 0;
      let currentLine = 0;
      const selectedLines = [];
      
      // 逐行读取
      for await (const line of rl) {
        // 跳过offset之前的行
        if (currentLine >= offset) {
          selectedLines.push(line);
          lineCount++;
          
          // 达到请求的行数后停止
          if (lineCount >= lines) {
            break;
          }
        }
        currentLine++;
      }
      
      res.json({
        code: 200,
        msg: 'success',
        data: {
          totalLines: currentLine, // 这是一个估计值，实际文件可能有更多行
          offset,
          lines: selectedLines,
          hasMore: currentLine > offset + lines,
          fileSize
        }
      });
    } else {
      // 对于小文件，读取整个文件
      const content = await fsPromises.readFile(logPath, 'utf-8');
      
      // 按行分割
      const allLines = content.split('\n');
      
      // 根据offset和lines参数截取内容
      const selectedLines = allLines.slice(offset, offset + lines);
      
      res.json({
        code: 200,
        msg: 'success',
        data: {
          totalLines: allLines.length,
          offset,
          lines: selectedLines,
          hasMore: offset + lines < allLines.length,
          fileSize
        }
      });
    }
  } catch (error) {
    if (error.code === 'ENOENT') {
      const err = new Error('日志文件不存在');
      err.status = 404;
      return next(err);
    }
    next(error);
  }
});

/**
 * @api {get} /api/logs/error 获取错误日志
 * @apiName GetErrorLogs
 * @apiGroup Logs
 * 
 * @apiParam {Number} [lines=100] 返回的最大行数
 * @apiParam {Number} [offset=0] 起始行偏移
 * @apiParam {Boolean} [download=false] 是否下载文件
 * 
 * @apiSuccess {Number} code 状态码
 * @apiSuccess {String} msg 提示信息
 * @apiSuccess {Object} data 日志内容
 */
router.get('/error', async (req, res, next) => {
  const lines = parseInt(req.query.lines) || 100;
  const offset = parseInt(req.query.offset) || 0;
  const download = req.query.download === 'true';
  
  const logPath = path.join(__dirname, '../logs/error.log');
  
  try {
    // 检查文件是否存在
    await fsPromises.access(logPath, fs.constants.R_OK);
    
    // 如果是下载请求，直接返回文件
    if (download) {
      res.setHeader('Content-Disposition', 'attachment; filename=error.log');
      res.setHeader('Content-Type', 'text/plain');
      fs.createReadStream(logPath).pipe(res);
      return;
    }
    
    // 获取文件大小
    const stats = await fsPromises.stat(logPath);
    const fileSize = stats.size;
    
    // 如果文件很大（超过10MB），使用流式处理
    if (fileSize > 10 * 1024 * 1024) {
      // 创建可读流
      const fileStream = fs.createReadStream(logPath);
      const rl = readline.createInterface({
        input: fileStream,
        crlfDelay: Infinity
      });
      
      let lineCount = 0;
      let currentLine = 0;
      const selectedLines = [];
      
      // 逐行读取
      for await (const line of rl) {
        // 跳过offset之前的行
        if (currentLine >= offset) {
          selectedLines.push(line);
          lineCount++;
          
          // 达到请求的行数后停止
          if (lineCount >= lines) {
            break;
          }
        }
        currentLine++;
      }
      
      res.json({
        code: 200,
        msg: 'success',
        data: {
          totalLines: currentLine, // 这是一个估计值，实际文件可能有更多行
          offset,
          lines: selectedLines,
          hasMore: currentLine > offset + lines,
          fileSize
        }
      });
    } else {
      // 对于小文件，读取整个文件
      const content = await fsPromises.readFile(logPath, 'utf-8');
      
      // 按行分割
      const allLines = content.split('\n');
      
      // 根据offset和lines参数截取内容
      const selectedLines = allLines.slice(offset, offset + lines);
      
      res.json({
        code: 200,
        msg: 'success',
        data: {
          totalLines: allLines.length,
          offset,
          lines: selectedLines,
          hasMore: offset + lines < allLines.length,
          fileSize
        }
      });
    }
  } catch (error) {
    if (error.code === 'ENOENT') {
      const err = new Error('日志文件不存在');
      err.status = 404;
      return next(err);
    }
    next(error);
  }
});



/**
 * @api {get} /api/logs/download/:type 下载完整日志文件
 * @apiName DownloadLog
 * @apiGroup Logs

 * @apiSuccess {File} - 日志文件
 */
router.get('/download/:type', (req, res, next) => {
  const { type } = req.params;
  
  
  const logPath = path.join(__dirname, `../logs/${type}.log`);
  
  // 检查文件是否存在
  fs.access(logPath, fs.constants.R_OK, (err) => {
    if (err) {
      const error = new Error('日志文件不存在');
      error.status = 404;
      return next(error);
    }
    
    // 设置响应头，让浏览器下载文件
    res.setHeader('Content-Disposition', `attachment; filename=${type}.log`);
    res.setHeader('Content-Type', 'text/plain');
    
    // 创建文件流并直接输出到响应
    fs.createReadStream(logPath).pipe(res);
  });
});

module.exports = router; 