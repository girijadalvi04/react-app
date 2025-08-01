import React, { Component } from 'react'

 class Arrayclassdest extends Component {
    constructor(props) {
      super(props)
   this.color=["Red","Green","Blue"];
    [this.firstcolor, this.secondcolor ,this.thirdcolor]=this.color
    }
    
  render() {
    return (
        <>
      <div>
        Arrayclassdest 
      </div>
         <h1>Firstcolor:{this.firstcolor}</h1>
        <h1>Secondcolor:{this.secondcolor}</h1>
        <h1>Thirdcolor:{this.thirdcolor}</h1>
        </>
    )
  }
}

export default Arrayclassdest
