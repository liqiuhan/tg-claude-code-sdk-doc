# 天工数据生产 Agent 调研报告 - 文档网站

这是一个基于 Next.js 构建的文档展示网站，用于部署到 Vercel。

## 📦 项目结构

```
.
├── app/
│   ├── layout.tsx          # 页面布局
│   ├── page.tsx            # 主页面（渲染 Markdown）
│   └── globals.css         # 全局样式
├── public/                 # 静态资源（图片）
├── 天工-claude-agent-sdk调研.md  # Markdown 文档
├── package.json
├── next.config.js
├── tsconfig.json
└── vercel.json
```

## 🚀 部署到 Vercel

### 方法一：通过 Vercel Dashboard（推荐）

1. **推送代码到 GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <你的 GitHub 仓库地址>
   git push -u origin main
   ```

2. **导入到 Vercel**
   - 访问 [vercel.com](https://vercel.com)
   - 点击 "New Project"
   - 选择你的 GitHub 仓库
   - Vercel 会自动检测 Next.js 项目
   - 点击 "Deploy"

3. **配置自定义域名**
   - 部署成功后，进入项目设置
   - 点击 "Domains"
   - 添加你的自定义域名（例如：docs.example.com）
   - 按照提示配置 DNS 记录

### 方法二：通过 Vercel CLI

1. **安装 Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **登录 Vercel**
   ```bash
   vercel login
   ```

3. **部署**
   ```bash
   vercel --prod
   ```

## 🌐 配置自定义域名

### DNS 配置步骤

1. **登录你的域名服务商**（例如：阿里云、腾讯云、Cloudflare）

2. **添加 CNAME 记录**
   - 类型：CNAME
   - 主机记录：docs（或你想要的子域名）
   - 记录值：cname.vercel-dns.com
   - TTL：默认值

3. **在 Vercel 中添加域名**
   - 进入项目设置 → Domains
   - 输入你的域名（例如：docs.example.com）
   - 点击 "Add"
   - 等待 DNS 生效（通常 5-10 分钟）

### 示例 DNS 配置

| 类型  | 主机记录 | 记录值                  |
|-------|----------|------------------------|
| CNAME | docs     | cname.vercel-dns.com   |

## 🛠️ 本地开发

1. **安装依赖**
   ```bash
   npm install
   ```

2. **启动开发服务器**
   ```bash
   npm run dev
   ```

3. **访问**
   打开浏览器访问 [http://localhost:3000](http://localhost:3000)

## 📝 更新文档

1. 修改 `天工-claude-agent-sdk调研.md` 文件
2. 如果有新图片，放到 `public/` 目录
3. 提交并推送到 GitHub
4. Vercel 会自动重新部署

## 🎨 自定义样式

- 修改 `app/page.tsx` 中的内联样式来调整页面布局
- 修改 `app/globals.css` 来调整 Markdown 渲染样式
- 使用 GitHub Markdown CSS 作为基础样式

## 📋 技术栈

- **框架**: Next.js 14
- **Markdown 渲染**: react-markdown
- **样式**: GitHub Markdown CSS
- **部署**: Vercel
- **语言**: TypeScript

## ❓ 常见问题

### 1. 图片不显示？
确保图片文件在 `public/` 目录下，并且 Markdown 中的路径正确。

### 2. 部署失败？
检查 `package.json` 中的依赖是否完整，确保 Node.js 版本兼容。

### 3. 自定义域名不生效？
- 检查 DNS 配置是否正确
- 等待 DNS 传播（最多 48 小时）
- 在 Vercel 中确认域名已添加

### 4. 如何修改页面标题？
编辑 `app/layout.tsx` 中的 `metadata` 对象。

## 📞 支持

如有问题，请联系项目维护者。

---

**部署时间**: 2025
**版本**: 1.0.0
