// 后端地址集中在这里；需要换服务器时设置 VITE_API_BASE 即可。
export const API_BASE = (import.meta.env.VITE_API_BASE || 'http://120.26.160.127:8080').replace(/\/+$/, '')

// 某些错误响应可能不是 JSON，统一降级成空对象，避免再抛一个解析异常。
export async function readJsonResponse(res) {
  return res.json().catch(() => ({}))
}
