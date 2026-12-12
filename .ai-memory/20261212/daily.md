# 2026-12-12 工作日志

## [10:05] 动作: 完成全量优化 W1–W6 并验证
- 文件：`platform/worker/runner.py`、`platform/worker/api_runner.py`、`platform/worker/explorer.py`、`core/vision.py`、`core/self_healing.py`、`core_app/*`、`platform/backend/main.py`、`auth.py`、`execution_manager.py`、`run_manager.py`、`api_run_manager.py`、`runner_dispatch.py`、`app/screen_ws.py`、前端 6 个视图 + `apiAuth.js`、`schema.sql`、`CLAUDE.md`、`config.example.yaml`
- 决策：不新增 `locator`/`app_locator` 唯一索引（MySQL UNIQUE 对 NULL 互不相等，无法约束全局行；去重属破坏性迁移），改由确定性排序 + 精确行写入保证一致；自动 DROP 迁移按用户确认保留。
- 验证：`ALL_COMPILE_OK`、`AUTH_OK`、`CLASSIFY_OK`、`PATCH_MARKER_OK`、`API_SAFETY_OK`、`STRICT_BOOL_OK`、`BACKEND_IMPORT_OK`、`RISKY_GUARD_OK`、`YAML_OK`、`SCHEMA_CLEAN`、`NO_SLEEP_INSERT`；`npm run build` 成功（1672 modules，2.93s）。
- 未验证：真实 MySQL / 真实站点与设备的端到端冒烟（本次 MySQL 不可用，后端回退 SQLite）。

## [10:40] 动作: 同步 README.md / CLAUDE.md
- 文件：`README.md`、`CLAUDE.md`
- 内容：README 补充执行策略/按需登录/批量取消/可选鉴权/多页面探索/APP 运行时目标，更新安全须知与 CI 示例、配置样例（`script_timeout_s`、`appium.server_url`），移除文档中的空主密钥占位；CLAUDE 补充无唯一索引的确定性回写说明、鉴权实现位置与废弃结构迁移说明。
- 验证：`git diff -- README.md CLAUDE.md` 逐段复核，无代码改动。
