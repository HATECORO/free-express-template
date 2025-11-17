# Contact Module

联系表单模块，用于处理用户通过联系表单提交的消息。

## 数据库设置

在 MySQL 数据库中执行以下 SQL 创建表：

```sql
-- 执行 modules/contact/models/contact_messages.sql 中的 SQL 语句
```

或者直接执行：

```bash
mysql -u your_username -p your_database < modules/contact/models/contact_messages.sql
```

## API 端点

### POST /api/contact/submit

提交联系表单消息。

**请求体：**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "brand": "Example Brand (可选)",
  "message": "Your message here"
}
```

**响应：**
```json
{
  "code": 200,
  "message": "Contact message submitted successfully",
  "data": {
    "id": 1,
    "message": "Contact message submitted successfully"
  }
}
```

**特性：**
- 支持登录和未登录用户
- 如果用户已登录，会自动关联 `user_id`
- 自动记录 IP 地址和 UserAgent
- 使用参数化查询防止 SQL 注入
- 数据验证和清理（长度限制、邮箱格式验证等）

## 安全特性

1. **SQL 注入防护**：所有查询使用参数化查询
2. **数据清理**：输入数据会被清理和截断到安全长度
3. **邮箱验证**：服务器端邮箱格式验证
4. **长度限制**：
   - 姓名：100 字符
   - 邮箱：255 字符
   - 品牌：255 字符
   - 消息：10000 字符

