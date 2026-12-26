import './Add.css';
import './reset&&delete.css';
import { API_BASE } from './api.js'
import { useState } from 'react'

export function Reset({ addResetPopClose, token, resetId, arr, resetFresh }) {
  const [bookName, setBookName] = useState(arr[0].title);
  const [author, setAuthor] = useState(arr[0].author);
  const [stock, setStock] = useState(arr[0].stock);
  const [classAt, setClassAt] = useState(arr[0].category);
  const [fromAt, setfrom] = useState(arr[0].press);

  async function submitNew() {
    try {
      const bookInformation = await fetch(`${API_BASE}/api/books/${resetId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          title: bookName.trim(),
          author: author.trim(),
          stock: Number(stock),
          press: fromAt.trim(),
          category: classAt.trim(),
        }),
      })
      const json = await bookInformation.json().catch(() => ({}));
      if (!bookInformation.ok) {
        throw new Error(json.message || `编辑失败(${bookInformation.status})`);
      }
      resetFresh(bookName, author, stock, fromAt, classAt);
    } catch (err) {
      alert(`编辑图书失败：${err.message}`)
    }
  }

  return (
    <div id='curtain'>
      <div id='addPopUp'>
        <div id='addHead'>
          <span id='addTitle'>编辑图书</span>
          <span id='addClose' onClick={addResetPopClose}>×</span>
        </div>
        <div id='addMain'>
          <div className='ADD' id='addBookName'>
            <label>书名</label>
            <input placeholder='书名' className='addInput' onChange={(e) => setBookName(e.target.value)} required={true} value={bookName}></input>
          </div>
          <div className='ADD' id='addAuthor'>
            <label>作者</label>
            <input placeholder='作者' className='addInput' onChange={(e) => setAuthor(e.target.value)} required={true} value={author}></input>

          </div>
          <div className='ADD' id='addclassAt'>
            <label>类别</label>
            <input placeholder='类别' className='addInput' onChange={(e) => setClassAt(e.target.value)} value={classAt}></input>
          </div>
          <div className='ADD' id='addUpdDataAt'>
            <label>出版社</label>
            <input placeholder='出版社' className='addInput' onChange={(e) => setfrom(e.target.value)} value={fromAt}></input>
          </div>
          <div className='ADD' id='addStock'>
            <label>库存</label>
            <input placeholder='库存' className='addInput' onChange={(e) => setStock(e.target.value)} value={stock}></input>
          </div>
        </div>
        <div id='addButtom'>
          <button id='up' onClick={submitNew}>保存</button>
          <button id='cancel' onClick={addResetPopClose}>取消</button>
        </div>
      </div>
    </div>
  )
}

export function Delete({ addDeletetPopClose, token, deleteId, deleteFresh }) {

  async function deleteBook() {
    try {
      const operation = await fetch(`${API_BASE}/api/books/${deleteId}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      })
      const json = await operation.json().catch(() => ({}));
      if (!operation.ok) {
        throw new Error(json.message || `删除失败：${operation.status}`)
      }
      deleteFresh()
    } catch (error) {
      alert(`删除图书失败：${error.message}`)
    }
  }

  return (
    <>
      <div id='curtain'>
        <div id='deletePopup'>
          <div id='deleteHead'>
            <span id='deleteClose' onClick={addDeletetPopClose}>×</span>
          </div>
          <div id='ask'>
            <span>是否继续执行此操作</span>
          </div>
          <div id='deleteButtom'>
            <button id='yes' onClick={deleteBook}>是</button>
            <button id='no' onClick={addDeletetPopClose}>否</button>
          </div>
        </div>
      </div>
    </>
  )
}