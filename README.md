# Lior.Tzuri 个人主页

单页静态网站，深色版式，移动端优先。页面结构为：整幅人像封面 → 四字标题 → 循环字幕条 → 署名与联系方式。除本地图片外无任何外部请求，可直接部署到任意静态托管服务。

## 文件

| 文件 | 说明 |
| --- | --- |
| `index.html` | 页面本体，样式内联 |
| `hero.jpg` | 封面图片，1086 × 1448，约 214 KB |
| `preview-mobile.png` | 390 px 宽度下的渲染预览 |
| `preview-desktop.png` | 1280 px 宽度下的渲染预览 |

本地预览：直接双击 `index.html` 即可，无需服务器。

## 上线前需要修改的两处

打开 `index.html`，定位到第 118–119 行：

```html
<a href="https://github.com/">GITHUB</a>
<a href="mailto:you@example.com">EMAIL</a>
```

- 第 118 行：将 `href` 替换为实际的 GitHub 主页地址。
- 第 119 行：将 `mailto:` 之后的地址替换为实际邮箱；不公开邮箱时删除该行即可。

未修改时页面仍可正常访问，两处分别指向 GitHub 首页与示例邮箱。

## 部署到 GitHub Pages

1. 登录 GitHub，新建仓库，仓库名自定（例如 `home`），可见性选择 Public。
2. 在仓库页面选择 Add file → Upload files，上传 `index.html` 与 `hero.jpg`，提交。
3. 进入 Settings → Pages，Source 选择 Deploy from a branch，分支选择 `main`，目录选择 `/ (root)`，保存。
4. 等待约一分钟，访问地址为 `https://<用户名>.github.io/<仓库名>/`。

若仓库名直接取 `<用户名>.github.io`，访问地址即为 `https://<用户名>.github.io/`，无需子路径。

## 说明

- 标题四字在源码中拆为四个 `<span>`，用于逐字入场动画；修改文字时需同步修改四个标签及 `aria-label`。
- 更换封面：以同名文件覆盖 `hero.jpg`。原始比例为 3:4 时版式不变；其他比例在桌面端会被裁切。
- 桌面端封面高度为视口高度的 80%，超出部分从底部裁切；移动端按原比例完整显示。
- 页面遵循 `prefers-reduced-motion` 设置，该设置开启时入场动画与字幕循环停止。
- 中国大陆访问 `github.io` 的稳定性因地区与网络环境而异。如需更换托管平台，页面为纯静态文件，可整体迁移。
