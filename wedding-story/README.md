# 💍 婚礼故事生成器

根据新人的真实经历，自动生成10章专属爱情故事文案。

---

## 本地运行

### 1. 安装依赖
```bash
npm install
```

### 2. 配置 API Key
复制 `.env.example` 为 `.env.local`，填入你的 Anthropic API Key：
```bash
cp .env.example .env.local
```
编辑 `.env.local`：
```
ANTHROPIC_API_KEY=sk-ant-你的密钥
```
> API Key 获取地址：https://console.anthropic.com/

### 3. 启动开发服务器
```bash
npm run dev
```
打开 http://localhost:3000 即可使用。

---

## 部署到 Vercel（推荐，免费）

### 方式一：网页操作（最简单）

1. 把项目上传到 GitHub（新建一个仓库，把所有文件传上去）
2. 打开 https://vercel.com，用 GitHub 账号登录
3. 点击 **"New Project"** → 选择你的 GitHub 仓库 → 点击 **"Deploy"**
4. 部署成功后，进入项目 → **Settings → Environment Variables**
5. 添加变量：
   - Name: `ANTHROPIC_API_KEY`
   - Value: `sk-ant-你的密钥`
6. 回到 **Deployments** → 点击最新部署右边的 **"..."** → **Redeploy**
7. 完成！Vercel 会给你一个公开链接，发给任何人都能用。

### 方式二：命令行（更快）
```bash
# 安装 Vercel CLI
npm i -g vercel

# 登录
vercel login

# 部署
vercel

# 设置环境变量
vercel env add ANTHROPIC_API_KEY

# 重新部署（让环境变量生效）
vercel --prod
```

---

## 项目结构

```
wedding-story/
├── pages/
│   ├── index.jsx        # 主页面（前端 UI）
│   ├── _app.jsx         # Next.js 入口
│   └── api/
│       └── claude.js    # 服务端 API 代理（API Key 在这里使用，不暴露给浏览器）
├── styles/
│   └── globals.css      # 全局样式
├── .env.example         # 环境变量模板
├── .gitignore
├── next.config.js
└── package.json
```

---

## 安全说明

- `ANTHROPIC_API_KEY` 只存在服务器端（`/pages/api/claude.js`），**不会暴露给浏览器**
- 用户填写的信息仅在当次请求中传输，服务器不做任何持久化存储
- 建议在 Vercel 后台开启 **Password Protection**（付费功能）限制访问人群

---

## 技术栈

- **框架**：Next.js 14
- **样式**：纯 CSS（无 UI 库依赖）
- **AI**：Anthropic Claude claude-sonnet-4-20250514
- **部署**：Vercel
