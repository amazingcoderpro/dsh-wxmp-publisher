# 微信公众号发布插件（DSH）

[![MIT License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

为 DeepSeek Harness（DSH）提供与 WorkBuddy 的 `wxmp-publisher` 同类的能力：在设置页安全保存 404w API Key，按需加载微信公众号 MCP 工具，并附带一个中文发布 Skill。插件独立实现，不依赖 WorkBuddy，也不要求预先启用 DSH 的 MCP 管理插件。

## 能力

- **凭据管理**：设置 → 微信公众号发布。API Key 只保存到 DSH 的凭据库；插件清单和 Cordis 配置里只有引用 `WXMP_PUBLISHER_API_KEY`，不保存密钥明文。
- **原生 MCP 接入**：内置 `@deepseek-ai/dsh-mcp-client`，连接 `https://wxapi.404w.com/mcp`（streamable HTTP），在调用时通过 DSH 的 `credentials` 服务解析凭据并放入 `Authorization` 头。
- **按需工具**：只先暴露 `load_tools` 加载器，Agent 按任务加载需要的工具，避免一次把所有工具和 schema 塞进上下文。工具全名为 `mcp__wxmp-publisher-404w__<原始工具名>`。
- **内置 Skill**：`wxmp-publisher-skill` 说明授权、封面/正文图上传、草稿、发表、永久素材与留言的正确顺序和风险；模型自动路由或用户显式调用均可。
- **独立设置界面**：中文/英文界面，显示配置状态（包括脱敏掩码）、保存/替换 Key、清除 Key；不显示已保存的明文。

## 环境与安装

- 已在 DSH `0.4.0-rc.1` 验证安装与启动：全新 profile 安装 0.1.4 后，内置 Skill 和 MCP 客户端条目正常激活；首次启动引导、设置页渲染与凭据保存已在浏览器中实测。
- 插件 `package.json` 声明 `dsh` 范围为 `>=0.4.0-0 <1.0.0`。升级 DSH 大版本后请重新验证。
- 运行需要访问 `https://wxapi.404w.com/mcp`；不需要额外 npm 依赖或构建步骤。
- 插件要求当前 DSH profile 启用了 `credentials` 服务（DSH 默认的本地凭据库即提供该服务）；未提供该服务时宿主会报告插件条目未激活。
- 发布包需要 Node.js 22+ 和 npm 11+ 进行测试和打包；安装使用插件的 DSH 版本时不需要额外构建。

### 从 npm 安装

```bash
dsh plugin --profile <你的 profile> add dsh-wxmp-publisher@0.1.4
```

包已发布到 [npmjs.com](https://www.npmjs.com/package/dsh-wxmp-publisher)。你也可以在 DSH 桌面端或 `dsh web` 的 **插件 → 添加插件** 中安装。新发布的 npm 版本可能暂时未被 pnpm 自动选中，因此写明版本更稳妥。安装后重新加载或重启 DSH，再查看设置页。

### 从 GitHub 安装（源码）

```bash
dsh plugin --profile <你的 profile> add github:amazingcoderpro/dsh-wxmp-publisher
```

也可以使用 `https://github.com/amazingcoderpro/dsh-wxmp-publisher.git`。当前仓库没有构建步骤或运行时依赖；如果你使用本地开发目录，把插件目录作为参数传给 `add` 也可安装。

### 从 GitHub Release 安装包安装

如果暂时不想使用 npm，可直接安装已打包的 `0.1.4` 文件：

```bash
dsh plugin --profile <你的 profile> add https://github.com/amazingcoderpro/dsh-wxmp-publisher/releases/download/v0.1.4/dsh-wxmp-publisher-0.1.4.tgz
```

这是与 npm 包内容一致的预构建包，不需要克隆仓库或执行构建脚本。

卸载：

```bash
dsh plugin --profile <你的 profile> remove dsh-wxmp-publisher
```

## 首次使用

- **第一次启动 DSH** 时，插件会自动弹出「连接微信公众号发布服务」引导。已配置 API Key 的用户不会看到；点「稍后再说」可跳过。
1. 在[微信开发者平台](https://developers.weixin.qq.com/) → 公众号 → 基础信息 → 开发密钥，复制 **AppID**，启用或重置拿到只显示一次的 **AppSecret**；并在同页 **API IP 白名单** 加入 **404w 的出口 IP**（必做，否则调用会报 `40164`）。
2. 打开 [404w 控制台](https://wxapi.404w.com)，点右上角「注册账户」，填写公众号 AppID 和 AppSecret（已注册过会返回原账户和同一把 API Key）。**API Key 只显示一次**，请立即复制保存。
3. 在引导弹窗中粘贴 API Key 并保存，或稍后打开 DSH **设置 → 微信公众号发布** 粘贴保存。页面显示“已配置”即可；无需把 Key 贴到聊天中。
4. 在对话中直接提出任务，或显式调用 `wxmp-publisher-skill`，例如：

   > 用 wxmp-publisher-skill 把这篇文章排好版并写入公众号草稿箱，封面用 assets/cover.png。

5. 插件首先让 Agent 调 `validate_account`，然后按需加载 `upload_cover`、`upload_content_image`、`publish_draft` 等工具。**写入草稿不等于发表**；`submit_publish`、删除文章、回复/删除留言等操作应在执行前得到你的明确确认。

## 包含的 28 个 MCP 工具（按需加载）

账号/图片：`validate_account`、`upload_cover`、`upload_content_image`。

草稿：`publish_draft`、`list_drafts`、`get_draft`、`update_draft`、`delete_draft`、`count_drafts`。

发表：`submit_publish`、`get_publish_status`、`list_published`、`get_published_article`、`delete_published`。

永久素材：`add_news_material`、`update_news_material`、`get_material`、`list_materials`、`delete_material`、`material_count`。

留言：`list_comments`、`reply_comment`、`delete_comment_reply`、`delete_comment`、`mark_comment_elect`、`unmark_comment_elect`、`open_comments`、`close_comments`。

## 结构

| 路径 | 作用 |
|---|---|
| [package.json](package.json) | 插件清单：宿主入口、客户端入口、图标及 bundle 声明 |
| [cordis.patch.yml](cordis.patch.yml) | 注册 Skill 宿主行和独立 MCP 客户端行 |
| [index.js](index.js) | 读取内置 Skill 并注册为运行时 Skill |
| [skill/SKILL.md](skill/SKILL.md) | Agent 使用说明（28 个工具、流程、错误与风险） |
| [client/client.js](client/client.js) | 设置区界面；通过 DSH RPC 读写凭据 |
| [test/plugin.test.mjs](test/plugin.test.mjs) | 清单、Skill、MCP 配置、客户端静态与模拟加载测试 |
| [icon.svg](icon.svg) | 插件原创图标 |
| [locale/zh.json](locale/zh.json)、[locale/en.json](locale/en.json) | 插件管理页的中文和英文标题、简介 |
| [LICENSE](LICENSE) | MIT 许可证 |
| [SECURITY.md](SECURITY.md) | 凭据、数据流向与漏洞报告说明 |
| [CHANGELOG.md](CHANGELOG.md) | 版本记录 |

客户端在不引入构建工具的情况下使用 DSH 的模块加载器注册，仅 `require("react")`；设置界面样式仅使用 DSH 主题变量，预期随宿主切换亮色/暗色主题。插件自身不使用 `localStorage`、Cookie、`fetch` 或第三方统计。

## 验证与已知限制

本地测试与打包检查（需要 Node.js 22+ 和 npm）：

```bash
npm test
npm pack --dry-run
```

9 项本地测试已通过。覆盖静态清单及本地化元数据、MCP 配置和凭据模板、Skill 的 28 工具覆盖、宿主 Skill 注册、客户端 bundle 的模拟加载与设置 slot 注册、凭据 API 调用及错误脱敏。

安装后应发现 `wxmp-publisher-404w` MCP 服务；未配置 API Key 时服务处于未连接状态。本仓库的自动化测试不包含真实上传、写草稿或发表；配置真实 Key 后，以 `validate_account` 的实际结果为准。发表、删除已发表文章和留言管理仅企业主体已认证公众号可用；原创声明微信接口不支持。微信侧 `40164` 通常表示出口 IP 未加白名单。

## 排查

- **设置页没有“微信公众号发布”**：确认安装到了当前 profile 并重新加载 DSH；查看插件是否被禁用、是否与其他实现共用同名 section id（本插件使用 `wxmp-publisher`）。
- **没有 `load_tools` 工具**：先确认已在设置页保存 Key 且显示“已配置”，然后新开一轮对话；或让 Agent 请求加载 Skill 后重试。
- **启动时提示 `entry did not activate` / `MCP credential templates require a credentials provider`**：确认使用 0.1.3 或更新版本；若升级后仍出现，检查当前 profile 是否启用了提供 `credentials` 服务的 bundle。
- **`AUTH_INVALID_CREDENTIAL` / `-32001`**：检查 Key 是否完整、是否被重置；重新保存后再让 Agent 调 `validate_account`。不要把 Key 发给任何人或粘贴到聊天。
- **`validate_account` 返回 `valid:false`**：按返回的 `hint` 处理；`40164` 加 404w 出口 IP 白名单，凭证错误则检查公众号授权。
- **发表失败或无权限**：查看 `get_publish_status` 状态和错误码（`48001` / `88000` 常见于非企业认证主体）。

本插件不执行规避平台限制、绕过登录或盗用凭据的操作。

## 声明

这是社区维护的第三方 DSH 插件，不是 DeepSeek、404w、微信或腾讯的官方产品。插件代码采用 [MIT License](LICENSE)；第三方服务、商标和 API 的使用受各自条款约束。市场收录不代表官方审查或背书。
