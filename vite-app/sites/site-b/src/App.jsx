import { useCallback, useState } from 'react'
import { Add } from './Add.jsx'
import './App.css'
import Login from './Login.jsx'
import { List } from './List.jsx'

function readAuth() {
  try {
    const saved = JSON.parse(localStorage.getItem('auth'))
    return saved?.token && saved?.user ? saved : null
  } catch {
    return null
  }
}

export default function App() {
  const [auth, setAuth] = useState(readAuth);
  const [showAdd, setShowAdd] = useState(false);
  const [fresh, setFresh] = useState(0);
  const [bookCount, setBookCount] = useState(0);
  const [bookClass, setBookClass] = useState([]);
  const [keyword, setKeyword] = useState('')
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const [queryCategory, setQueryCategory] = useState('')

  function handleLogin(token, user) {
    const next = { token, user }
    localStorage.setItem('auth', JSON.stringify(next))
    setAuth(next)
  }

  function handleRefresh() {
    setFresh((k) => k + 1);
    setShowAdd(false)
  }
  function select(classArray) {
    setBookClass([...new Set(classArray)])
  }
  const handleLogout = useCallback(() => {
    localStorage.removeItem('auth')
    setAuth(null)
  }, [])

  if (!auth) {
    return <Login onLogin={handleLogin} />
  }

  const isAdmin = auth.user.role === 'admin'


  return (
    <>
      <div id='guide'>
        <div id='guideSystem'>图书管理系统</div>
        <div id='guideItem'>
          图书管理 · {auth.user.username}（{isAdmin ? '管理员' : '普通用户'}）
        </div>

      </div>
      <div id='container'>
        <div id='manage'>
          <div id='title'>图书管理</div>
          <div style={{ display: 'flex', gap: 8 }}>
            {isAdmin && <button type='button' id='add' onClick={() => setShowAdd(true)}>+ 新建图书</button>}
            <button type='button' id='logout' onClick={handleLogout}>退出登录</button>
          </div>
        </div>
        <div id='main'>
          <div id='bar'>
            <div id='tool'>
              <input placeholder='输入书名或作者' value={keyword} onChange={(e) => setKeyword(e.target.value)}></input>
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value=''>全部分类</option>
                {bookClass.map((item) => <option value={item} key={item} >{item}</option>)}
              </select>
              <button id='search' onClick={() => { setQuery(keyword.trim()); setQueryCategory(category) }}>查询</button>
            </div>
            <div id='count'>共 {bookCount} 条记录</div>
          </div>
          <div id='P'>
            <div id='xuhao'>序号</div>
            <div id='shuming'>书名</div>
            <div id='zuozhe'>作者</div>
            <div id='class'>分类</div>
            <div id='from'>出版社</div>
            <div id='kucun'>库存</div>
            <div id='caozuo'>操作</div>
          </div>
          <List
            token={auth.token}
            isAdmin={isAdmin}
            onUnauthorized={handleLogout}
            fresh={fresh}
            bookCount={setBookCount}
            select={select}
            query={query}
            category={queryCategory}
          />
        </div>
      </div>
      {showAdd && <Add addPopClose={() => setShowAdd(false)} token={auth.token} fresh={() => handleRefresh()} />}
    </>
  )
}
