import React, { useEffect } from 'react'

export default function Welcome() {
    useEffect(()=>{
        console.log("Component da duoc render lan dau");
        
    })
  return (
    <div>
      <h2>Bai3</h2>
    </div>
  )
}
