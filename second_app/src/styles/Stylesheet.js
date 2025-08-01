import React from 'react'
import myStyles from './myStyles.css'


function Stylesheet(props) {
    const color = props.Primary ? 'primary' : " "
  return (
    <>
    <div>
      Stylesheet
    </div>
    <h2 className={color}>hello world</h2>
    </>
  )
}

export default Stylesheet
