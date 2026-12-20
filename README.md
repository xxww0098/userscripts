# 篡改猴脚本

[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-red.svg)](./LICENSE)

## 跨平台商品主图下载

在篡改猴里打开下面的地址安装。之后篡改猴会按脚本里的 `@version` 检查更新。

https://cdn.jsdelivr.net/gh/xxww0098/userscripts@main/main-image-downloader.user.js

改完脚本请把 `@version` 加大，再推到 `main`。jsDelivr 对 `main` 有缓存，推送后可能要过一会儿才能检查到新版本。

本地测试：

```bash
node --test main-image-downloader.test.cjs
```
