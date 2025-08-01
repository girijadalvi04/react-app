import React from 'react'

function ArrayDestructure() {
    const color = ['Red','Green','Blue']
    const [Firstcolor,Secondcolor,Thirdcolor] =color
  return (
    <>
    <div>
  ArrayDestructure
    </div>
        <h1>Firstcolor:{Firstcolor}</h1>
        <h1>Secondcolor:{Secondcolor}</h1>
        <h1>Thirdcolor:{Thirdcolor}</h1>
    </>
  )
}

export default ArrayDestructure

