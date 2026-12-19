# 绿建大师智能体

这是「绿建大师」静态 Web 工作台，使用原生 HTML、CSS 与 JavaScript，无需安装依赖或启动服务。

## 运行

克隆仓库后，在浏览器中打开 `demo/index.html` 即可离线查看。

## 维护案例图片

1. 将核对过的图片保存到 `demo/images/projects/` 下对应建筑师的目录。在 `demo/case-overrides.json` 按案例编号编辑，图片路径相对于 `demo/`。
2. 用 `gallery` 收录现场照片和效果图，`photo` 指向其中的封面。用 `drawings` 收录有出处的图纸、手稿和分析图，`maps` 收录导览图，`diagrams` 收录标明无比例的自绘示意。没有资料的分类留空。
3. 每张图填写标题 `title`、本地路径 `path`、出处页 `url`、来源 `source` 和署名 `credit`。可另存原图链接 `original`。共享或发布前请核对图片授权。
4. 在仓库根目录运行 `node demo/complete-cases.cjs`，检查本地文件并同步到离线页面使用的 `demo/data.js`。刷新资料库验证图片、放大和出处链接。提交时一并包含图片、JSON 和更新后的 `data.js`。

## 目录

- `demo/`：工作台页面、样式、交互逻辑、8 位建筑师的 48 个案例数据及运行所需图片资源。
- `architects/`：建筑师与代表案例的整理档案、设计方法说明及来源核验记录。

课堂演示压缩包、提交材料、过程记录、临时目录和生成文件不纳入仓库。
