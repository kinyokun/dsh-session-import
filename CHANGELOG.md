# Changelog

## Unreleased — 2026-12-19

- 验证 DSH `0.3.0-rc.4`：开发依赖与 CI 测试 cohort 升到 `0.3.0-rc.4`；`npm run check`、`npm test` 34/34 与 `npm run test:web` 均通过。插件代码无需改动，peer / engines 范围已覆盖该版本。
- 验证 DSH `0.3.0-rc.3`：开发依赖与 CI 测试 cohort 升到 `0.3.0-rc.3`；`npm run check`、`npm test` 34/34 与 `npm run test:web` 均通过。插件代码无需改动，peer / engines 范围已覆盖该版本。

## 3.1.0 — 2026-12-15

- 适配 DSH `0.3.0-rc.2`：具体 `Session` 实现迁入 `@deepseek-ai/dsh-session-store` 后，导入/写后校验改用 `validateSessionLog` 与官方目录消息投影；保留 0.2.x 的 `Session.fromRestore` 分支。新增可选 peer `@deepseek-ai/dsh-session-store`，并扩展 peer 与 `engines.dsh` 到 0.3.x。
- 0.2 宿主检测到 `Session.fromRestore` 时不再导入 0.3 的 `dsh-session-store`，避免本地开发链接混入 0.3 依赖图后启动时报缺导出。
- 开发依赖、测试 cohort 与 CI matrix 升到 `0.3.0-rc.2`（Node 24）；兼容门禁覆盖 0.2.2-rc.x、0.2.3-alpha.x、0.3.0-rc.2/0.3.0，并继续拒绝 0.1.x、0.2.1、0.3.0-rc.1 及更早预发布与 0.4.x。
- 修复导入 DSH 0.3 官方 `/export` ZIP 被拒绝（`ZIP 本地头与目录不一致`）：官方导出只在本地头设置 UTF-8 标志位（bit 11），目录头为 0。现在不要求两处通用 flags 完全相等，但仍拒绝任一处声明加密、方法/名称/长度不一致的条目。
- 验证：`npm run check` 通过，`npm test` 34/34 通过；隔离 profile 的真实浏览器 E2E 通过（官方 `plugin add`/安装登记、旧格式导入与续聊、原生 `/export` → 再导入含子会话/PNG/文件、撤销、官方 `plugin remove`）。

## 3.0.1 — 2026-12-02

- 声明 `engines.dsh: ">=0.2.2-rc.1 <0.3.0-0"` 并将 `peerDependencies` 扩展为 `"~0.2.2-rc.1 || ^0.2.3-alpha.1"`：实测在 `@deepseek-ai/dsh@0.2.3-alpha.3` 上 31/31 单元测试全部通过，解除外部收录（如 dsh.so）及 0.2.3-alpha 宿主的官方兼容门禁拦截，同时继续拒绝 0.1.x、0.2.1 与 0.3.x。
- `test/cohort.js` 与 `test/install-cohort.js` 自动同步安装目标 DSH 声明的 `@deepseek-ai/cordis` 版本范围，避免 0.2.3+ 升级时 cohort 安装触发 cordis peer 冲突；补充 2 项兼容门禁与 cohort 单测。

## 3.0.0 — 2026-12-02

- **Breaking（包名变更）**：npm 包名由 `dsh-session-import` 改为 `@kinyokun/dsh-session-import`（同步更新 `cordis.patch.yml`、`client.js` 模块注册 ID 与 `test/web.e2e.js`），避免与 npm 上不带 scope 的无关旧包 `dsh-session-import@0.1.1` 冲突。此前通过 GitHub 安装过 2.x 的用户升级前需先执行 `dsh plugin --profile <web|desktop> remove dsh-session-import`。
- 补充 npm 公开包发布元信息（`publishConfig.access: public`、`repository`、`homepage`、`bugs`、`dsh-plugin` keyword），修复 CI `npm pack` 对 scoped tarball 文件名的拼装逻辑。
- 适配并验证 DSH `0.2.2-rc.5`：本机安装该版本后 `npm run check` 与 `npm test` 31/31 通过，插件代码无需改动。
- 修复 CI cohort 在 Linux 上的安装失败：官方包 `@deepseek-ai/dsh-experimental-cua-macos` 自 0.2.2-rc.5 起只发布 darwin（它只是 `dsh-cua-bundle` 的 optionalDependency），cohort 为钉住 peer 图而显式安装每个官方包时被 npm 以 `EBADPLATFORM` 拒绝。现在按 manifest 的 `os`/`cpu` 过滤，并新增 4 项选择逻辑单测。
- CI cohort 与开发依赖升到 `0.2.2-rc.5`、Node 24（该版本 engines 要求 Node >= 24.9）；peer 范围保持 `~0.2.2-rc.1`，rc.1–rc.5 的宿主都能满足。
- 安装文档补充桌面端 `--profile desktop` 命令、npm 同名旧包 `dsh-session-import@0.1.1` 的启动故障根因与 profile 恢复步骤（issue #7、#10）。

## 2.2.0 — 2026-11-10

- 支持跨系统导入（Windows ↔ macOS/Linux）：官方格式迁移只接受本机绝对路径，过去 Windows 日志在 Linux 上会整体报错 `format v2 header cwd must be absolute`。现在解析时把无法在本机解析的 header cwd 换成宿主根占位再迁移，原始路径通过 `sourceCwd` / `preview.provenance.cwd`（`cwdOnHost: false`）保留展示。
- 导入接口在日志来自其他系统时拒绝 `original`（省略 `workspace` 同样拒绝），返回 400 `workspace` 提示选择本机目标工作区，避免落到占位根目录；导入面板不再提供「保持日志原始目录」，改为提示并强制选择本机工作区。
- 新增 5 项测试（v0–v3 的跨系统 cwd 修复、选工作区后可导入、拒绝 `original`）。

## 2.1.0 — 2026-11-09

- 适配 DSH 0.2.2-rc.1（会话格式 v4）：
  - 持久化包从默认导出类改为 cordis 插件（`{ name, apply, Config }`），测试按插件装载；
  - 解析时为每个会话用 `createSessionFormatCatalogWithChildren` 提供子会话事实（叶子显式传 `[]`）；
  - 子会话描述符取自子日志里的 `subagent/descriptor` 事件，老格式缺省时退化为中立的 one-shot 描述；
  - 存储适配器不再依赖插件名与 `session.v3.jsonl` 文件名，改为按能力探测并接受当前格式文件名。
- 依赖与 CI cohort 升到 `0.2.2-rc.1`；`install-cohort` 接受任意已发布版本号。

## 2.0.0 — 2026-09-11

- 合并 PR #1 的 GitHub bundle 安装与浏览器模块名称修复，补充旧手动安装迁移、禁用与官方卸载说明。
- 通过官方 session-format-catalog 迁移 v0/v1/v2 日志并验证 v3，移除自维护的旧事件白名单与状态过滤逻辑。
- 使用 SessionHandle 完成写入、flush、重新读取与关闭，适配当前会话与工作区接口。
- 恢复子会话树、图片和文件附件；为所有会话分配新 ID，完整保留历史事件。
- 导入 API 迁至 `/api/session-import/*`，通过官方 connection.fetch 接入登录认证与 Host / Origin 访问控制，关闭旧的未认证路由。
- 限定 ZIP 路径、数量和解压大小，检查 CRC、附件指纹、重复 ID 和父子关系。
- 持久记录本插件的导入；撤销与正常失败路径保留隔离副本，拒绝清理无记录或发生变化的会话。
- 修复不存在的 workspaces.refresh 调用，明确区分已导入、已恢复和已打开，保留打开失败提示。


本文件遵循 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/) 格式,版本号遵循语义化版本。

## [1.0.2] - 2026-08-14

### Added

- 导入后**装载校验**:导入落盘后用持久化层的真实读取路径完整回放校验一遍(runtime 级校验,含恢复修复),保证导入的会话一定可打开;失败自动回滚(移除产物 + 解除工作区记账)并返回 `422 structure`
- 工作区挂载失败时自动回滚,不再留下孤立会话产物

### Changed

- 文件解析错误统一为 `400 bad-file`(之前是笼统的 500)
- `sync` 参数校验:未知同步组返回 `400 bad-request`
- 自定义标题按 UTF-8 字节截断(100 字节),避免触发标题服务的字节上限
- 上传文件超过 256 MB 时,浏览器端在选择后立即提示(不再发起上传)
- 断开的连接上不再尝试写响应(忽略 `writeHead` 失败)

### Security

- ZIP 解析加固:拒绝加密条目;单条目解压大小上限 1 GiB(防 zip 炸弹);校验解压后大小与目录声明一致
- 会话头校验要求 `version === 0`(拒绝未来版本格式,给出明确错误)

## [1.0.1] - 2026-08-14

### Fixed

- 修复客户端同步项默认值 bug:宿主 `analyze` 返回的预设字段名为 `agentPreset`,而客户端按 `preset` 读取,导致「Agent 预设(模式)」勾选框**永远默认不勾选**,导入后会话丢失 `agent-preset/selected` 事件、模式显示回落为头部预设(如 标准模式)。现在 `syncValueOf` 会把 `preset` 键映射到 `agentPreset` 字段,默认正确勾选。

## [1.0.0] - 2026-08-14

首个公开版本。

### Added

- 宿主端 `/session-import/*` 接口:`status` / `analyze` / `import`(含 `dryRun` 预演)/ `delete`
- 解析 `/export` 导出的 zip(内建最小 zip 读取器,支持 stored/deflate)与裸 `.jsonl`(含 chunk 压缩存储行展开)
- 导入时重新分配会话 ID、时间戳置顶(`restamp`)、自定义标题、目标工作区选择/挂载
- 状态同步:模型与思考深度、Agent 预设、权限预设、沙箱模式、审批策略、计划模式;过滤重排后重写事件顶层与 `data` 内的全部 seq 引用
- 结构真实性验证(seq 连续性、顶层引用合法性、未知类型白名单、配对检查、时间戳回退检测)与 SHA-256 指纹、预期指纹强校验(`expectedHash`)
- 投影缓存预热(侧栏免打开显示标题等元数据)
- `open=1`:导入后恢复为活跃会话,向已连接页面实时推送 `host/session-added`(侧栏免刷新可见);删除时优雅卸载并实时推送移除
- 浏览器端 UI:hero 界面「模式选择」右侧的「导入对话」按钮 + 导入对话框(拖拽/选择、验证预览、同步勾选、工作区/标题/置顶选项)
- 冒烟测试脚本与测试样本(`test/`)
