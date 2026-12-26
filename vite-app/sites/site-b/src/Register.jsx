import './Register.css'
import { useState } from 'react'
import { API_BASE } from './api.js'

export function Register({ setRegisterState }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [passwordSec, setPasswordSec] = useState('')
  const [loading, setLoading] = useState(false)

  async function register(e) {
    e.preventDefault()
    if (password !== passwordSec) return alert('两次输入的密码不一致，请重新输入')
    if (loading) return
    setLoading(true)
    try {
      const res = await fetch(`${API_BASE}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          "username": username.trim(),
          "password": password,
        })
      })
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(json.message || `${res.status}`)
      }
      setRegisterState()
    } catch (err) {
      alert(`注册失败：${err.message}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="register-page">
      <form className="register-card" onSubmit={register}>
        <h2>图书管理系统</h2>

        <label>
          用户名
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="用户名至少需要 3 个字符"
            autoComplete="username"
          />
        </label>

        <label>
          新密码
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="密码至少需要 6 个字符"
            autoComplete="new-password"
          />
        </label>

        <label>
          确认密码
          <input
            type="password"
            value={passwordSec}
            onChange={(e) => setPasswordSec(e.target.value)}
            placeholder="请再次输入密码"
            autoComplete="new-password"
          />
        </label>

        <button type="submit" disabled={loading}>注册</button>
        <span id='promptR' onClick={() => setRegisterState(false)}>已有账号？点此登录</span>

      </form>
    </div>
  )
}