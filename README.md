# Markdown 博客

基于 Next.js 的个人博客，支持 Markdown 文章展示与在线内容生成，可直接部署到 [Vercel](https://vercel.com)。

## 功能

- **Markdown 展示**：文章以 `.md` 文件存储，支持 GFM 语法（表格、代码块、引用等）
- **内容自生成**：`/write` 页面提供在线编辑器，可实时预览并下载/复制 Markdown 文件
- **Vercel 部署**：Next.js 原生支持，推送代码后自动构建部署

## 本地运行

```bash
npm install
npm run dev
```

浏览器访问 [http://localhost:43123](http://localhost:43123)。

## 添加文章

1. 打开 **写文章** 页面编写内容，或手动创建 Markdown 文件
2. 将文件保存到 `content/posts/` 目录，例如 `content/posts/my-post.md`
3. 文件需包含 frontmatter：

```markdown
---
title: "文章标题"
date: "2026-08-30"
description: "文章摘要"
tags: ["标签1", "标签2"]
---

正文内容...
```

4. 重启开发服务器或重新部署后即可看到新文章

## 部署到 Vercel

1. 将项目推送到 GitHub 仓库
2. 登录 [Vercel](https://vercel.com)，点击 **Add New Project**
3. 导入该 GitHub 仓库，保持默认设置（Framework Preset: **Next.js**）
4. 点击 **Deploy**

之后每次向主分支推送代码，Vercel 会自动重新构建并发布。

## 同步到 GitHub

### 方式一：在 Cursor 中创建仓库（推荐）

在 Agent 对话界面点击 **Create repo**，按提示创建 GitHub 仓库，代码会自动同步。

### 方式二：使用 GitHub CLI

```bash
# 1. 登录 GitHub（按提示在浏览器中完成授权）
gh auth login

# 2. 创建仓库并推送（仓库名可自定义）
./scripts/sync-github.sh markdown-blog public
```

### 方式三：手动关联已有仓库

```bash
git remote add github https://github.com/<你的用户名>/<仓库名>.git
git push -u github main
```

## 项目结构

```
app/
  page.tsx              # 文章列表首页
  blog/[slug]/page.tsx  # 单篇文章页
  write/page.tsx        # Markdown 编辑器
content/posts/          # Markdown 文章目录
components/             # UI 与 Markdown 组件
lib/posts.ts            # 文章读取逻辑
```

## 技术栈

- [Next.js](https://nextjs.org) (App Router)
- [Tailwind CSS](https://tailwindcss.com) + [shadcn/ui](https://ui.shadcn.com)
- [react-markdown](https://github.com/remarkjs/react-markdown) + [remark-gfm](https://github.com/remarkjs/remark-gfm)
- [gray-matter](https://github.com/jonschlinkert/gray-matter)（解析 frontmatter）
