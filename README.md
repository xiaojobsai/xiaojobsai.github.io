# 开发者主页框架（简体中文和英文）

一套可复用的静态首页框架，用于「苹果应用独立开发者矩阵」：每个开发者邮箱对应一个 GitHub 账号和一个 `用户名.github.io` 站点。
只用 HTML / CSS / JS，不需要构建步骤，直接用浏览器打开 `index.html` 即可预览。

只参考了参考站首页的**版式结构**，没有使用它的文案、标志或图标。

## 页面区块（从上到下）

1. **顶栏**：工作室名（数据字段）、导航（应用 / 理念 / 联系我们）、右侧中文 / English 下拉切换和深浅色切换。
2. **介绍区**：工作室名、一句口号、一段简介、两个按钮（浏览应用 / 联系我们）、应用数量。
3. **应用列表 `#apps`**：标题「我们的应用 / 应用一览」，卡片网格，桌面 3 列，平板 2 列，手机 1 列。
   每张卡片：App Store 图标、应用名、名称下一行副标题、支持的设备，以及「查看详情」。
   「查看详情」进入该应用的 **站内详情页**（`siteUrl`）。没有站内页时才打开 App Store。
4. **理念区 `#beliefs`**：3 张理念卡片，标题为「专注体验」「简洁可靠」「持续改进」，说明已是默认文案。
5. **联系区 `#contact`**：联系邮箱。这一个邮箱同时是开发者邮箱、App Store Connect 账号邮箱和 GitHub 账号邮箱。须经确认后再填，留空时显示「联系邮箱待确认」。
6. **页脚**：版权和年份。

详情页模板在技能目录的 `detail-template/index.html`，不在本首页模板里，避免被当成站点页面发布。复制到站点的 `<应用目录>/index.html` 后，填入该应用的真实名称、副标题、版本、更新日期、图标、截图、描述和已确认的联系邮箱。不要把这个模板里的占位文字直接发布。

## 增删应用：只改一份清单

应用清单是 **`data/site.json`** 里的 `apps` 数组。

- 添加应用：在 `apps` 里加一条。
- 移除应用：删掉对应的一条。
- 排序：改 `order`。

页面实际加载的是同目录的 `data/site.js`（内容相同，只是包成 `window.SITE_DATA = ...`）。
原因是直接双击打开 `index.html` 时，浏览器不允许用 fetch 读取本地 JSON。
改完 `site.json` 后运行一次：

```bash
python3 scripts/build_data.py
```

下面的同步命令会自动执行这一步。

工作室信息在 `studio` 里：`name`（未确认联系邮箱时占位为「开发者」）、`slogan`、`intro`、`contactEmail`。`contactEmail` 只存一个邮箱，它同时用于开发者邮箱、App Store Connect 账号邮箱、页面联系人邮箱和 GitHub 账号邮箱。

### 每条应用的字段

| 字段 | 说明 |
| --- | --- |
| `id` | 内部标识 |
| `order` | 显示顺序 |
| `isExample` | 为 true 时卡片显示「示例」角标 |
| `appleId` / `bundleId` | App Store Connect 的应用编号 / Bundle ID，同步时用来匹配已有条目 |
| `siteUrl` | 「查看详情」进入的站内详情页 |
| `appStoreUrl` | 没有站内页时，「查看详情」才打开的 App Store 页面 |
| `iconUrl` | App Store 图标的远程链接（mzstatic），不把图片放进仓库 |
| `platforms` | 支持的设备，如 iPhone · iPad |
| `ascLocales` | 该应用在 App Store Connect 上支持的本地化语言（预留给多语言） |
| `accent` | 图标占位底色的渐变 |
| `locales.zh-Hans` / `locales.en` | 该语言下的 `name` 和 `tagline`（副标题） |

当前 3 个应用（示例·备忘、示例·计时、示例·相册）都是**示例**，`appStoreUrl` 用的是 `https://example.com/...` 占位链接，`iconUrl` 为空。
图标为空或加载失败时，卡片显示带首字的彩色占位块。

## 图标：使用 App Store 远程链接

图标只保存 App Store 的图片链接（`https://is...mzstatic.com/...`），由苹果服务器提供，不占仓库空间。
首页只显示图标，不做截图展示。

## 用 App Store Connect 同步应用列表

命令：

```bash
python3 scripts/sync_apps.py            # 同步并写回 data/site.json，然后重新生成 data/site.js
python3 scripts/sync_apps.py --dry-run  # 只显示结果，不写文件
```

同步做的事：

1. 读取本地凭据，生成 ES256 的 JWT。
2. 调用 App Store Connect API `GET /v1/apps`，列出该开发者账号下的应用（包括未上架的）。
3. 对每个应用调用公开的 iTunes Lookup API，取得 mzstatic 图标链接和 App Store 页面链接。
   未上架、Lookup 查不到的应用，图标留空（显示占位块），页面链接按应用编号拼出。
4. 合并写回 `data/site.json` 的 `apps`：
   - 已有应用（按 `appleId` 或 `bundleId` 匹配）保留人工填写的副标题、支持设备、站内详情页和配色；
   - 新应用加入；
   - ASC 中已不存在的应用移除；
   - 拿到真实列表后，示例应用移除。
   - 如果账号下一个应用都没有，不清空清单。

没有凭据时，脚本不联网、不改数据，会提示「缺少凭据」并保留现有示例数据。

## 切换开发者账号

同一套框架可以给任意一个开发者账号使用。每个开发者只有一个邮箱：开发者邮箱、App Store Connect 账号邮箱、页面联系人邮箱、GitHub 账号邮箱都是它。

App Store Connect 的 Issuer ID、Key ID 和 `.p8` 以**发布电脑**上 [App Store 上架](sand-workflow:appstore-publish) 已配置的本机密钥为准（该技能记载的位置是该 macOS 用户的 `~/.asc-api`）。开发电脑没有这份配置是正常的，不要在开发电脑上另找一份零散 `.p8` 来同步，也不要把发布电脑的密钥拷到开发电脑。

`config/asc.credentials.json` 只作为本机没有上述配置时的备用入口，不是另一套要长期维护的密钥。

换账号时：

1. 在发布电脑上使用该开发者账号对应的 App Store Connect API 密钥。
2. `accountEmail`：这一个共用邮箱。确认前留空。同步成功并写入清单时，非空才会复制到 `data/site.json` 的 `studio.contactEmail`。
3. 运行 `python3 scripts/sync_apps.py`。没有凭据时保留现有清单。

也可以不用文件，改用环境变量 `ASC_ISSUER_ID`、`ASC_KEY_ID`、`ASC_PRIVATE_KEY_PATH`，邮箱用 `ASC_ACCOUNT_EMAIL`。

**密钥绝不能发布到 GitHub Pages，也不能提交到 git。**
`.gitignore` 已忽略 `config/asc.credentials.json` 和所有 `*.p8`。
同步只在本地运行，写进 `data/site.json` 的是应用名、编号、图标链接、商店链接，以及确认后的这一个共用邮箱，不含任何密钥。
发布站点时需要 `index.html`、`css/`、`js/`、`data/`、`assets/`，以及各应用子目录里的详情页和法律页。

## 多语言

首页支持简体中文和英文切换，默认 `zh-Hans`。顶栏右侧下拉框切换「中文」和「English」。文案按语言代码存放；缺少某种语言时回退到 `defaultLocale`。应用没有对应语言时，显示它实际已有的那条，不编造翻译。

## 文件

```
index.html                         首页
css/style.css                      样式（配色为本框架自定）
js/app.js                          读取数据并渲染卡片
data/site.json                     唯一清单：工作室信息 + 应用列表
data/site.js                       由 site.json 生成，供页面加载
scripts/build_data.py              site.json → site.js
scripts/sync_apps.py               App Store Connect + iTunes Lookup 同步
config/asc.credentials.example.json 凭据模板（不含密钥）
.gitignore                         忽略本地凭据和 .p8 私钥
```
