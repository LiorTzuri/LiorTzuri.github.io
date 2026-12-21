# Lior.Tzuri 个人主页

单页静态网站，深色纯字版式：四字标题、循环字幕条、署名与联系方式。无图片、无外部请求，整页 4 KB。

## 文件

| 文件 | 说明 |
| --- | --- |
| `index.html` | 页面本体，样式内联 |
| `preview-mobile.png` | 390 px 宽度下的渲染预览 |
| `preview-desktop.png` | 1280 px 宽度下的渲染预览 |

本地预览：直接双击 `index.html`。

## 上线前需要修改的两处

打开 `index.html`，定位到第 106–107 行：

```html
<a href="https://github.com/">GITHUB</a>
<a href="mailto:you@example.com">EMAIL</a>
```

- 第 106 行：将 `href` 替换为实际的 GitHub 主页地址。
- 第 107 行：将 `mailto:` 之后的地址替换为实际邮箱；不公开邮箱时删除该行。

## 当前部署

仓库：`LiorTzuri/LiorTzuri.github.io`，访问地址 `https://liortzuri.github.io/`。

仓库名取 `<用户名>.github.io` 时，GitHub Pages 直接服务于域名根路径，地址最短。若改用其他仓库名（例如 `home`），地址会变成 `https://<用户名>.github.io/home/`。

## 部署到 GitHub Pages

1. 登录 GitHub，新建仓库，仓库名填 `<用户名>.github.io`，可见性选择 Public。
2. 选择 Add file → Upload files，上传 `index.html`，提交。
3. 进入 Settings → Pages，Source 选择 Deploy from a branch，分支选择 `main`，目录选择 `/ (root)`，保存。
4. 等待约一分钟，访问 `https://<用户名>.github.io/`。

## 说明

- 标题四字在源码中拆为四个 `<span>`，用于逐字入场动画；修改文字时需同步修改四个标签及 `aria-label`。
- 页面高度取满一屏（`100svh`），署名与联系方式贴底；内容超出时正常滚动。
- 页面遵循 `prefers-reduced-motion` 设置，该设置开启时入场动画与字幕循环停止。
- 中国大陆访问 `github.io` 的稳定性因地区与网络环境而异。若需更换托管平台，页面为纯静态文件，可整体迁移。
