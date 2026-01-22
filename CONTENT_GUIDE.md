# Content Update Guide

# 内容更新指南

This guide explains how to update the website content, including text, images, and social media links.

本指南说明如何更新网站内容，包括文字、图片和社交媒体链接。

---

## Table of Contents / 目录

- [Updating Text Content / 更新文字内容](#updating-text-content--更新文字内容)
- [Replacing Images / 替换图片](#replacing-images--替换图片)
- [Updating Social Media Links / 更新社交媒体链接](#updating-social-media-links--更新社交媒体链接)
- [Common Tasks / 常见任务](#common-tasks--常见任务)

---

## Updating Text Content / 更新文字内容

All website text content is stored in a single JSON file for easy editing.

所有网站文字内容都存储在一个 JSON 文件中，便于编辑。

### File Location / 文件位置

```
src/data/content.json
```

### Content Structure / 内容结构

```json
{
  "site": {
    "title": "网站标题 (显示在浏览器标签)",
    "description": "网站描述 (用于 SEO)"
  },
  "hero": {
    "greeting": "欢迎语",
    "name": "教练姓名",
    "title": "职称",
    "tagline": "个人标语/座右铭"
  },
  "about": {
    "heading": "关于我 区块标题",
    "bio": "个人简介",
    "certifications": ["认证1", "认证2", "认证3"],
    "philosophy": "教学理念"
  },
  "videos": {
    "heading": "视频区块标题",
    "subheading": "视频区块副标题",
    "platforms": [...]
  },
  "contact": {
    "heading": "联系区块标题",
    "subheading": "联系区块副标题",
    "email": "邮箱地址",
    "wechat": "微信号"
  },
  "footer": {
    "copyright": "版权信息"
  }
}
```

### Editing Steps / 编辑步骤

1. **Open the file / 打开文件**
   ```bash
   # Using VS Code
   code src/data/content.json

   # Or any text editor
   ```

2. **Edit the content / 编辑内容**

   Replace placeholder text `[教练名字]` with actual information:

   将占位符 `[教练名字]` 替换为实际信息：

   ```json
   {
     "hero": {
       "name": "李瑜伽",  // Replace with real name / 替换为真实姓名
       "title": "RYT-500 认证瑜伽教练"
     }
   }
   ```

3. **Save and preview / 保存并预览**
   ```bash
   npm run dev
   ```
   Open http://localhost:4321 to see changes.

   打开 http://localhost:4321 查看更改。

### Important Notes / 注意事项

- Keep the JSON format valid (use double quotes, proper commas)
- Maintain Simplified Chinese (简体中文) for consistency
- Keep the title under 27 Chinese characters for Baidu SEO
- Keep the description under 78 Chinese characters

- 保持 JSON 格式有效（使用双引号，正确使用逗号）
- 保持使用简体中文以保持一致性
- 标题保持在 27 个中文字符以内（百度 SEO）
- 描述保持在 78 个中文字符以内

---

## Replacing Images / 替换图片

### Image Locations / 图片位置

```
public/images/
├── hero-bg.svg      # Hero background (1920x1080 recommended)
├── profile.svg      # Profile photo (400x400 recommended)
└── og-image.svg     # Social sharing image (1200x630 required)

public/
├── favicon.svg      # Browser tab icon (32x32)
└── apple-touch-icon.svg  # iOS home screen icon (180x180)
```

### Recommended Formats / 推荐格式

| Image | Format | Size | Notes |
|-------|--------|------|-------|
| Hero Background | WebP or JPG | 1920x1080px | Use WebP for best compression |
| Profile Photo | WebP or PNG | 400x400px | Square, PNG if transparency needed |
| OG Image | JPG or PNG | 1200x630px | Required for social sharing |
| Favicon | SVG or ICO | 32x32px | SVG preferred for scalability |

### Step-by-Step Replacement / 替换步骤

1. **Prepare your images / 准备图片**

   - Optimize images for web (compress using tools like [TinyPNG](https://tinypng.com/) or [Squoosh](https://squoosh.app/))
   - Use WebP format when possible for smaller file sizes

   - 为网页优化图片（使用 [TinyPNG](https://tinypng.com/) 或 [Squoosh](https://squoosh.app/) 压缩）
   - 尽可能使用 WebP 格式以减小文件大小

2. **Replace the files / 替换文件**

   ```bash
   # Replace hero background
   cp your-hero-image.webp public/images/hero-bg.webp

   # Replace profile photo
   cp your-profile-photo.webp public/images/profile.webp
   ```

3. **Update file references (if changing format) / 更新文件引用（如更改格式）**

   If changing from SVG to WebP/JPG, update the component files:

   如果从 SVG 更改为 WebP/JPG，需要更新组件文件：

   **Hero.astro:**
   ```astro
   <img src="/images/hero-bg.webp" ... />
   ```

   **About.astro:**
   ```astro
   <img src="/images/profile.webp" ... />
   ```

4. **Verify changes / 验证更改**
   ```bash
   npm run dev
   ```

### Image Optimization Tips / 图片优化建议

- **Hero Background:** Use gradient overlays for better text readability
- **Profile Photo:** Use a professional headshot with good lighting
- **File Size:** Keep images under 200KB each for fast loading

- **首屏背景：** 使用渐变遮罩以提高文字可读性
- **头像照片：** 使用光线良好的专业头像照片
- **文件大小：** 每张图片保持在 200KB 以内以加快加载速度

---

## Updating Social Media Links / 更新社交媒体链接

### Platform Links / 平台链接

Edit the `platforms` array in `src/data/content.json`:

编辑 `src/data/content.json` 中的 `platforms` 数组：

```json
{
  "videos": {
    "platforms": [
      {
        "name": "YouTube",
        "nameCn": "YouTube",
        "description": "高清瑜伽教学视频，完整课程分享",
        "url": "https://youtube.com/@your-channel",  // UPDATE THIS
        "followers": "10万+"
      },
      {
        "name": "Bilibili",
        "nameCn": "哔哩哔哩",
        "description": "瑜伽教程与日常分享，弹幕互动",
        "url": "https://space.bilibili.com/123456789",  // UPDATE THIS
        "followers": "5万+"
      },
      {
        "name": "Xiaohongshu",
        "nameCn": "小红书",
        "description": "瑜伽穿搭与生活方式分享",
        "url": "https://www.xiaohongshu.com/user/profile/abc123",  // UPDATE THIS
        "followers": "8万+"
      }
    ]
  }
}
```

### Contact Information / 联系方式

Update the `contact` section:

更新 `contact` 部分：

```json
{
  "contact": {
    "heading": "联系我",
    "subheading": "有任何问题或合作意向，欢迎联系我",
    "email": "your-email@example.com",  // UPDATE THIS
    "wechat": "your_wechat_id"  // UPDATE THIS
  }
}
```

### Footer Social Links / 页脚社交链接

The footer uses the same platform URLs from the `videos.platforms` array. Updating those will automatically update the footer.

页脚使用 `videos.platforms` 数组中的相同链接。更新这些链接会自动更新页脚。

### URL Format Reference / URL 格式参考

| Platform | URL Format |
|----------|------------|
| YouTube | `https://youtube.com/@channelname` or `https://youtube.com/c/channelname` |
| Bilibili | `https://space.bilibili.com/用户ID` |
| Xiaohongshu | `https://www.xiaohongshu.com/user/profile/用户ID` |

---

## Common Tasks / 常见任务

### Change the Instructor Name / 更改教练姓名

1. Open `src/data/content.json`
2. Update these fields:
   ```json
   {
     "hero": {
       "name": "新教练姓名"
     },
     "footer": {
       "copyright": "2026 新教练姓名 版权所有"
     }
   }
   ```

### Update Certifications / 更新资质认证

Edit the `about.certifications` array:

编辑 `about.certifications` 数组：

```json
{
  "about": {
    "certifications": [
      "RYT-200 认证瑜伽教练",
      "RYT-500 高级认证",
      "阴瑜伽认证教练",
      "产前瑜伽认证",
      "冥想导师认证"
    ]
  }
}
```

### Update SEO Meta Tags / 更新 SEO 元标签

For advanced SEO updates, edit `src/layouts/BaseLayout.astro`:

要进行高级 SEO 更新，编辑 `src/layouts/BaseLayout.astro`：

```astro
---
const {
  title = '新网站标题 - 关键词',
  description = '新的网站描述，包含关键词...',
  keywords = '瑜伽教练,关键词1,关键词2...'
} = Astro.props;
---
```

### Add a New Section / 添加新区块

1. Create a new component in `src/components/`
2. Import and add it to `src/pages/index.astro`
3. Add corresponding content to `content.json`

**详细步骤：**
1. 在 `src/components/` 中创建新组件
2. 在 `src/pages/index.astro` 中导入并添加
3. 在 `content.json` 中添加相应内容

---

## Troubleshooting / 故障排除

### JSON Syntax Errors / JSON 语法错误

If you see errors after editing `content.json`:

如果编辑 `content.json` 后出现错误：

1. Use a JSON validator: [jsonlint.com](https://jsonlint.com/)
2. Check for:
   - Missing commas between items
   - Missing quotes around strings
   - Trailing commas after the last item

**常见问题：**
- 项目之间缺少逗号
- 字符串缺少引号
- 最后一项后面有多余的逗号

### Images Not Showing / 图片不显示

1. Verify the image file exists in `public/images/`
2. Check the file extension matches the reference in the component
3. Clear browser cache and refresh

**排查步骤：**
1. 确认图片文件存在于 `public/images/`
2. 检查组件中引用的文件扩展名是否匹配
3. 清除浏览器缓存并刷新

### Changes Not Appearing / 更改未生效

1. Make sure the development server is running (`npm run dev`)
2. Hard refresh the browser (Ctrl+Shift+R / Cmd+Shift+R)
3. Check the terminal for any build errors

**排查步骤：**
1. 确保开发服务器正在运行 (`npm run dev`)
2. 强制刷新浏览器 (Ctrl+Shift+R / Cmd+Shift+R)
3. 检查终端是否有构建错误

---

## Need Help? / 需要帮助？

Refer to the main [README.md](./README.md) for setup instructions and the [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) for styling guidelines.

请参阅 [README.md](./README.md) 获取设置说明，参阅 [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) 获取样式指南。
