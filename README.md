# Yoga Instructor Personal Website

# 瑜伽教练个人网站

A modern, responsive personal branding website for a yoga instructor targeting Chinese-speaking audiences. Built with Astro and Tailwind CSS for optimal performance and SEO.

一个现代化、响应式的瑜伽教练个人品牌网站，面向中文用户群体。使用 Astro 和 Tailwind CSS 构建，具有出色的性能和 SEO 优化。

---

## Table of Contents / 目录

- [Features / 功能特点](#features--功能特点)
- [Tech Stack / 技术栈](#tech-stack--技术栈)
- [Prerequisites / 环境要求](#prerequisites--环境要求)
- [Installation / 安装](#installation--安装)
- [Development / 开发](#development--开发)
- [Project Structure / 项目结构](#project-structure--项目结构)
- [Deployment / 部署](#deployment--部署)
- [Content Updates / 内容更新](#content-updates--内容更新)

---

## Features / 功能特点

- **Single Page Application** - Smooth scrolling between sections
- **Mobile-First Design** - Optimized for 95%+ mobile users in China
- **Baidu SEO Optimized** - Meta tags and structured data for Chinese search engines
- **Platform Integration** - Links to YouTube, Bilibili, and Xiaohongshu
- **Accessibility** - Skip links, reduced motion support, keyboard navigation
- **Performance** - Zero JavaScript by default, lazy loading images

**功能亮点：**
- 单页应用 - 平滑滚动导航
- 移动优先设计 - 针对中国用户优化
- 百度 SEO 优化 - 完整的元标签和结构化数据
- 多平台整合 - YouTube、哔哩哔哩、小红书链接
- 无障碍支持 - 跳转链接、减少动画、键盘导航
- 高性能 - 零 JS 默认加载，图片懒加载

---

## Tech Stack / 技术栈

| Technology | Version | Purpose |
|------------|---------|---------|
| [Astro](https://astro.build/) | 4.x | Static site generator / 静态站点生成器 |
| [Tailwind CSS](https://tailwindcss.com/) | 3.4.x | Utility-first CSS framework / CSS 框架 |
| [Noto Sans SC](https://fonts.google.com/noto/specimen/Noto+Sans+SC) | - | Chinese web font / 中文字体 |

---

## Prerequisites / 环境要求

Before you begin, ensure you have the following installed:

在开始之前，请确保已安装以下软件：

- **Node.js** 18.0 or higher / 18.0 或更高版本
- **npm** 9.0 or higher (comes with Node.js) / 9.0 或更高版本

Verify your installation / 验证安装:

```bash
node --version  # Should output v18.x.x or higher
npm --version   # Should output 9.x.x or higher
```

---

## Installation / 安装

1. **Clone or download the project / 克隆或下载项目**

   ```bash
   cd yoga-website
   ```

2. **Install dependencies / 安装依赖**

   ```bash
   npm install
   ```

---

## Development / 开发

### Available Commands / 可用命令

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server at `localhost:4321` / 启动开发服务器 |
| `npm run build` | Build production site to `./dist/` / 构建生产版本 |
| `npm run preview` | Preview production build locally / 本地预览生产版本 |

### Start Development Server / 启动开发服务器

```bash
npm run dev
```

Open your browser and visit: http://localhost:4321

打开浏览器访问：http://localhost:4321

The development server supports hot module replacement (HMR), so changes to your code will automatically refresh in the browser.

开发服务器支持热模块替换 (HMR)，代码更改会自动在浏览器中刷新。

### Build for Production / 构建生产版本

```bash
npm run build
```

This generates optimized static files in the `./dist/` directory.

这会在 `./dist/` 目录生成优化后的静态文件。

### Preview Production Build / 预览生产版本

```bash
npm run preview
```

This starts a local server to preview the production build before deployment.

启动本地服务器预览生产版本，用于部署前测试。

---

## Project Structure / 项目结构

```
yoga-website/
├── public/                    # Static assets / 静态资源
│   ├── favicon.svg           # Site favicon / 网站图标
│   ├── apple-touch-icon.svg  # iOS icon / iOS 图标
│   ├── fonts/                # Custom fonts (if self-hosting) / 自定义字体
│   └── images/               # Image assets / 图片资源
│       ├── hero-bg.svg       # Hero section background / 首屏背景图
│       ├── profile.svg       # Instructor profile photo / 教练头像
│       └── og-image.svg      # Social sharing image / 社交分享图
│
├── src/
│   ├── components/           # Astro components / 组件
│   │   ├── Header.astro      # Navigation header / 导航栏
│   │   ├── Hero.astro        # Hero section / 首屏区域
│   │   ├── About.astro       # About section / 关于我
│   │   ├── VideoSection.astro # Video platforms / 视频平台
│   │   ├── PlatformCard.astro # Platform card / 平台卡片
│   │   ├── Contact.astro     # Contact section / 联系方式
│   │   ├── Footer.astro      # Footer / 页脚
│   │   └── SocialIcon.astro  # Social media icons / 社交图标
│   │
│   ├── data/
│   │   └── content.json      # Site content (Chinese) / 网站内容
│   │
│   ├── layouts/
│   │   └── BaseLayout.astro  # Base HTML layout / 基础布局
│   │
│   ├── pages/
│   │   └── index.astro       # Main page / 主页面
│   │
│   └── styles/
│       └── global.css        # Global styles / 全局样式
│
├── astro.config.mjs          # Astro configuration / Astro 配置
├── tailwind.config.mjs       # Tailwind configuration / Tailwind 配置
├── tsconfig.json             # TypeScript configuration / TS 配置
└── package.json              # Project dependencies / 项目依赖
```

---

## Deployment / 部署

This is a static site that can be deployed to any static hosting provider.

这是一个静态网站，可以部署到任何静态托管服务。

### Option 1: Vercel (Recommended / 推荐)

1. **Install Vercel CLI / 安装 Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy / 部署**
   ```bash
   vercel
   ```

3. **Or connect via GitHub:**
   - Push your code to GitHub
   - Visit [vercel.com](https://vercel.com)
   - Import your repository
   - Vercel auto-detects Astro and deploys

   **或通过 GitHub 连接：**
   - 将代码推送到 GitHub
   - 访问 [vercel.com](https://vercel.com)
   - 导入您的仓库
   - Vercel 会自动检测 Astro 并部署

### Option 2: Netlify

1. **Build the site / 构建网站**
   ```bash
   npm run build
   ```

2. **Deploy via Netlify CLI / 通过 Netlify CLI 部署**
   ```bash
   npm install -g netlify-cli
   netlify deploy --prod --dir=dist
   ```

3. **Or drag-and-drop:**
   - Build the site with `npm run build`
   - Visit [netlify.com](https://netlify.com)
   - Drag the `dist` folder to deploy

   **或拖放部署：**
   - 使用 `npm run build` 构建网站
   - 访问 [netlify.com](https://netlify.com)
   - 将 `dist` 文件夹拖放到页面上

### Option 3: GitHub Pages

1. **Install the GitHub Pages adapter / 安装 GitHub Pages 适配器**
   ```bash
   npm install @astrojs/gh-pages
   ```

2. **Update `astro.config.mjs`:**
   ```javascript
   export default defineConfig({
     site: 'https://yourusername.github.io',
     base: '/your-repo-name',
     // ... other config
   });
   ```

3. **Add deploy script to `package.json`:**
   ```json
   {
     "scripts": {
       "deploy": "astro build && gh-pages -d dist"
     }
   }
   ```

4. **Deploy / 部署**
   ```bash
   npm run deploy
   ```

### Option 4: Chinese Hosting (for better Baidu SEO)

For optimal Baidu search engine performance, consider deploying to Chinese hosting providers:

为了获得更好的百度搜索引擎表现，建议部署到中国托管服务商：

- **Aliyun OSS** (阿里云对象存储)
- **Tencent Cloud COS** (腾讯云对象存储)
- **Qiniu Cloud** (七牛云)

Upload the contents of the `dist` folder after running `npm run build`.

运行 `npm run build` 后，将 `dist` 文件夹中的内容上传到托管服务。

---

## Content Updates / 内容更新

For detailed instructions on updating website content, see:

有关更新网站内容的详细说明，请参阅：

- [Content Update Guide / 内容更新指南](./CONTENT_GUIDE.md)
- [Design System / 设计系统](./DESIGN_SYSTEM.md)

### Quick Start / 快速开始

1. Edit `src/data/content.json` to update text content
2. Replace images in `public/images/` with your own
3. Update social media links in `content.json`

**快速更新步骤：**
1. 编辑 `src/data/content.json` 更新文字内容
2. 替换 `public/images/` 中的图片
3. 在 `content.json` 中更新社交媒体链接

---

## Browser Support / 浏览器支持

- Chrome 90+
- Firefox 90+
- Safari 14+
- Edge 90+
- WeChat Browser (微信浏览器)
- Mobile browsers (iOS Safari, Android Chrome)

---

## License / 许可证

This project is for personal use. Please replace all placeholder content before publishing.

此项目仅供个人使用。发布前请替换所有占位符内容。

---

## Support / 支持

For questions or issues, please check the documentation files or create an issue in the repository.

如有问题，请查阅文档或在仓库中创建 issue。
