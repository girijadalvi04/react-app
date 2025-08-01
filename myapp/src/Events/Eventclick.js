import React from 'react'

function Eventclick() {
    function clickHandler(){
        console.log("user clicked on button")
    }
  return (
    <>
    <div>
      Eventclick
    </div>
    <button onClick={()=>clickHandler()}>click event</button>
    </>
  )
}

export default Eventclick
