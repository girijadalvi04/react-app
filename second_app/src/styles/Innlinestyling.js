import React from 'react'


const heading={
    fontSize : "45",
    color:"blue"
}
function Innlinestyling() {
  return (
    <>
    <div>
      Innlinestyling
    </div>
    <h2 style={heading}>Inlinecss COmponent</h2>
    <p style={heading}>this is para tag</p>
    {/* <h2 className='success'>This is Error text</h2> */}

    </>
  )
}

export default Innlinestyling
