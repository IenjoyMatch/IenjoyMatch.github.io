# IenjoyMatch 的个人网站

这是使用 GitHub Pages 托管的静态个人网站。网站入口为 `index.html`，样式位于 `style.css`，交互效果位于 `nav.js`、`glass.js` 和 `portrait-hdr.js`。

可以继续在本地或 GitHub 中修改这些文件；将修改提交到网站的发布分支后，GitHub Pages 会重新发布。头像图片和字体文件也需要随网页一同保留。

## 网页字体

原版 MiSans 可变字体保留在源码中，供本地预览和排版对照。自动发布时使用 assets/fonts/misans-vf 中的小米官方 WOFF2 分包，浏览器根据当前文字按需加载。

构建流程会检查页面、脚本和样式中的字符。遇到 MiSans 分包未收录的汉字，会优先选用小米官方 MiSans L3 网页分包。需要 L3 字体时，构建过程会从小米服务器下载对应分包并缓存，发布版本随站点提供这些文件。L3 未覆盖的字会从开源备用字体中提取，并添加相应的 Unicode 范围。发布前会检查字体实际加载体积及桌面、移动端排版。

## 首页笔迹遮罩

`ink-engine.js` 使用参考站当前 `.05.js` 脚本中的原始笔迹模块，保留其流场、鼠标与触控输入、自动时间线、渲染器及着色器。`hero-fluid.js` 只负责本站的坐标映射和缩放时的启停；`hero-reveal.js` 负责黄金鸟与底图的配准，以及鸟图、等高线和星系共用遮罩的合成。

`scripts/hero-fluid-reference-lock.json` 记录原始模块及着色器校验值。发布构建会检查它们，避免后续更新时无意改动笔迹核心。源码保持可编辑，压缩和混淆仅在发布副本中进行。

## 权利与第三方许可

本站由 IenjoyMatch 拥有相关权利的原创部分保留所有权利，具体范围见 [LICENSE](LICENSE)。第三方组件、字体及其相关内容继续适用各自的许可条款。

网站使用 MiSans 字体，字体版权与授权条件见 `MiSans-LICENSE.pdf`。其他第三方许可见 `THIRD-PARTY-NOTICES.txt`。
