## free-express-template (Express template)

[![GitHub stars](https://img.shields.io/github/stars/HATECORO/AI-score?style=social)](https://github.com/HATECORO/AI-score/stargazers)

If you find this template useful, please **star the repo** and **watch** for updates.

An **Express + MySQL + Redis + Handlebars + (optional) Socket.IO** backend template with common middleware (CORS, logging, optional domain whitelist/device verification), a cluster entrypoint, and a modular routing structure.

## License

MIT. See `LICENSE`.

## Highlights

- **HTTP API**: routes in `routes/`, feature modules in `modules/*/routes`
- **Server-side rendering (Handlebars)**: `hbs` view engine with `views/layout.hbs` + `views/partials/*`
- **i18n**: `lang/*.json` + `middleware/languageMiddleware.js`
  - Handlebars helper: `{{lang 'a.b.c'}}`
  - Code helper: `req.t()` (supports placeholder replacement)
- **Auth context injection**: `middleware/userInfoMiddleware.js` injects `user` / `isLoggedIn` into `res.locals`
- **MySQL**: `mysql2/promise` (wrapped by `DBhelper/dbManager.js`)
- **Redis**: `redis@4` (wrapped by `DBhelper/redis.js`)
- **Socket.IO (optional)**: `controllers/socketController.js` / `lib/socketIO.js`
- **Security toggles**:
  - Domain whitelist: `WHITELIST_ENABLED` / `WHITELIST_DOMAINS`
  - Device verification: `DEVICE_VERIFICATION_ENABLED`
- **Cluster**: `bin/www-cluster` supports env-configured worker count with a max cap
- **Logging**: `logs/` + `morgan` to `logs/access.log`

## Project structure (key)

- `app.js`: Express entry (middleware, static, route mounting)
- `views/`: Handlebars templates (pages, layout, partials)
- `lang/`: i18n JSON dictionaries
- `middleware/languageMiddleware.js`: language selection + `{{lang}}` + `req.t()`
- `middleware/userInfoMiddleware.js`: parses token (cookie/header) and injects template locals
- `routes/`: route aggregator / common routes
- `modules/`: example feature modules (demo / demo2)
- `services/`: business services (MySQL/Redis/3rd-party)
- `DBhelper/`: DB/Redis wrappers
- `bin/www`: dev entry (for `nodemon`)
- `bin/www-cluster`: production/cluster entry

## Environment variables (important)

The `.env.development` / `.env.staging` / `.env.production` files in this repo are **template examples only**. Replace them with your real values when deploying, and never commit real secrets.

Common variables:

- **Server**
  - `PORT`: server port
  - `NODE_ENV`: `development` / `production`
- **MySQL**
  - `MYSQL_HOST` / `MYSQL_PORT` / `MYSQL_DATABASE` / `MYSQL_USERNAME` / `MYSQL_PASSWORD`
- **Redis**
  - `REDIS_URL`
- **Cluster**
  - `CLUSTER_WORKERS`: desired worker count (defaults to CPU cores)
  - `CLUSTER_MAX_WORKERS`: worker cap (defaults to 8)
- **Whitelist**
  - `WHITELIST_ENABLED`: `true/false`
  - `WHITELIST_DOMAINS`: comma-separated, supports `*.example.com`
- **Device verification**
  - `DEVICE_VERIFICATION_ENABLED`: `true/false`

## Templating & i18n (key)

### Handlebars (hbs)

- **Layout/partials**: `views/layout.hbs` + `views/partials/*`
- **Built-in helpers**: `eq` / `gt` / `length` / `substring` / `formatDate` / `add` / `subtract`

### i18n

- **Dictionaries**: `lang/*.json`
- **Language selection priority**: cookie `lang` > query `?lang=xx` > default `en`
- **In templates**:
  - `{{lang 'api.common.success'}}`
  - `{{lang 'xxx.yyy' name='Alice'}}` (supports `{name}` placeholders)
- **In code**: `req.t('api.common.success', { name: 'Alice' })`

## Local development

Install dependencies:

```bash
npm i
```

Start (dev / nodemon):

```bash
npm run dev
```

Default route:

- `GET /`

## Production / cluster

Use `bin/www-cluster` (loads `.env.production`):

```bash
npm run production
```

Staging:

```bash
npm run stage
```

## Docker

This repo includes `docker-compose.yml` and loads `.env.production` by default:

```bash
docker compose up --build
```

> The MySQL service is commented out by default. You can use an external MySQL instance, or uncomment it to run MySQL locally.

## Generate API docs (apidoc)

```bash
npm run build-doc
```

Output is generated to `public/apidoc/`.
