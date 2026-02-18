# 上海思创网络科技有限公司官网（前后端分离）

本项目提供一个参照 `www.sinostrong.com` 风格的企业官网实现，包含：

- `frontend/`：官网前台（静态页面 + API 调用）
- `admin/`：后台管理界面（登录、新闻管理）
- `backend/`：Node.js + Express REST API
- `database/init.sql`：MySQL 8.0 初始化脚本（建库、建表、种子数据）

## 1. 技术栈

- 前端：HTML + CSS + JavaScript（可直接部署到 Nginx）
- 后端：Node.js / Express
- 数据库：MySQL 8.0
- 鉴权：JWT

## 2. 快速启动

### 2.1 初始化数据库

```bash
mysql -uroot -p < database/init.sql
```

### 2.2 启动后端

```bash
cd backend
cp .env.example .env
# 修改 .env 中数据库连接与 JWT 配置
npm install
npm run start
```

启动后默认接口地址：`http://localhost:3000`

### 2.3 启动前台/后台静态站点

可分别使用任意静态服务器部署 `frontend/` 与 `admin/`，例如：

```bash
python3 -m http.server 8080 --directory frontend
python3 -m http.server 8081 --directory admin
```

- 前台地址：`http://localhost:8080`
- 后台地址：`http://localhost:8081`

> 如接口地址不是 `http://localhost:3000`，请修改 `frontend/main.js` 和 `admin/main.js` 中的 `API_BASE`。

## 3. 默认后台账号

- 用户名：`admin`
- 密码：`Admin@123`

## 4. 核心 API 一览

### 公开接口

- `GET /api/public/site`：读取官网基础栏目及服务列表
- `GET /api/public/news`：读取已发布新闻
- `POST /api/public/contact`：提交咨询留言

### 后台接口（需 JWT）

- `POST /api/admin/login`
- `GET /api/admin/news`
- `POST /api/admin/news`
- `PUT /api/admin/news/:id`
- `DELETE /api/admin/news/:id`
- `GET /api/admin/sections`
- `PUT /api/admin/sections/:id`
- `GET /api/admin/contacts`

## 5. 部署建议

- 前后端分离部署：Nginx 托管静态资源，API 独立服务部署。
- 生产环境建议：
  - 将管理员密码改为 BCrypt 哈希值；
  - 使用 HTTPS；
  - 限制 CORS 白名单；
  - 增加接口访问频控与审计日志。
