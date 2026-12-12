# 交接检查点（2026-12-12）

## 已完成项（带验证证据）
- W1 执行策略：`runner.py` 失败分类（`locator_failed`/`timeout`/`env_failed` 才回退 NL）、脚本子进程总超时与整组杀死、`# VUA_SCRIPT_VERSION: 2` 版本标记、按需登录。
  证据：`CLASSIFY_OK`（各失败签名分类实测）、`PATCH_MARKER_OK`、`ALL_COMPILE_OK`。
- W2 APP 运行时目标：`CaseRunIn` 接收 `platform/device_serial/app_package/app_activity`，`runner_dispatch` 组装 `env_override`，Appium 驱动调用串行化（RLock）；前端 App 工作台按请求下发目标。
  证据：`BACKEND_IMPORT_OK`、前端构建通过。
- W3 批量取消 + 会话 TTL：`execution_manager` 整次/用例间取消、超时计入汇总；三个 manager 会话注册表 30 分钟延时清理；执行记录页「停止」入口。
  证据：`ALL_COMPILE_OK`、前端构建通过。
- W4 接口引擎：变量缺失抛 `MissingVarError`、场景级单 `requests.Session`（最终 close）、仅断言失败重试、HTTP ≥400 硬失败、headers/token/密码脱敏。
  证据：`API_SAFETY_OK`。
- W5 VLM/自愈/探索：严格布尔解析（fail-closed）、像素坐标按实际发送尺寸归一；自愈只写精确匹配环境/平台行、按 id 排序确定性命中；探索器支持多页面与只读步骤风险豁免。
  证据：`STRICT_BOOL_OK`（WEB+APP）、`RISKY_GUARD_OK`。
- W6 生成脚本/文档/鉴权：去除生成脚本中的 `time.sleep(1)`、schema.sql 与 ORM 对齐、`AUTOTEST_API_TOKEN` 可选鉴权（REST Bearer/X-Auth-Token、WS `?token=`）、CORS 可用 `AUTOTEST_CORS_ORIGINS` 收紧、前端统一 `wsUrl` + axios 鉴权头、CLAUDE.md 与 config.example.yaml 同步。
  证据：`AUTH_OK`、`YAML_OK`、`SCHEMA_CLEAN`、`NO_SLEEP_INSERT`、`npm run build` 成功（1672 modules，2.93s）。

## 相关文件
- 计划：`Plan/1. 全量优化_plan.md`
- 执行内核：`platform/worker/runner.py`、`core/login_page.py`、`core/vision.py`、`core/self_healing.py`、`core/config.py`、`core_app/app_runner.py`、`core_app/vision.py`、`core_app/self_healing.py`
- 接口引擎：`platform/worker/api_runner.py`
- 平台后端：`platform/backend/main.py`、`auth.py`、`run_manager.py`、`api_run_manager.py`、`execution_manager.py`、`runner_dispatch.py`、`app/screen_ws.py`、`schema.sql`
- 前端：`src/apiAuth.js`、`src/main.js`、`views/AppWorkbench.vue`、`CasesView.vue`、`ApiTestingView.vue`、`RecordView.vue`、`ExecutionsView.vue`
- 文档：`CLAUDE.md`、`config.example.yaml`

## 未完成项（下一步）
- 无代码遗留。可选：在真实 MySQL + 真实站点/设备上做一次端到端冒烟（本次仅静态编译、单元级函数验证与前端构建，MySQL 不可用，后端以 SQLite 回退导入）。

## 阻塞项
- 无。注：启动迁移自动 DROP `app_env`/`test_case.app_env_id`/`app_locator.env_id`/`test_env.username|password` 与「字段只增不改」全局规则冲突，系用户明确选择「保持自动 DROP」。

## 目标对齐
- 对齐用户「按照建议全部优化」+「全部含新增能力」范围：P0–P3 建议与批量取消、多页面探索、鉴权/CORS 均已落地，未提交 git（按约定由用户手动提交）。
