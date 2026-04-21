# Architecture

**Language / 语言**: [English](#english) | [中文](#中文)

---

## English

This is a **single-page landing** prototype built with Next.js App Router. The focus is visual storytelling, structured sections, and a lightweight EN/中文 toggle.

### High-level Overview

- **Entry page**: `app/page.tsx` (single page, multiple sections, navigable via the floating reading bar)
- **Global layout**: `app/layout.tsx`
- **Language system**: `LanguageProvider` + `Bilingual` + `LanguageToggle`
- **Navigation / reading bar**: `FloatingReadingBar`
- **Styling**: `app/globals.css` (glassmorphism look, grid layout, responsive styles)

### Rendering Model

- Uses Next.js App Router static prerendering (`next build` outputs static content)
- The page content is driven by static arrays (cards / steps / scenarios, etc.)
- The floating reading bar (client) uses `IntersectionObserver` to highlight the active section

### Internationalization (EN/中文)

#### Goals

- **Default: English**
- **User-toggleable** (button in the reading bar action area, left of **Get started**)
- **Persists user choice** (localStorage)

#### Implementation

- `components/LanguageProvider.tsx`
  - `lang: "en" | "zh"`
  - Reads `localStorage["genroot_lang"]` on mount
  - Writes back on change and updates `document.documentElement.lang`
- `components/Bilingual.tsx`
  - Accepts `zh` and `en`
  - Renders only one based on `lang` (to avoid cramped layout)
- `components/LanguageToggle.tsx`
  - Shows the *next* language: `中文` when in English, `EN` when in Chinese

### Key Components

#### `FloatingReadingBar`

- Input: `items[]` (`id` / `href` / `label`)
- Behavior: observes sections and updates active state
- Actions: `LanguageToggle` + CTA (**Get started**)

#### `Bilingual`

- All copy is wrapped by `Bilingual` (buttons, headings, card bodies)
- Keeps a clear migration path if you later move to dictionary-based i18n

### Styling

`app/globals.css` covers:

- Backdrop / overlay layers
- Glass panel / button reusable classes
- Responsive breakpoints
- Reading bar / footer layout

### Deployment

See `DEPLOYMENT.md`.

---

## 中文

本项目是一个 **单页传播页**（Landing Page）原型，使用 Next.js App Router 渲染静态内容，重点在视觉呈现与叙事信息结构，并提供轻量的 EN/中文 切换能力。

### 总览

- **入口页面**：`app/page.tsx`（单页，多个 section，顶部阅读条可定位）
- **布局与全局能力**：`app/layout.tsx`
- **语言系统**：`LanguageProvider` + `Bilingual` + `LanguageToggle`
- **导航/阅读条**：`FloatingReadingBar`
- **样式**：`app/globals.css`（glassmorphism 视觉、栅格布局、响应式）

### 渲染模型

- 使用 Next.js App Router 的静态预渲染能力（`next build` 输出为静态内容）
- 页面主体内容由静态数据数组驱动（cards / steps / scenarios 等）
- 顶部阅读条（client）通过 `IntersectionObserver` 高亮当前 section

### 国际化（EN/中文）

#### 目标

- **默认英文**
- **用户可切换**（按钮在顶部阅读条右侧动作区，位于 **Get started** 左边）
- **记忆用户选择**（localStorage）

#### 实现

- `components/LanguageProvider.tsx`
  - `lang: "en" | "zh"`
  - 启动时读取 `localStorage["genroot_lang"]`
  - 变化时写入 `localStorage`，并同步更新 `document.documentElement.lang`
- `components/Bilingual.tsx`
  - 接收 `zh` / `en` 两套内容
  - 根据 `lang` 只渲染其中一种（避免双语同屏挤压）
- `components/LanguageToggle.tsx`
  - 显示“将切换到的语言”：英文界面显示 `中文`，中文界面显示 `EN`

### 关键组件

#### `FloatingReadingBar`

- 输入：`items[]`（每项含 `id` / `href` / `label`）
- 行为：监听各 section 的可见性，更新 active 状态
- 动作区：`LanguageToggle` + CTA（**Get started**）

#### `Bilingual`

- 所有文案统一通过 `Bilingual` 封装（按钮、标题、卡片正文等）
- 好处：后续升级为“词条表/JSON 字典”式 i18n 时，替换路径更清晰

### 样式

`app/globals.css` 负责：

- 背景层（backdrop/overlay）
- glass panel / button 复用 class
- 响应式断点
- reading bar / footer 的布局

### 部署

见 `DEPLOYMENT.md`。

