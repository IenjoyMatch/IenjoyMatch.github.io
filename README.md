# IenjoyMatch 的个人网站

这是使用 GitHub Pages 托管的静态个人网站。网站入口为 `index.html`，样式位于 `style.css`，交互效果位于 `nav.js`、`glass.js` 和 `portrait-hdr.js`。

可以继续在本地或 GitHub 中修改这些文件；将修改提交到网站的发布分支后，GitHub Pages 会重新发布。头像图片和字体文件也需要随网页一同保留。

## 网页字体

原版 MiSans 可变字体保留在源码中，供本地预览和排版对照。自动发布时使用 assets/fonts/misans-vf 中的小米官方 WOFF2 分包，浏览器根据当前文字按需加载。

构建流程会检查页面、脚本和样式中的字符。遇到 MiSans 分包未收录的汉字，会优先选用小米官方 MiSans L3 网页分包。需要 L3 字体时，构建过程会从小米服务器下载对应分包并缓存，发布版本随站点提供这些文件。L3 未覆盖的字会从开源备用字体中提取，并添加相应的 Unicode 范围。发布前会检查字体实际加载体积及桌面、移动端排版。

## 权利与第三方许可

本站由 IenjoyMatch 拥有相关权利的原创部分保留所有权利，具体范围见 [LICENSE](LICENSE)。第三方组件、字体及其相关内容继续适用各自的许可条款。

网站使用 MiSans 字体，字体版权与授权条件见 `MiSans-LICENSE.pdf`。其他第三方许可见 `THIRD-PARTY-NOTICES.txt`。
