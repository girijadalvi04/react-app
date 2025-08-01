import React, { Component } from 'react'

 class Counter extends Component {
    constructor(props) {
      super(props)
    
      this.state = {
         Count : 0
      }
    }
    increment(){
        this.setState({
           Count:  this.state.Count + 1
        })
        console.log("button clicked")
    }
  render() {
    return (
        <>
      <div>
        Count : {this.state.Count}
      </div>
    <button onClick={()=>this.increment()}>Increment</button>
      </>
    )
  }
}

export default Counter
