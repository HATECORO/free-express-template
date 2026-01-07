# 使用 Node.js 22.2.0 作为基础镜像（需要 20.6.0+ 支持 --env-file 参数）
FROM node:22.2.0-alpine

# 设置工作目录
WORKDIR /app

# 安装系统依赖（如果需要编译原生模块）
RUN apk add --no-cache \
    python3 \
    make \
    g++

# 复制 package.json 和 package-lock.json
COPY package*.json ./

# 先安装所有依赖（包括 devDependencies，用于构建）
RUN npm ci

# 复制项目文件
COPY . .

# 构建前端资源（如果需要）
RUN npm run build-doc || true

# 删除 devDependencies 以减小镜像大小（可选）
# 如果需要在容器内进行开发或调试，可以保留
# RUN npm prune --production

# 创建日志目录
RUN mkdir -p logs

# 暴露端口
EXPOSE 3010

# 设置环境变量默认值

MYSQL_HOST=172.20.112.58
MYSQL_DATABASE=us_node_t
MYSQL_USERNAME=probcstoreapi
MYSQL_PASSWORD=probc@$911F
MYSQL_PORT=3306
JWT_KEY=production
# 白名单域名配置 (用逗号分隔)
WHITELIST_DOMAINS=aiscore.sodacar.com
# 是否启用白名单验证 (true/false)
WHITELIST_ENABLED=true

DEVICE_VERIFICATION_ENABLED=true
NODE_ENV=production

# 健康检查
HEALTHCHECK --interval=30s --timeout=3s --start-period=40s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3010/', (r) => {process.exit(r.statusCode === 200 ? 0 : 1)})" || exit 1

# 启动应用
CMD ["node", "--env-file=.env.production", "bin/www-cluster"]

