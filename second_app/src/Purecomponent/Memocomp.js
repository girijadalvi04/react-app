import React from 'react'

function Memocomp({name}) {
    console.log("This is memo component")
  return (
    <div>
      {name}
    </div>
  )
}

export default React.memo(Memocomp)
