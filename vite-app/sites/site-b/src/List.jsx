import './List.css'
import { useEffect, useState } from 'react'
import { API_BASE, readJsonResponse } from './api.js'
import { Reset, Delete } from './reset&&delete.jsx'

export function List({ token, isAdmin, onUnauthorized, fresh, bookCount, select, query, category }) {
  const [bookList, setBookList] = useState([])
  const [loading, setLoading] = useState(true)
  const [showDelete, setShowDelete] = useState(false);
  const [showReset, setShowReset] = useState(false);
  const [deleteId, setDeleteId] = useState(0);
  const [resetId, setResetId] = useState(0);
  function deleteFresh() {
    setBookList((item) => item.filter((book) => book.id !== deleteId))
    setShowDelete(false)
  }
  function resetFresh(bookName, author, stock, fromAt, classAt) {
    setBookList((item) =>
      item.map((book) =>
        book.id === resetId ?
          {
            ...book,
            title: bookName,
            author: author,
            stock: Number(stock),
            press: fromAt,
            category: classAt,
          } :
          book
      ))
    setShowReset(false)
  }
  useEffect(() => {
    bookCount(bookList.length)
  }, [bookList.length, bookCount])
  useEffect(() => {
    const controller = new AbortController()

    async function loadBooks() {
      setLoading(true)
      try {
        const params = new URLSearchParams()
        params.set('keyword', query.trim() || '%')
        if (category) params.set('category', category)
        let res = await fetch(`${API_BASE}/api/books?${params.toString()}`, {
          headers: { Authorization: `Bearer ${token}` },
          signal: controller.signal,
        })

        const json = await readJsonResponse(res)

        if (res.status === 401) {
          onUnauthorized()
          return
        }
        if (!res.ok) return
        const books = Array.isArray(json.data) ? json.data : []
        setBookList(books)

        if (!query.trim() && !category) {
          select(books.map((item) => item.category))
        }
      } catch {
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }
    loadBooks()
    return () => controller.abort()
  }, [token, onUnauthorized, fresh, query, category])

  if (loading) return null

  return (
    <>
      {bookList.map((item, index) => (
        <div key={item.id} className='listItem'>
          <div>{index + 1}</div>
          <div>{item.title}</div>
          <div>{item.author}</div>
          <div>{item.category}</div>
          <div>{item.press}</div>
          <div>{item.stock}</div>
          {isAdmin ?
            <div>
              <span id='reset' onClick={() => { setShowReset(true); setResetId(item.id) }}>编辑</span><span id='delimiter'>|</span><span id='delete' onClick={() => { setShowDelete(true); setDeleteId(item.id) }}>删除</span>
            </div>
            : <div>-</div>}
        </div>
      ))}
      {showDelete && <Delete addDeletetPopClose={() => setShowDelete(false)} token={token} deleteId={deleteId} deleteFresh={deleteFresh} />}
      {showReset && <Reset addResetPopClose={() => setShowReset(false)} token={token} resetId={resetId} resetFresh={resetFresh} arr={bookList.filter((item) => item.id === resetId)} />}
    </>
  )
}
