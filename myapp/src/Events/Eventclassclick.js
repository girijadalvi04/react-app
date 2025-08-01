import React, { Component } from 'react'

 class Eventclassclick extends Component {

clickHandler(){
    console.log("user clicked on button")
}

    
  render() {
    return (
        <>
      <div>
         Eventclassclick 
      </div>
      <button onClick={this.clickHandler}>clickme</button>
      </>
    )
  }
}

export default Eventclassclick
