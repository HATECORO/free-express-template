require('./utils/globalAlias');
const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const logger = require('morgan');
const fs = require('fs');
//auto log
const morgan = require('morgan');
const cors = require('cors');
const { languageMiddleware } = require('./middleware/languageMiddleware');
const { errorHandler } = require('./middleware/errorHandler');
const beforeRender = require('./middleware/beforeRender');
const whitelistMiddleware = require('./middleware/whitelistMiddleware');
const deviceVerificationMiddleware = require('./middleware/deviceVerificationMiddleware');
const userInfoMiddleware = require('./middleware/userInfoMiddleware');
const hbs = require('hbs');
const app = express();

// Hide Express version only (other security headers are set by infrastructure)
app.use((req, res, next) => {
  res.removeHeader('X-Powered-By');
  next();
});

// 跨域处理
app.use(cors({
  origin: true,
  credentials: true
}));

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'hbs');

app.use(express.static(path.join(__dirname, 'public')));
hbs.registerPartials(path.join(__dirname, 'views/partials'), function (err) {});

// Register Handlebars helpers
hbs.registerHelper('eq', function(a, b) {
  return a === b;
});

hbs.registerHelper('gt', function(a, b) {
  return a > b;
});

hbs.registerHelper('length', function(str) {
  return str ? str.length : 0;
});

hbs.registerHelper('substring', function(str, start, end) {
  if (!str) return '';
  return str.substring(start, end);
});

hbs.registerHelper('formatDate', function(dateString) {
  if (!dateString) return 'N/A';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
});

hbs.registerHelper('add', function(a, b) {
  return parseInt(a, 10) + parseInt(b, 10);
});

hbs.registerHelper('subtract', function(a, b) {
  return parseInt(a, 10) - parseInt(b, 10);
});

// 创建日志文件
const logDirectory = path.join(__dirname, 'logs');
fs.mkdirSync(logDirectory, { recursive: true });
const accessLogStream = fs.createWriteStream(path.join(logDirectory, 'access.log'), { flags: 'a' });
morgan.token('body', (req) => JSON.stringify(req.body));
app.use(morgan(':method :url :status :body :res[content-length] - :response-time ms', { stream: accessLogStream }));

app.use(whitelistMiddleware);
app.use(deviceVerificationMiddleware);
app.use(languageMiddleware);
app.use(userInfoMiddleware); // 在 beforeRender 之前，确保用户信息可用于所有模板
app.use(beforeRender);

// 路由配置
app.use('/', require('./routes/index'));

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  const err = new Error('Not Found');
  err.status = 404;
  next(err);
}, errorHandler);

module.exports = app;
