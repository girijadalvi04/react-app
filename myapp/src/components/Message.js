import React, { Component } from 'react'

 class Message extends Component {
constructor(props){
    super(props)
    
    this.state={
       msg: "This is javascript"
    }
}

ChangeMsg(){
  this.setState({
    msg: "This is Reactjs"
  })
}
  render() {
    return (
        <>
      <div>
      {this.state.msg}
 </div>
 <button onClick={()=>this.ChangeMsg()}>Change data</button>
 </>
    )
  }
}

export default Message
