# 悟空的日常 · 个人名片站

数据驱动的纯静态站点，部署到 GitHub Pages 根域名。无框架、无构建步骤，改 `data/*.json` 即可更新内容。

## 目录结构

```
.
├── index.html        首页（hero + 精选项目 + 最新视频 + 入口）
├── projects.html     全部开源项目
├── videos.html       视频 + 配套资源
├── resources.html    资源下载（安卓 APK / 蓝奏云）
├── consulting.html   付费咨询规则 + 商务合作
├── css/style.css     全站样式（琥珀科技配色，顶部 :root 变量集中改色）
├── js/site.js        注入头尾 + 读取 data 渲染
├── data/
│   ├── site.json      品牌 / hero 文案 / 社交链接
│   ├── projects.json  项目列表
│   ├── videos.json    视频（每条含 resources[] 配套资源）
│   └── resources.json 资源下载（蓝奏云直达）
└── assets/
    ├── favicon.png                         站点图标（取自 wkdaily.cpolar.cn）
    └── fonts/
        ├── press-start-2p-latin.woff2      像素英文字体（自托管子集）
        ├── press-start-2p-latin-ext.woff2
        └── fusion-pixel-12px-zh-subset.woff2 像素中文字体（按用到的汉字子集）
```

## 本地预览

`data/*.json` 通过 `fetch` 读取，必须用 http 服务打开，**直接双击 HTML（file://）会被浏览器拦截**。

```bash
cd 站点目录
python3 -m http.server 8090
# 浏览器访问 http://localhost:8090
```

## 怎么填真实内容

- 首页文案 / B站·GitHub·博客·微店·赞助链接 → `data/site.json`
- 项目：增删 `data/projects.json` 里数组元素即可；`links` 支持的键名 `github / demo / docs / site`
- 视频：`data/videos.json`，填 `bvid` 或 `url`，`cover` 放 `assets/` 下图片路径，`resources[]` 放配套下载
- 资源：`data/resources.json`，把占位换成真实蓝奏云链接
- 付费咨询页是手写的，改 `consulting.html` 正文

## 部署到 GitHub Pages（根域名）

根域名仓库名必须等于用户名，即 `wukongdaily.github.io`。当前该仓库不存在（首页返回 404），新建不会覆盖任何内容，也不影响 `/boxadb-home/`。

```bash
cd 站点目录
git init
git add .
git commit -m "init personal site"
git branch -M main
git remote add origin https://github.com/wukongdaily/wukongdaily.github.io.git
git push -u origin main
```

然后在 GitHub 仓库 **Settings → Pages** 选 `Deploy from a branch` / `main` / `/ (root)`，保存。
稍等生效后访问 `https://wukongdaily.github.io/`。

> 注：push / 建仓等远程写操作请先确认再执行。
