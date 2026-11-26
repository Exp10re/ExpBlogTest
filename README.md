# 日常 · 一个可以直接发布的静态博客

这是一个纯 HTML + CSS 的个人博客，不需要安装 Node.js，不需要构建，也不需要数据库。把它上传到 GitHub，就能得到一个公开的博客地址。

## 先在本地看一眼

双击 `index.html`，用浏览器打开即可。所有链接都是相对路径，本地和线上都能正常显示。

## 发布到 GitHub Pages（推荐，不需要命令行）

### 第 1 步：准备 GitHub 账号

打开 [github.com](https://github.com/) 注册或登录。

### 第 2 步：新建仓库

1. 打开 [github.com/new](https://github.com/new)。
2. **Repository name** 填 `你的用户名.github.io`，例如用户名是 `xiaoming`，就填 `xiaoming.github.io`。
3. 可见性选择 **Public**（免费账号需要公开仓库才能使用 Pages）。
4. 不要勾选 “Add a README file”，保持空仓库。
5. 点击 **Create repository**。

### 第 3 步：上传文件

1. 在仓库页面点击 **Add file → Upload files**。
2. 打开本地的 `blog` 文件夹，选中里面的 `index.html`、`about.html`、`assets`、`posts`、`README.md`，一起拖进上传区域。
3. 等文件列表加载完，点击下方的 **Commit changes**。

> 注意：要上传 `blog` 文件夹**里面的内容**，不要把 `blog` 文件夹本身拖进去，否则首页会变成 `你的用户名.github.io/blog/`。
>
> `.nojekyll` 是一个隐藏的空文件，网页上传时看不到可以不管；当前这个结构不加它也能正常显示。

### 第 4 步：开启 Pages

1. 进入仓库的 **Settings**（顶部菜单）。
2. 左侧选择 **Pages**。
3. 在 **Build and deployment** 下，Source 选择 **Deploy from a branch**。
4. Branch 选择 **main**，文件夹选择 **/ (root)**，点击 **Save**。

### 第 5 步：访问你的博客

等待 1–3 分钟，刷新 Pages 设置页，顶部会出现 “Your site is live at …”。

地址是：

```text
https://你的用户名.github.io/
```

第一次打开可能会 404，通常再等几分钟就好。

> 如果仓库名不是 `你的用户名.github.io`，而是 `blog` 之类的名字，地址会变成 `https://你的用户名.github.io/blog/`。本站的链接都是相对路径，这种情况下也能正常工作。

## 写一篇新文章

1. 复制 `posts/hello-world.html`，改名为 `posts/my-second-post.html`。文件名建议用英文、数字和短横线。
2. 打开新文件，修改这几处：
   - `<title>文章标题 · 日常</title>`
   - `<meta name="description" content="...">`
   - `<p class="kicker">随笔</p>`：文章分类
   - `<h1>文章标题</h1>`
   - `<time datetime="2026-12-01">2026 年 12 月 1 日</time>`：日期，`datetime` 用 `年-月-日` 格式
   - `<span>约 3 分钟</span>`：阅读时间，估算即可
   - `<div class="prose">` 里的正文
3. 在 `index.html` 的 `<ol class="post-list">` 中，复制一段 `<li>…</li>`，放到最上面，改成新文章的信息。

文章卡片的模板：

```html
<li>
  <a class="post-card" href="posts/my-second-post.html">
    <div class="post-date">
      <time datetime="2026-12-01">2026.12.01</time>
      <span>随笔</span>
    </div>
    <div class="post-body">
      <h3>文章标题</h3>
      <p>一两句话的摘要，会显示在首页。</p>
      <span class="read-more">阅读全文 <span aria-hidden="true">→</span></span>
    </div>
  </a>
</li>
```

4. 把新文件和修改后的 `index.html` 上传到 GitHub（**Add file → Upload files**，覆盖原文件），提交后等一分钟左右即可。

## 改成你自己的

- **站名和标语**：修改 `index.html` 里的 header、hero 和 footer。每篇文章的页头页脚也包含站名，可以一起替换。
- **关于页**：修改 `about.html` 里的自我介绍、邮箱和 GitHub 链接。
- **配色和字体**：修改 `assets/style.css` 顶部的 `:root` 变量；深色模式在同文件的 `@media (prefers-color-scheme: dark)` 里。
- **绑定域名**：在 **Settings → Pages → Custom domain** 填写你的域名，再按 GitHub 的提示配置 DNS。

## 用命令行发布（可选）

如果以后想用 Git 管理，先安装 [Git](https://git-scm.com/)，然后在 `blog` 文件夹里打开 PowerShell（在资源管理器地址栏输入 `powershell` 后回车即可）：

```powershell
git config --global user.name "你的名字"
git config --global user.email "你的邮箱"

git init
git add .
git commit -m "创建博客"
git branch -M main
git remote add origin https://github.com/你的用户名/你的用户名.github.io.git
git push -u origin main
```

第一次 `push` 通常会弹出浏览器让你登录 GitHub。如果命令行要求输入密码，需要使用 Personal Access Token，而不是 GitHub 账号密码。

以后更新文章只需要：

```powershell
git add .
git commit -m "更新文章"
git push
```

## 常见问题

**打开是 404？**
先确认 Pages 已经开启、分支选的是 `main`、目录是 `/ (root)`，然后多等几分钟。仓库必须是 Public。

**页面没有样式？**
上传时目录结构要保持不变：`index.html`、`assets/style.css`、`posts/` 必须在同一层。不要只上传 HTML 文件。

**更新后页面没变化？**
GitHub Pages 需要 1–2 分钟重新构建。用 `Ctrl + F5` 强制刷新，或在仓库的 **Actions** 页面查看部署状态。

**文章文件名可以用中文吗？**
可以，但网址会变成一长串编码，分享起来不好看。建议用英文或拼音。

**仓库名不是 `用户名.github.io` 会怎样？**
网站地址会多一级路径（例如 `/blog/`），当前模板使用的是相对链接，仍然可以正常使用。

## 文件结构

```text
blog/
├── index.html              首页
├── about.html              关于页
├── .nojekyll               告诉 GitHub Pages 不要用 Jekyll 处理站点
├── README.md               这份说明
├── assets/
│   ├── style.css           全站样式
│   └── favicon.svg         网站图标
└── posts/
    ├── hello-world.html
    ├── why-static-site.html
    └── small-things.html
```
