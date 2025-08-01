import React, { Component } from 'react'
class EventBinding extends Component {
    constructor(props) {
      super(props)
    
      this.state = {
         msg : "Hello"
      }
      this.clickHandler = this.clickHandler.bind(this)
    }
    
    clickHandler(){
        this.setState({
            msg:"This is reactjs"
        })
    }
  render() {
    return (
        <>
      <div>
        {this.state.msg}
      </div>
      {/* <button onClick={this.clickHandler.bind(this)}>click</button> */}
      
{/* <button onClick={()=>this.clickHandler()}>click</button>  */}
<button onClick={this.clickHandler}>clickme</button>
      </>
    )
  }
}

export default EventBinding
