# 安全与隐私

## 凭据与数据流向

- 插件不打包或内置任何 API Key。首次使用前，请在 **DSH → 设置 → 微信公众号发布** 中保存自己的 404w API Key。Key 存放在 DSH 的用户级凭据库，而不是本插件源码、仓库或 `cordis.patch.yml`。
- 配置中的 `WXMP_PUBLISHER_API_KEY` 是凭据引用名；`${credential:WXMP_PUBLISHER_API_KEY}` 会由 DSH 的原生 MCP 客户端在请求时解析。
- MCP 连接使用 HTTPS，请求目标为 `https://wxapi.404w.com/mcp`。发布草稿、上传封面/正文图和留言操作会向 404w 发送相应的文章内容、图片或操作参数，请只处理你有权交给该服务的数据。
- 插件自身不包含分析、遥测或直接访问浏览器的网络代码。它通过 DSH 的内置设置、Skill 和原生 MCP 客户端工作。

## 报告安全问题

请不要在公开 Issue 中粘贴 API Key、公众号 AppSecret、完整文章隐私数据或其他敏感信息。请在仓库的 **Security → Report a vulnerability** 中私密报告问题（如果该仓库未开启私密报告，请通过维护者的 GitHub 主页联系并先只说明问题类型）。

如果你已公开或误发凭据，请立即在对应服务中重置或撤销旧 Key，不要在仓库或聊天里继续传播。
