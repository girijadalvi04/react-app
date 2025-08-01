import React from 'react'

function ArgumentEvent() {
    function clickHandler(a,b){
        // alert(a)
        // alert(b.type)
    }
  return (
    <>
    <div>
      ArgumentEvent
    </div>
    <button onMouseOver={(event)=>clickHandler("MERN STACK",event)}>Our course is </button>
    </>
  )
}

export default ArgumentEvent
