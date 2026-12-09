# NG-Doc

[NextGestures](https://github.com/DoerrDev/NextGestures) 的使用文档，基于 [VitePress](https://vitepress.dev/) 构建。

在线访问：<https://doerrdev.github.io/NG-Doc/>

## 本地预览

```powershell
npm.cmd ci
npm.cmd run dev
```

打开 <http://127.0.0.1:4175/NG-Doc/>。用 `Ctrl + C` 停止预览。

## 维护多语言文档

简体中文使用根目录的 `index.md` 和 `guide/`。英文使用 `en/`，繁體中文使用 `zh-TW/`。
增改文档时，请同步对应语言的文件，并保持相同的相对路径，方便读者在同一篇文档上切换语言。
译文标题可用 `{#段落锚点}` 保留原文的段落链接。站内链接优先使用相对路径，截图统一放在 `public/images/`。
导航与侧栏的三语标题在 `.vitepress/config.mts` 中维护。

## 同步首页皮肤

桌面端增改带 `skin.json` 的内置皮肤后，在 `NG-Doc` 下执行 `npm.cmd run sync:skins`。
脚本默认读取同一工作区的 `../src/skins/presets`，独立检出时可用 `npm.cmd run sync:skins -- <预设目录>` 指定路径。生成的 `preset-gallery.json` 随文档站构建。

## 构建

```powershell
npm.cmd run build
npm.cmd run preview
```

静态站点会生成到 `.vitepress/dist/`，`preview` 会在同一地址预览构建结果。

> Windows 下请在盘符大写的路径（如 `D:\...`）中构建，小写盘符（`d:\...`）会因路径大小写不一致而构建失败。

## 部署

推送到 `main` 后，GitHub Actions（[docs.yml](.github/workflows/docs.yml)）会自动构建并发布到 GitHub Pages。站点位于子路径 `/NG-Doc/`，对应 [.vitepress/config.mts](.vitepress/config.mts) 里的 `base`；如果改用自定义域名，需把 `base` 改回 `/`。
