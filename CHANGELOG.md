# 变更记录

本项目遵循语义化版本。

## 0.1.3 - 2026-12-31

### Fixed

- 修复 `skill` 工具加载内置 `wxmp-publisher-skill` 时报 `loaded skill "wxmp-publisher-skill" source must be a string`：注册运行时技能时补上顶层 `source: 'runtime'` 与 `provider: 'dsh-wxmp-publisher'`（原先只写进了 `metadata.source`，DSH 在加载技能时校验的是顶层字段）。

### Changed

- 安装说明改为指向 `0.1.3`。

## 0.1.2 - 2026-12-31

### Fixed

- 为内置 MCP 客户端配置显式注入 DSH 的 `credentials` 服务，修复启用插件后启动报 `MCP credential templates require a credentials provider`、MCP 工具无法激活的问题。

### Changed

- 安装说明改为指向 `0.1.2`。

## 0.1.1 - 2026-12-31

### Changed

- 更新 npm 页面的正式安装说明，移除“尚未发布 npm”的过渡提示。

## 0.1.0 - 2026-12-31

### Added

- 在 DSH 设置中保存、替换和清除 404w API Key。
- 通过原生 MCP 客户端连接 404w，按需加载 28 个微信公众号工具。
- 内置 `wxmp-publisher-skill`，覆盖配图上传、草稿、发表、永久素材和留言流程。
- 提供中文/英文插件列表元数据、原创图标、MIT 许可证和安全说明。

### Notes

- 草稿写入不等于发表；发表、删除和对外留言操作需要用户确认。
- 真实上传和发表需要有效的 404w API Key、公众号授权和白名单。
