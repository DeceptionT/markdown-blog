---
title: "在 Vercel 上部署 Next.js 博客"
date: "2026-08-28"
description: "简要说明如何将本博客项目部署到 Vercel，并持续发布 Markdown 文章。"
tags: ["Vercel", "部署", "Next.js"]
---

本博客基于 Next.js App Router 构建，天然适配 [Vercel](https://vercel.com) 平台。

## 部署步骤

1. 将代码推送到 GitHub、GitLab 或 Bitbucket
2. 在 Vercel 控制台导入该仓库
3. 保持默认构建设置（Framework: Next.js）
4. 点击 Deploy，等待构建完成

## 发布新文章

1. 在 **写文章** 页面编辑并下载 Markdown 文件
2. 将文件放入 `content/posts/` 目录
3. 提交并推送到 Git 仓库
4. Vercel 会自动触发重新部署

## 本地开发

```bash
npm install
npm run dev
```

访问 `http://localhost:43123` 即可在本地预览博客。

## 为什么选择文件型内容？

- 文章与代码一起版本管理
- 无需数据库，部署简单
- 适合个人博客与文档站点

如需更复杂的功能（评论、CMS 等），可以在此基础上扩展。
