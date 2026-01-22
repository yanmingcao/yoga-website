# Design System

# 设计系统

This document describes the design tokens, color palette, typography, and components used in the yoga instructor website.

本文档描述瑜伽教练网站使用的设计规范、配色方案、字体排版和组件。

---

## Table of Contents / 目录

- [Color Palette / 配色方案](#color-palette--配色方案)
- [Typography / 字体排版](#typography--字体排版)
- [Spacing / 间距](#spacing--间距)
- [Components / 组件](#components--组件)
- [Animations / 动画效果](#animations--动画效果)
- [Responsive Breakpoints / 响应式断点](#responsive-breakpoints--响应式断点)

---

## Color Palette / 配色方案

The color palette reflects yoga principles: calm, balanced, and natural.

配色方案体现瑜伽理念：宁静、平衡、自然。

### Primary Colors / 主色

| Color | Hex | CSS Variable | Usage |
|-------|-----|--------------|-------|
| Sage Green | `#8B9A7D` | `--color-primary` | Buttons, accents, highlights / 按钮、强调、高亮 |

**Sage Green Scale / 鼠尾草绿色阶:**

| Shade | Hex | Tailwind Class |
|-------|-----|----------------|
| 50 | `#F2F4F0` | `primary-50` |
| 100 | `#E5E9E1` | `primary-100` |
| 200 | `#CBD3C3` | `primary-200` |
| 300 | `#B1BDA5` | `primary-300` |
| 400 | `#97A787` | `primary-400` |
| **500** | **`#8B9A7D`** | **`primary` (default)** |
| 600 | `#6F7B63` | `primary-600` |
| 700 | `#535C4A` | `primary-700` |
| 800 | `#373D31` | `primary-800` |
| 900 | `#1B1E19` | `primary-900` |

### Secondary Colors / 次色

| Color | Hex | CSS Variable | Usage |
|-------|-----|--------------|-------|
| Soft Lavender | `#B8A9C9` | `--color-secondary` | Subtle backgrounds, hover states / 柔和背景、悬停状态 |

**Lavender Scale / 薰衣草紫色阶:**

| Shade | Hex | Tailwind Class |
|-------|-----|----------------|
| 50 | `#F7F5F9` | `secondary-50` |
| 100 | `#EFEBF3` | `secondary-100` |
| 200 | `#DFD7E7` | `secondary-200` |
| 300 | `#CFC3DB` | `secondary-300` |
| 400 | `#BFAFCF` | `secondary-400` |
| **500** | **`#B8A9C9`** | **`secondary` (default)** |
| 600 | `#9687A1` | `secondary-600` |
| 700 | `#706579` | `secondary-700` |
| 800 | `#4A4351` | `secondary-800` |
| 900 | `#252129` | `secondary-900` |

### Neutral Colors / 中性色

| Color | Hex | CSS Variable | Usage |
|-------|-----|--------------|-------|
| Neutral Light | `#F5F5F0` | `--color-neutral-light` | Page background / 页面背景 |
| Neutral Warm | `#E8E4DE` | `--color-neutral-warm` | Section backgrounds / 区块背景 |
| White | `#FFFFFF` | `--color-white` | Cards, clean spaces / 卡片、留白 |

### Text Colors / 文字颜色

| Color | Hex | CSS Variable | Usage |
|-------|-----|--------------|-------|
| Text Primary | `#2D3436` | `--color-text-primary` | Main text, headings / 主要文字、标题 |
| Text Secondary | `#636E72` | `--color-text-secondary` | Descriptions, captions / 描述、说明 |

### Platform Colors / 平台色彩

| Platform | Hex | CSS Variable | Tailwind Class |
|----------|-----|--------------|----------------|
| YouTube | `#FF0000` | `--color-youtube` | `platform-youtube` |
| Bilibili | `#00A1D6` | `--color-bilibili` | `platform-bilibili` |
| Xiaohongshu | `#FF2442` | `--color-xiaohongshu` | `platform-xiaohongshu` |

### Usage Examples / 使用示例

```html
<!-- Primary button -->
<button class="bg-primary text-white hover:bg-primary-600">
  按钮文字
</button>

<!-- Card with neutral background -->
<div class="bg-neutral-warm rounded-card p-6">
  卡片内容
</div>

<!-- Platform-colored element -->
<span class="text-platform-bilibili">哔哩哔哩</span>
```

---

## Typography / 字体排版

### Font Family / 字体家族

**Primary Font:** Noto Sans SC (思源黑体)

This font provides excellent Chinese character rendering with multiple weights.

此字体提供出色的中文字符渲染和多种字重。

```css
font-family: 'Noto Sans SC', -apple-system, BlinkMacSystemFont,
             'PingFang SC', 'Microsoft YaHei', sans-serif;
```

**Fallback Stack / 后备字体：**
1. Noto Sans SC (Google Fonts)
2. System fonts (-apple-system, BlinkMacSystemFont)
3. PingFang SC (macOS/iOS Chinese)
4. Microsoft YaHei (Windows Chinese)
5. Generic sans-serif

### Font Sizes / 字体大小

| Name | Size | Line Height | Weight | Tailwind | Usage |
|------|------|-------------|--------|----------|-------|
| Hero | 3rem (48px) | 1.2 | 700 | `text-hero` | Hero title / 首屏标题 |
| H1 | 2.25rem (36px) | 1.3 | 600 | `text-h1` | Section headings / 区块标题 |
| H2 | 1.875rem (30px) | 1.4 | 600 | `text-h2` | Sub-headings / 副标题 |
| H3 | 1.5rem (24px) | 1.5 | 500 | `text-h3` | Card titles / 卡片标题 |
| Body | 1rem (16px) | 1.75 | 400 | `text-body` | Body text / 正文 |
| Small | 0.875rem (14px) | 1.5 | 400 | `text-small` | Captions / 说明文字 |

### Mobile Font Sizes / 移动端字体大小

On screens smaller than 640px, font sizes are automatically reduced:

在小于 640px 的屏幕上，字体大小自动缩小：

| Name | Desktop | Mobile |
|------|---------|--------|
| Hero | 3rem | 2rem |
| H1 | 2.25rem | 1.75rem |
| H2 | 1.875rem | 1.5rem |
| H3 | 1.5rem | 1.25rem |

### Usage Examples / 使用示例

```html
<!-- Hero title -->
<h1 class="text-hero font-bold">欢迎来到瑜伽世界</h1>

<!-- Section heading -->
<h2 class="text-h1">关于我</h2>

<!-- Body text -->
<p class="text-body text-text-secondary">
  瑜伽不仅是身体的练习...
</p>
```

---

## Spacing / 间距

### Section Spacing / 区块间距

| Name | Desktop | Mobile | Tailwind |
|------|---------|--------|----------|
| Section | 5rem (80px) | 3rem (48px) | `py-section` / `py-section-sm` |

### Container / 容器

- Max width: 1280px (1200px on large screens)
- Horizontal padding: 1rem (mobile), 1.5rem (tablet), 2rem (desktop)

```html
<div class="container-custom">
  <!-- Content here -->
</div>
```

### Card Border Radius / 卡片圆角

```css
border-radius: 1rem; /* Tailwind: rounded-card */
```

---

## Components / 组件

### Header Component / 导航组件

**File:** `src/components/Header.astro`

- Fixed position navigation
- Transparent on top, white background on scroll
- Mobile hamburger menu with slide-in animation
- Smooth scroll to sections

**特点：**
- 固定位置导航
- 顶部透明，滚动后白色背景
- 移动端汉堡菜单带滑入动画
- 平滑滚动到各区块

### Hero Component / 首屏组件

**File:** `src/components/Hero.astro`

- Full viewport height on mobile, 80vh on desktop
- Background image with gradient overlay
- Centered text with fade-in animation
- Scroll indicator at bottom

**特点：**
- 移动端全屏高度，桌面端 80vh
- 背景图带渐变遮罩
- 居中文字带淡入动画
- 底部滚动指示器

### About Component / 关于组件

**File:** `src/components/About.astro`

- Two-column layout on desktop (image | text)
- Stacked layout on mobile
- Certifications list with checkmark icons
- Philosophy quote block

**特点：**
- 桌面端双栏布局（图片 | 文字）
- 移动端堆叠布局
- 带勾选图标的认证列表
- 教学理念引用块

### PlatformCard Component / 平台卡片组件

**File:** `src/components/PlatformCard.astro`

**Props:**
| Prop | Type | Description |
|------|------|-------------|
| `name` | string | Platform name (English) |
| `nameCn` | string | Platform name (Chinese) |
| `description` | string | Platform description |
| `url` | string | Platform URL |
| `followers` | string | Follower count |
| `platform` | string | Platform identifier for styling |

**Styling:**
- Platform-specific accent colors on hover
- Lift effect with shadow on hover
- Card dimensions: responsive width

**使用示例：**
```astro
<PlatformCard
  name="Bilibili"
  nameCn="哔哩哔哩"
  description="瑜伽教程与日常分享"
  url="https://space.bilibili.com/xxx"
  followers="5万+"
  platform="bilibili"
/>
```

### VideoSection Component / 视频区块组件

**File:** `src/components/VideoSection.astro`

- Section header with heading and subheading
- 3-column grid on desktop, single column on mobile
- Contains three PlatformCard components

### Contact Component / 联系组件

**File:** `src/components/Contact.astro`

- Email contact card
- WeChat contact card
- Social media links row

### Footer Component / 页脚组件

**File:** `src/components/Footer.astro`

- Three-column layout (brand | quick links | social)
- Copyright text
- Social media icons with hover effects

### SocialIcon Component / 社交图标组件

**File:** `src/components/SocialIcon.astro`

Provides SVG icons for:
- YouTube
- Bilibili
- Xiaohongshu
- WeChat
- Email

**Usage / 使用：**
```astro
<SocialIcon name="bilibili" class="w-6 h-6" />
```

---

## Animations / 动画效果

### Built-in Animations / 内置动画

| Animation | Class | Description |
|-----------|-------|-------------|
| Fade In | `animate-fade-in` | Opacity 0 to 1 |
| Fade In Up | `animate-fade-in-up` | Fade in with upward movement |
| Bounce Gentle | `animate-bounce-gentle` | Subtle bounce effect |
| Float | `animate-float` | Floating up and down |
| Pulse Soft | `animate-pulse-soft` | Subtle pulsing effect |

### Scroll Animations / 滚动动画

Elements with these classes animate when scrolled into view:

带有这些类的元素在滚动到视口时会触发动画：

| Class | Effect |
|-------|--------|
| `scroll-animate` | Fade in + slide up |
| `scroll-animate-fade` | Fade in only |
| `scroll-animate-left` | Slide in from left |
| `scroll-animate-right` | Slide in from right |
| `scroll-animate-scale` | Scale in |
| `scroll-animate-stagger` | Staggered children animation |

**Usage / 使用：**
```html
<div class="scroll-animate">
  This content fades in when scrolled into view
</div>
```

### Hover Effects / 悬停效果

| Class | Effect |
|-------|--------|
| `card:hover` | Lift up + enhanced shadow |
| `btn:hover` | Ripple effect |
| `link-hover-underline` | Animated underline |
| `icon-hover-rotate` | 15 degree rotation |
| `icon-hover-scale` | 1.15x scale |
| `social-icon-hover` | Lift + color change |
| `img-hover-zoom` | Image zoom effect |

### Animation Delays / 动画延迟

```html
<div class="animation-delay-100">100ms delay</div>
<div class="animation-delay-200">200ms delay</div>
<div class="animation-delay-300">300ms delay</div>
<div class="animation-delay-400">400ms delay</div>
<div class="animation-delay-500">500ms delay</div>
```

### Reduced Motion / 减少动画

All animations respect the `prefers-reduced-motion` media query for accessibility.

所有动画都遵循 `prefers-reduced-motion` 媒体查询以保证无障碍性。

---

## Responsive Breakpoints / 响应式断点

| Breakpoint | Size | Target |
|------------|------|--------|
| Default | < 640px | Mobile phones / 手机 |
| `sm` | >= 640px | Small tablets / 小平板 |
| `md` | >= 768px | Tablets / 平板 |
| `lg` | >= 1024px | Laptops / 笔记本 |
| `xl` | >= 1280px | Desktops / 桌面 |

### Mobile-First Approach / 移动优先

Styles are written mobile-first. Use breakpoint prefixes to add larger screen styles:

样式采用移动优先编写。使用断点前缀添加大屏样式：

```html
<!-- Single column on mobile, 3 columns on large screens -->
<div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
  ...
</div>
```

### Touch Device Optimizations / 触摸设备优化

When `hover: none` is detected:
- Buttons have minimum 48px touch targets
- Card hover effects are disabled
- Better for mobile experience

---

## CSS Custom Properties Reference / CSS 自定义属性参考

All design tokens are available as CSS custom properties:

所有设计令牌都可作为 CSS 自定义属性使用：

```css
:root {
  /* Colors */
  --color-primary: #8B9A7D;
  --color-secondary: #B8A9C9;
  --color-neutral-light: #F5F5F0;
  --color-neutral-warm: #E8E4DE;
  --color-text-primary: #2D3436;
  --color-text-secondary: #636E72;
  --color-white: #FFFFFF;

  /* Platform colors */
  --color-youtube: #FF0000;
  --color-bilibili: #00A1D6;
  --color-xiaohongshu: #FF2442;

  /* Typography */
  --font-family: 'Noto Sans SC', ...;
  --font-size-hero: 3rem;
  --font-size-h1: 2.25rem;
  --font-size-h2: 1.875rem;
  --font-size-h3: 1.5rem;
  --font-size-body: 1rem;
  --font-size-small: 0.875rem;

  /* Spacing */
  --section-padding: 5rem;
  --section-padding-mobile: 3rem;

  /* Transitions */
  --transition-fast: 150ms ease;
  --transition-normal: 300ms ease;
  --transition-slow: 500ms ease;
}
```

---

## Shadow Reference / 阴影参考

| Name | Value | Tailwind |
|------|-------|----------|
| Card | `0 4px 6px -1px rgba(0,0,0,0.05), 0 2px 4px -1px rgba(0,0,0,0.03)` | `shadow-card` |
| Card Hover | `0 10px 15px -3px rgba(0,0,0,0.08), 0 4px 6px -2px rgba(0,0,0,0.04)` | `shadow-card-hover` |

---

## Files Reference / 文件参考

| File | Purpose |
|------|---------|
| `tailwind.config.mjs` | Tailwind CSS configuration with all design tokens |
| `src/styles/global.css` | Global CSS with custom properties and utilities |
| `src/layouts/BaseLayout.astro` | Base layout with fonts and meta tags |

---

For implementation details, refer to the source files directly.

有关实现细节，请直接参阅源文件。
