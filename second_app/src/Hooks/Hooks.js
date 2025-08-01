import React,{useState,useEffect} from 'react'

function Hooks() { 
    const [count,setCount] =useState(0)


    const useDocumentTitle=(title)=>{
 useEffect(()=>{
document.title=title
    },[title]) 
    } 
    useDocumentTitle(`user clicked on button ${count}`)

  return (
    <>
    <div>
      Hooks
    </div>
    <button onClick={()=>{setCount(count+1)}}>increment</button>
    <h3>user clicked on button{count}</h3>
    </>
  )
}

export default Hooks
