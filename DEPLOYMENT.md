# Deployment (Vercel)

**Language / 语言**: [English](#english) | [中文](#中文)

---

## English

This project is already linked to Vercel (see `.vercel/project.json`).

### Preview Deploy

Run in the project root:

```bash
npx vercel deploy --yes
```

You will get:

- Preview URL (public)
- Inspect URL (Vercel dashboard)

### Production Deploy

```bash
npx vercel deploy --prod
```

### Notes / Troubleshooting

- **`vercel` command not found**
  - Prefer `npx vercel ...` (no global install required)
- **Port conflict**
  - Run locally with `npm run dev -- --port 3001` (or any free port)

---

## 中文

本项目已链接到 Vercel（存在 `.vercel/project.json`）。

### 预览部署（Preview）

在项目根目录执行：

```bash
npx vercel deploy --yes
```

命令会输出：

- Preview URL（可直接访问）
- Inspect URL（Vercel 控制台详情页）

### 生产部署（Production）

```bash
npx vercel deploy --prod
```

### 备注 / 常见问题

- **命令找不到 `vercel`**
  - 推荐直接使用 `npx vercel ...`（无需全局安装）
- **端口冲突**
  - 本地 `npm run dev -- --port 3001` 或改成其他端口即可

