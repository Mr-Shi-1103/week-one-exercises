import { useState } from 'react'
import './Login.css'
import { API_BASE, readJsonResponse } from './api.js'
import { Register } from './Register.jsx'

export default function Login({ onLogin }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [registerState, setRegisterState] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()

    if (loading || !username.trim() || !password) return

    setLoading(true)

    try {
      const res = await fetch(`${API_BASE}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: username.trim(), password }),
      })
      const json = await readJsonResponse(res)
      if (!res.ok) {
        throw new Error(json.message || `${res.status}`)
      }
      if (!res.ok || !json.token) return

      onLogin(json.token, json.data)
    } catch (err) {
      alert(`登陆失败：${err.message}`)
    } finally {
      setLoading(false)
    }
  }
  if (registerState) {
    return <Register setRegisterState={() => setRegisterState(false)} />

  }
  return (
    <>
      <div className="login-page">
        <form className="login-card" onSubmit={handleSubmit}>
          <h2>图书管理系统</h2>

          <label>
            用户名
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="请输入用户名"
              autoComplete="username"
            />
          </label>

          <label>
            密码
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="请输入密码"
              autoComplete="current-password"
            />
          </label>

          <button type="submit" disabled={loading}>登录</button>

          <span id='prompt' onClick={() => setRegisterState(true)}>没有账号？点此注册</span>
        </form>
      </div>
    </>
  )
}
