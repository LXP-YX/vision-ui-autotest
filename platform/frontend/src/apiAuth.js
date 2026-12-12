// 可选 API Token 鉴权的前端辅助。
// 后端设置 AUTOTEST_API_TOKEN 后，需在浏览器 localStorage 写入 vua_api_token；
// 未设置（本地默认）时所有请求与直连 WebSocket 保持原样。

const TOKEN_KEY = 'vua_api_token'

export function authToken() {
  return (localStorage.getItem(TOKEN_KEY) || '').trim()
}

/**
 * 构造同源 WebSocket 地址，自动附带 ?token=（浏览器无法自定义 WS 请求头）。
 * @param {string} path 形如 /ws/runs/1
 * @param {Object} params 额外查询参数
 */
export function wsUrl(path, params = {}) {
  const proto = location.protocol === 'https:' ? 'wss' : 'ws'
  const query = new URLSearchParams()
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== null && v !== '') query.set(k, v)
  }
  const token = authToken()
  if (token) query.set('token', token)
  const qs = query.toString()
  return `${proto}://${location.host}${path}${qs ? `?${qs}` : ''}`
}
