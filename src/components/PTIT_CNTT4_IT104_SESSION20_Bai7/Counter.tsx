import React, { useReducer } from 'react'

export default function Counter() {
    let inital ={
        count:0
    }
    let countReducer=(state1:any,action:any)=>{
        switch(action.type){
            case "Click_increase":
            return {count:state1.count +action.payload}
            case "Click_decrease":
            return {count:state1.count -action.payload}
        }
    }
    let [state,dispatch]=useReducer(countReducer,inital)
    let handleClickIncrease=()=>{
        dispatch({type:"Click_increase",payload:1})
    }
    let handleClickDecrease=()=>{
        dispatch({type:"Click_decrease",payload:1})
    }
    
  return (
    <div>
      <h2>Bai7</h2>
      <h3>So den:{state?.count}</h3>
      <button onClick={handleClickIncrease}>Tang</button>
      <button onClick={handleClickDecrease}>Giam</button>
    </div>
  )
}
