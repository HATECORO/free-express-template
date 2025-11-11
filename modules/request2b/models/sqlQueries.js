/**
 * Request2B模块相关的SQL查询语句
 */

// MySQL查询语句 - Request相关
const mysql = {
  request: {
    getAllRequests: 'SELECT * FROM request ORDER BY created_time DESC',
    getRequestById: 'SELECT * FROM request WHERE id = ?',
    createRequest: `INSERT INTO request (email, phone, application, message, company, pageurl, pagetype, productid, created_time) 
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW())`,
    updateRequest: 'UPDATE request SET status = ? WHERE id = ?',
    deleteRequest: 'DELETE FROM request WHERE id = ?'
  }
};

module.exports = {
  mysql
};
