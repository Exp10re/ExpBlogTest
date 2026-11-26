# 日常 · 一个静态博客

由 Markdown 写成、构建成静态 HTML，托管在 GitHub Pages。

- 线上地址：<https://exp10re.github.io/ExpBlogTest/>
- 文章源文件：`content/posts/*.md`
- 页面模板：`templates/post.html`、`templates/index.html`
- 生成结果：`posts/*.html`、`index.html`
- 样式与图片：`assets/`
- 首页搜索：`assets/blog-search.js`，索引由构建生成到 `assets/search-index.js`

## 写文章

本地写作台会读取 `content/posts/` 里的 Markdown，生成文章页和首页，然后提交到本仓库。

一篇文章的格式：

```md
---
title: "文章标题"
date: "2026-12-01T20:00:00+08:00"
category: "随笔"
slug: "my-post"
summary: "显示在首页的一句话摘要。"
reading: 3
draft: false
closing: true
---

正文用 Markdown 写。

公式可以写 $a^2+b^2=c^2$，也可以写块级公式：

$$
\int_0^1 x^2\,dx = \frac{1}{3}
$$
```

图片放在 `assets/images/年/月/`，Markdown 里用相对路径引用：

```md
![图片说明](../assets/images/2026/12/example.webp)
```

## 构建与发布

写作台的“发布”会自动完成：

1. 读取 Markdown 和 frontmatter
2. 生成 `posts/<slug>.html`
3. 重新生成 `index.html`
4. commit 并 push 到 `main`

GitHub Pages 使用 `main` 分支的根目录发布，推送后 1–2 分钟更新。

## 注意

- 不要直接编辑 `posts/*.html` 和 `index.html`，它们是构建产物，下次发布会覆盖。
- 想改页面结构，改 `templates/`；想改配色和字体，改 `assets/style.css`。
- 想改站名、标语和线上地址，改 `site.json`。
- `about.html` 是手写页面，不参与文章构建。
