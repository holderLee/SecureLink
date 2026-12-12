# SecureLink

敏感数据安全传输与接口验签的前端演示项目：应用层密钥协商、AES-GCM 加密传输、HMAC 验签与防重放。

后端已迁入统一服务 **luckyview-server**（路径仍为 `/client/security/**`、`/client/secure/**`）。

## 安全流程

```text
身份标识 → 密钥协商 → 加密传输 → 验签防重放
   │           │           │            │
 frontendId   DEK/signKey  AES-GCM     HMAC+nonce
```

| 步骤 | 对应能力 |
|------|----------|
| 1 身份标识 | `GET /client/security/genFrontendId` |
| 2 密钥协商 | `POST /client/security/genSecurityParam` |
| 3 加密传输 | AES-256-GCM + `POST /client/secure/echo` |
| 4 验签防重放 | HMAC-SHA256 + timestamp + nonce |

## 技术栈

| 端 | 技术 |
|----|------|
| 前端 | Vue 3、Vite、Pinia、Element Plus、Web Crypto API |
| 后端 | luckyview-server（Express + MongoDB + Redis） |

## 本地运行

### 后端（luckyview-server）

```bash
cd ../luckyview-server
npm run tunnel   # 连云 Mongo/Redis 时
npm run dev      # http://localhost:9000
```

### 前端

```bash
cd SecureLink
npm install
npm run dev
```

- 地址：http://localhost:3000/
- `.env.development`：`VITE_SECURE_LINK_MOCK=false`，`VITE_APP_API_URL=http://localhost:9000`
- 线上：`https://luckyview.online/secureLink/`（API：`https://api.luckyview.online`）

## 核心前端代码

```text
src/secure-link/          # 安全能力封装
src/views/secure-link/    # 演示页
```
