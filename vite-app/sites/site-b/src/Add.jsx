import { useState } from 'react'
import { API_BASE } from './api.js'
import './Add.css'

export function Add({ addPopClose, token, fresh }) {
  const [bookName, setBookName] = useState('');
  const [author, setAuthor] = useState('');
  const [stock, setStock] = useState('');
  const [classAt, setClassAt] = useState('');
  const [fromAt, setfrom] = useState('');
  // const [information,setIformation]=useState([])

  async function submitNew() {

    try {
      const bookInformation = await fetch(`${API_BASE}/api/books`, {
        method: 'POST',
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
        throw new Error(json.message || `添加失败(${bookInformation.status})`);
      }

      fresh()

    } catch (err) {
      alert(`添加图书失败：${err.message}`)
    }
  }

  return (
    <div id='curtain'>
      <div id='addPopUp'>
        <div id='addHead'>
          <span id='addTitle'>编辑图书</span>
          <span id='addClose' onClick={addPopClose}>×</span>
        </div>
        <div id='addMain'>
          <div className='ADD' id='addBookName'>
            <label>书名</label>
            <input placeholder='书名' className='addInput' onChange={(e) => setBookName(e.target.value)} required={true}></input>
          </div>
          <div className='ADD' id='addAuthor'>
            <label>作者</label>
            <input placeholder='作者' className='addInput' onChange={(e) => setAuthor(e.target.value)} required={true}></input>

          </div>
          <div className='ADD' id='addclassAt'>
            <label>类别</label>
            <input placeholder='类别' className='addInput' onChange={(e) => setClassAt(e.target.value)}></input>
          </div>
          <div className='ADD' id='addUpdDataAt'>
            <label>出版社</label>
            <input placeholder='出版社' className='addInput' onChange={(e) => setfrom(e.target.value)}></input>
          </div>
          <div className='ADD' id='addStock'>
            <label>库存</label>
            <input placeholder='库存' className='addInput' onChange={(e) => setStock(e.target.value)}></input>
          </div>
        </div>
        <div id='addButtom'>
          <button id='up' onClick={submitNew}>保存</button>
          <button id='cancel' onClick={addPopClose}>取消</button>
        </div>
      </div>
    </div>
  )
}