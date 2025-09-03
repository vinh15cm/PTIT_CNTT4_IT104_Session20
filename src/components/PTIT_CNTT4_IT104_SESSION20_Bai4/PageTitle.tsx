import React, { useEffect, useState } from 'react'

export default function PageTitle() {
    const [title,setTitle]=useState('')
    useEffect(()=>{
        document.title=title;
        return ()=>{
            // clear interval .. tranh bi anh huong den hieu nang
        }
    })
  return (
    <div>
      <h2>Bai4</h2>
      <p>Chao mung ban den voi trang cua chung toi</p>
      <input type="text" placeholder='Nhap ten cua ban' onChange={(e)=>setTitle(e.target.value)} />
      <p>Tieu de trang nay se thay doi khi ban nhap ten vao truong tren</p>
    </div>
  )
}
