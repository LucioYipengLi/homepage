# Yipeng Li · Academic Personal Website

使用 Astro 和原生 CSS 构建的静态个人主页，包含 Home Page、Pubs. & Awards 和 Resume。设计参考与未确定的内容记录在 `reference/figma-analysis.md`。

## 本地运行

在项目目录中执行：

```sh
npm install
npm run dev -- --background
```

按终端给出的地址打开网站。后台服务可通过 `npm run astro -- dev status`、`npm run astro -- dev logs` 和 `npm run astro -- dev stop` 管理。构建静态文件使用 `npm run build`，输出目录为 `dist/`。项目的 Node.js 版本要求见 `package.json`。

## 修改内容

- `src/content/site.yaml`：新闻、论文、奖项、研究方向以及 GitHub、Google Scholar 和论文链接。当前新闻和论文内容沿用设计稿的示例，请替换为真实资料。顶部简历图标跳转到 Resume 页面，旧的 `profile.resume` 配置不再影响该入口。
- `src/components/ProfileCard.astro`：姓名、学历、邮箱的展示结构与中英文文本。
- `src/assets/resume/Resume_Eng_YipengLi.pdf` 和 `Resume_CN_YipengLi.pdf`：Resume 页面使用的英文、中文简历；切换网站语言时会切换 PDF。同名替换文件后重新构建即可更新，只有一份时两种语言都会使用现有版本；两份都不存在时页面显示提示。
- `src/components/`：首页、论文与奖项、简历、导航和论文条目的独立 Astro 组件。
- `src/styles/global.css`：颜色、字体、间距、圆角等 CSS 变量与布局样式。
- `src/assets/`：头像、图标和字体。替换文件时请保持组件中的引用一致，并确认字体有网页使用授权。

导航会跳转到三个静态页面；语言和主题切换保存在浏览器本地。中文首页按 Figma 内容呈现，论文页中文标题及其他页面的深色样式是基于现有画板的补充，后续可按设计调整。论文链接留空时不显示对应按钮，填写地址后按钮会在新标签页打开链接；其他缺少目标地址的入口显示占位。

### 编辑 YAML 内容

直接编辑 `src/content/site.yaml`，保留缩进并使用空格。`news`、`publications` 和 `awards` 都按文件顺序显示；日期写为带引号的 `"YYYY-MM-DD"`。示例：

```yaml
news:
  - date: "2026-11-12"
    text: "One paper accepted to RSS!"

publications:
  - title: "论文标题"
    authors: "作者列表"
    venue: "会议或期刊"
    arxiv: "https://arxiv.org/abs/示例"
    website: "" # 没有链接时留空
    featured: true # true 时也显示在首页，可标记多篇

awards:
  - "奖项名称"
```

没有条目时可写 `news: []`、`publications: []` 或 `awards: []`。Astro 会检查配置的字段类型和日期格式；错误会显示在开发服务器或构建输出中。开发服务器运行时保存文件会触发内容更新；如果服务器在首次加入 `src/content.config.ts` 之前就已启动，请先停止并重新启动服务器，以加载新的内容集合。由于网站是静态构建，线上内容需要提交更新并重新构建部署后才会变化。论文图片仍是空白占位，尚未配置图片字段。

构建产物可部署到 Cloudflare Pages：构建命令为 `npm run build`，输出目录为 `dist`。若部署到 GitHub Pages 子路径，需要在 `astro.config.mjs` 中配置对应的 `site` 与 `base`，并检查手动填写的资源链接。
