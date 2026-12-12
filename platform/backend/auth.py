"""可选 API 鉴权：设置环境变量 AUTOTEST_API_TOKEN 后启用。

未设置（本地默认）时完全不鉴权，保持原有内网直连体验；设置后：
- REST：/api/* 需携带 Authorization: Bearer <token> 或 X-Auth-Token；
- WebSocket：浏览器无法自定义头，改用 ?token=<token> 查询参数。
"""

from __future__ import annotations

import os

from fastapi import WebSocket


def api_token() -> str:
    """返回当前配置的 API Token；空串表示不启用鉴权。"""
    return os.environ.get("AUTOTEST_API_TOKEN", "").strip()


def _bearer(headers) -> str:
    """从 Authorization: Bearer 头提取 token。"""
    auth = headers.get("authorization", "")
    if auth.lower().startswith("bearer "):
        return auth[7:].strip()
    return ""


def http_authorized(request) -> bool:
    """REST 请求是否通过鉴权。"""
    expected = api_token()
    if not expected:
        return True
    supplied = _bearer(request.headers) or request.headers.get("x-auth-token", "").strip()
    return supplied == expected


def ws_authorized(ws: WebSocket) -> bool:
    """WebSocket 连接是否通过鉴权（查询参数优先，其次 Authorization 头）。"""
    expected = api_token()
    if not expected:
        return True
    supplied = ws.query_params.get("token", "").strip() or _bearer(ws.headers)
    return supplied == expected
