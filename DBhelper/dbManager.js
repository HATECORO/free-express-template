/**
 * 数据库连接管理器
 * 按需连接数据库，使用完后断开连接
 */

const { Pool } = require('pg'); // PostgreSQL连接
const mysql = require('mysql2/promise'); // MySQL连接

// 连接池实例
let pgPool = null;
let mysqlPool = null;

/**
 * 获取PostgreSQL连接池
 * @returns {Pool} PostgreSQL连接池
 */
const getPgPool = () => {
  if (!pgPool) {
    pgPool = new Pool({
      user: process.env.DB_USERNAME || 'cl',
      host: process.env.DB_HOST || 'localhost',
      database: process.env.DB_DATABASE || 'shopify_extension',
      password: process.env.DB_PASSWORD || '',
      port: parseInt(process.env.DB_PORT || '5432'),
      // 连接超时设置
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 2000,
    });

    // 监听错误
    pgPool.on('error', (err) => {
      console.error('PostgreSQL连接池错误:', err);
    });
    
    console.log('PostgreSQL连接池已创建');
  }
  return pgPool;
};

/**
 * 获取MySQL连接池
 * @returns {Pool} MySQL连接池
 */
const getMysqlPool = () => {
  if (!mysqlPool) {
    mysqlPool = mysql.createPool({
      host: process.env.MYSQL_HOST || 'localhost',
      user: process.env.MYSQL_USERNAME || 'root',
      password: process.env.MYSQL_PASSWORD || '',
      database: process.env.MYSQL_DATABASE || 'mydb',
      port: parseInt(process.env.MYSQL_PORT || '3306'),
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0
    });
    
    // 初始化连接测试
    mysqlPool.getConnection()
      .then(connection => {
        console.log('MySQL数据库连接成功');
        connection.release();
      })
      .catch(err => {
        console.error('MySQL数据库连接失败:', err);
      });
    
    console.log('MySQL连接池已创建');
  }
  return mysqlPool;
};

/**
 * 执行PostgreSQL查询
 * @param {string} query SQL查询语句
 * @param {Array} params 查询参数
 * @returns {Promise<Object>} 查询结果
 */
const queryPg = async (query, params = []) => {
  const pool = getPgPool();
  const client = await pool.connect();
  
  try {
    const result = await client.query(query, params);
    return result.rows;
  } catch (error) {
    console.error('PostgreSQL查询错误:', error);
    throw error;
  } finally {
    client.release(); // 释放连接回连接池
    console.log('PostgreSQL连接已释放回连接池');
  }
};

/**
 * 执行MySQL查询
 * @param {string} query SQL查询语句
 * @param {Array} params 查询参数
 * @returns {Promise<Object>} 查询结果
 */
const queryMysql = async (query, params = []) => {
  const pool = getMysqlPool();
  const connection = await pool.getConnection();
  
  try {
    const [rows] = await connection.execute(query, params);
    console.log('MySQL查询执行完成，连接已释放回连接池');
    return rows;
  } catch (error) {
    console.error('MySQL查询错误:', error);
    throw error;
  } finally {
    // 确保连接总是被释放回连接池
    connection.release();
  }
};

/**
 * 关闭所有数据库连接池
 */
const closeAllConnections = async () => {
  try {
    if (pgPool) {
      await pgPool.end();
      pgPool = null;
      console.log('PostgreSQL连接池已关闭');
    }
    
    if (mysqlPool) {
      await mysqlPool.end();
      mysqlPool = null;
      console.log('MySQL连接池已关闭');
    }
  } catch (error) {
    console.error('关闭数据库连接池时出错:', error);
    throw error;
  }
};

/**
 * 执行MySQL事务
 * @param {Function} callback 事务回调函数，接收 connection 参数
 * @returns {Promise<any>} 事务执行结果
 */
const executeTransaction = async (callback) => {
  const pool = getMysqlPool();
  const connection = await pool.getConnection();
  
  try {
    // 开始事务
    await connection.beginTransaction();
    console.log('MySQL事务已开始');
    
    // 执行事务回调
    const result = await callback(connection);
    
    // 提交事务
    await connection.commit();
    console.log('MySQL事务已提交');
    
    return result;
  } catch (error) {
    // 回滚事务
    await connection.rollback();
    console.error('MySQL事务已回滚:', error);
    throw error;
  } finally {
    // 确保连接总是被释放回连接池
    connection.release();
  }
};

// 为了兼容旧代码，提供exec方法
const exec = async (sql, params = []) => {
  return await queryMysql(sql, params);
};

module.exports = {
  queryPg,
  queryMysql,
  executeTransaction,
  closeAllConnections,
  exec,
  getPgPool,
  getMysqlPool
}; 