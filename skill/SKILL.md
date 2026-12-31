---
name: wxmp-publisher-skill
description: 通过 404w MCP 服务管理微信公众号草稿、封面和正文图、发表、永久素材与留言。
---

# 微信公众号发布助手

本 Skill 教 Agent 正确组合 `wxmp-publisher-404w` MCP 服务的 28 个工具。所有公众号操作都通过 MCP 完成；本插件不自带微信登录，也不会绕过微信接口限制。草稿写入不等于发表，发表、删除、回复/删除留言和修改已发表内容都必须得到用户明确确认后才执行。

## 授权与工具加载

- 用户在 **DSH 设置 → 微信公众号发布** 保存 404w API Key（凭据引用 `WXMP_PUBLISHER_API_KEY`）。不要把 Key 写进文章、项目文件、配置或聊天回复，也不要要求用户在对话里粘贴 Key。若用户还没配置，请其到上述设置页填写。
- 工具按需加载，初始只暴露加载器 `mcp__wxmp-publisher-404w__load_tools`。只加载当前任务需要的原始工具名，例如 `tools: ["validate_account", "upload_cover", "publish_draft"]`。加载后可用的完整名字为 `mcp__wxmp-publisher-404w__<原始工具名>`，例如 `mcp__wxmp-publisher-404w__validate_account`。加载返回的真实工具 schema 是参数权威；如果需要新工具，再调用加载器补充。
- 如果当前工具目录里没有 `load_tools`，先提醒用户到设置页保存或更新 API Key，再请用户发起新的对话轮次；不要猜测凭据，不要改用其他发布服务或调用 WorkBuddy 的插件。
- 每次新会话开始操作前，先加载并调用 `validate_account`。它是无参数的，返回 `valid`、`credential`、`whitelist`、`wechatErrcode`、`message`/`hint`。
- 区分两类失败：MCP 请求返回 `401` 或 `-32001` 且 `error.data.code` 为 `AUTH_MISSING_TOKEN` / `AUTH_TOKEN_EXPIRED` / `AUTH_INVALID_CREDENTIAL` / `AUTH_ACCOUNT_NOT_FOUND`，属于 404w API Key 鉴权问题，请用户核对或重置 Key 后在设置页重新保存；`validate_account` 正常返回但 `valid:false`，属于微信侧问题，`whitelist:"not_whitelisted"`/`40164` 时请用户把 404w 出口 IP 加入公众号 API IP 白名单，`credential:"invalid"`/`40001`/`40125`/`40013` 时请用户核对公众号授权配置。前者不要伪装成成功，也不要反复用坏 Key 重试。

## 推荐发布流程

1. `validate_account` 确认授权和微信侧状态。
2. 需要封面时，调用 `upload_cover`，取返回的 **`mediaId`**（驼峰，不是 `media_id`），作为后续的 `coverMediaId`。没有有效封面不要发布图文草稿。
3. 正文需要图片时，对每张图调用 `upload_content_image`，把返回的 `url` 写入正文 HTML 的 `<img>`。外部图片链接会被微信过滤，不要直接塞入未上传的链接。
4. `publish_draft` 写入草稿箱，拿回草稿 `media_id`。这一步不推送读者。
5. 用户要改稿时，先 `get_draft` 取回全文并保留备份，再做最小必要修改后调用 `update_draft`。
6. 用户明确要求发表后，单独调用 `submit_publish`，拿回 `publish_id`，再调用 `get_publish_status` 轮询。提交成功不等于发表成功，只有 `publish_status: 0` 才是成功，其他值按下方状态表说明。发表前向用户确认目标草稿；不要擅自调用。

## 账户与图片

### validate_account
无参数。`valid:true` 且 `credential:"ok"`、`whitelist:"ok"` 才可继续微信操作。

### upload_cover / upload_content_image
封面和正文图都使用同样的输入：`dataBase64`（必填，纯 base64，不带 `data:` 前缀）、`filename`（可选）、`contentType`（可选，`image/png` 或 `image/jpeg`）。

- `upload_cover` 返回 `{ mediaId, url }`，只把 `mediaId` 作为草稿的 `coverMediaId`。封面必须是永久素材，且 `mediaId` 来自当前账号。
- `upload_content_image` 返回 `{ url }`，把 `url` 写进文章 `content` 的图片地址。上传失败（包括 `-32001`）时没有 URL，不要继续拼凑正文。

## 草稿箱

### publish_draft
必填：`title`、`content`（正文 HTML；纯文本会按段落处理，关键样式请显式写内联样式）、`coverMediaId`。可选：`author`、`digest`、`contentSourceUrl`（阅读原文）、`needOpenComment`（布尔）、`onlyFansCanComment`（布尔）。返回草稿 `media_id`。

### list_drafts
可选 `offset`（起始偏移，默认 0）、`count`（1–20，默认 10）。仅用于列出草稿。

### get_draft
必填 `media_id`。用于取回草稿全文；改稿前必须先调用并保存完整返回，不能仅凭记忆中或历史版本的字段修改。

### update_draft
必填 `media_id`（草稿 id）和 `index`（文章位置，第一篇从 0 开始）。`articles` 是**单篇文章对象**，不是数组；字段与 `publish_draft` 对应（`title`、`content`、`coverMediaId`、`author`、`digest`、`contentSourceUrl`、`needOpenComment`、`onlyFansCanComment`），并可带 `articleType`（`news` 默认或 `newspic`）、`imageInfo`（图片消息，最多 20 张）、`coverInfo`（封面裁剪）、`productInfo`（文末商品，字段以加载后的 schema 为准）。

**高风险**：未传字段可能被微信按空值覆盖，封面无效等中途失败还可能清空该草稿。先 `get_draft` 备份，保留全部有效字段和封面 id，只改目标字段并尽快验证返回；修改既有草稿前向用户说明会原地修改。不要凭空生成 `media_id`。

### delete_draft
必填 `media_id`。不可撤销，确认目标与用户意图后才执行。

### count_drafts
无参数，返回草稿总数。

## 发表与已发表文章

### submit_publish
必填 `media_id`。提交草稿进入发表流程，返回 `publish_id`；仍要轮询状态。仅企业主体已认证公众号可用。

### get_publish_status
必填 `publish_id`。`publish_status`：`0` 成功、`1` 发布中、`2` 原创失败、`3` 常规失败、`4` 审核不通过、`5` 用户删除、`6` 系统封禁。非 0/1 时把失败状态和工具返回如实告诉用户，不要冒充成功；避免无休止高频轮询。

### list_published
必填 `offset`、`count`；可选 `no_content: 1` 不返回正文。只查已发表文章，不含草稿。

### get_published_article
必填 `article_id`。

### delete_published
必填 `article_id`；可选 `index`（同一消息中的第几篇，从 **1** 开始，默认第一篇）。不可撤销，仅企业主体已认证公众号可用；先向用户确认文章。

## 永久素材

永久素材与草稿箱不互通，旧式图文永久素材不能当作草稿 id。

### add_news_material
必填 `articles`（文章数组，字段按加载后的 schema）。新增永久图文素材。

### update_news_material
必填 `media_id`、`index`、`articles`（文章数组）。修改永久图文素材；id 必须来自素材接口。

### get_material
必填 `media_id`。图片等类型可能返回二进制流，不要擅自假定能按 JSON 展开或打印；如结果不可读，说明类型与 id 即可。

### list_materials
必填 `type`（`image` / `voice` / `video` / `news`）、`offset`、`count`。返回 `{ total_count, item_count, item: [...] }`；`total_count` 是总数，`item_count` 是本次返回条数。媒体项有 `media_id`、`filename`、`update_time`、`url` 等；图文项有 `content.news_item[]`。

### delete_material
必填 `media_id`。不可撤销；确认后执行，不影响其他素材的 id。

### material_count
无参数。读取 `image_count`、`voice_count`、`video_count`、`news_count`（不是短名）。

## 留言管理

全部仅企业主体已认证公众号可用。参数里的 id 必须来自 `list_comments` 或文章工具的真实返回，不要编造。`index` 在多图文场景选中具体文章，可省略。

### list_comments
必填 `msg_data_id`（文章消息数据 id，不是草稿 `media_id`）、`begin`（起始位置）、`count`（数量，**必须小于 50**）、`type`（`0` 全部 / `1` 普通 / `2` 精选）；可选 `index`。

### reply_comment
必填 `msg_data_id`、`user_comment_id`、`content`（回复文本）；可选 `index`。回复会对外可见，发送前确认内容与目标留言。

### delete_comment_reply
必填 `msg_data_id`、`user_comment_id`；可选 `index`。删除该留言下的回复，确认后执行。

### delete_comment
必填 `msg_data_id`、`user_comment_id`；可选 `index`。删除整个留言，不可撤销。

### mark_comment_elect / unmark_comment_elect
各需 `msg_data_id`、`user_comment_id`；可选 `index`。标记或取消精选，改变对外展示，先确认。

### open_comments / close_comments
必填 `msg_data_id`；可选 `index`。打开或关闭已群发文章的评论，影响读者交互，先确认。

## 限制与自检

- 标题、作者等字段按 UTF-8 字节受限（标题约 21 个汉字）；超长常见错误为 `45003` / `45110`，先缩短再重试。
- `40164`：公众号 API IP 白名单未包含 404w 出口 IP；`40007`：`media_id` 无效或已失效；`48001` / `88000`：公众号权限不足（常见于个人主体或未认证）。
- 发表、删除已发表文章、留言管理仅企业主体已认证公众号可用。微信 API 不支持声明原创；如需原创标记，请用户在公众号后台草稿箱手动处理。
- 不要把 `coverMediaId`、草稿 `media_id`、永久素材 `media_id` 或留言 `msg_data_id` 混用。所有 id 都来自本次账号接口返回。
- 工具失败时保留原始错误码与关键信息，不要只回复“完成了”。成功的标志：上传有 id/url，草稿有 `media_id`，发表要 `publish_status: 0`。
- 操作完成后的回复应简洁列出标题、草稿 `media_id`、发表 `publish_id`（如有）、当前状态以及用户下一步需要做的事。不要回显 API Key 或完整凭据。
