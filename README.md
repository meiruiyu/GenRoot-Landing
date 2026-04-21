# GenRoot Landing Page (Next.js)

**Language / 语言**: [English](#english) | [中文](#中文)

---

## English

GenRoot landing page prototype (single-page). Supports **EN/中文** toggle (default: English). The toggle lives in the top floating reading bar (left of **Get started**).

### Preview

- Vercel Preview: `https://genroot-landing-b8jakj0da-my2944-7202s-projects.vercel.app`

### Tech Stack

- Next.js App Router (`app/`)
- React 18
- Tailwind CSS (this project mainly uses custom CSS + Tailwind base)
- TypeScript

### Local Development

```bash
npm i
npm run dev -- --port 3001
```

Open: `http://localhost:3001`

> If port 3000 is taken, use any other port.

### Build

```bash
npm run build
npm run start
```

### Project Structure

```text
app/
  layout.tsx        # Root layout: mounts LanguageProvider
  page.tsx          # Landing page content (all copy uses Bilingual)
  globals.css       # Global styles (glass style + layout + reading bar)
components/
  Bilingual.tsx          # Render zh/en based on current language
  FloatingReadingBar.tsx # Top reading bar (language toggle + Get started)
  LanguageProvider.tsx   # Global language state + localStorage persistence
  LanguageToggle.tsx     # EN/中文 toggle button
public/              # Static assets (images, icon, background, etc.)
```

### Language Toggle Notes

- Persists selection in `localStorage` (`genroot_lang`).
- Updates `<html lang>` dynamically to `en` or `zh-CN`.

---

## 中文

GenRoot 传播页原型（单页）。支持 **EN/中文** 切换（默认英文），切换按钮在顶部悬浮阅读条右侧操作区，位于 **Get started** 左边。

### Preview

- Vercel Preview：`https://genroot-landing-b8jakj0da-my2944-7202s-projects.vercel.app`

### 技术栈

- Next.js App Router（`app/`）
- React 18
- Tailwind CSS（本项目主要使用自定义 CSS + Tailwind 基础能力）
- TypeScript

### 本地运行

```bash
npm i
npm run dev -- --port 3001
```

访问：`http://localhost:3001`

> 如果 3000 端口被占用，可以换任意端口。

### 构建

```bash
npm run build
npm run start
```

### 目录结构

```text
app/
  layout.tsx        # 根布局：挂 LanguageProvider
  page.tsx          # 传播页内容（所有文案都走 Bilingual）
  globals.css       # 全局样式（glass 风格 + layout + 顶部阅读条等）
components/
  Bilingual.tsx          # 根据当前语言渲染 zh/en
  FloatingReadingBar.tsx # 顶部阅读条（语言切换 + Get started）
  LanguageProvider.tsx   # 全局语言状态 + localStorage 持久化
  LanguageToggle.tsx     # EN/中文 切换按钮
public/              # 静态资源（图片、icon、背景等）
```

### 语言切换说明

- 语言选择会写入 `localStorage`（key：`genroot_lang`），下次打开保持上次选择。
- 会动态更新 `<html lang>` 为 `en` 或 `zh-CN`。

