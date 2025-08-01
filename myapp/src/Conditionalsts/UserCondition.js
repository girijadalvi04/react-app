import React, { Component } from 'react'

 class UserCondition extends Component {
  constructor(props) {
    super(props)
  
    this.state = {
       LogInn : false
    }
  }
  
  render() {
//     let text;
//     if(this.state.LogInn){
  
//             text =<h2>UserCondition statement</h2>   
//     }
// else{
//   text = <h2>Hello world</h2>
// }
// return(<h1>{text}</h1>)

// condition ? true : false 
// return this.state.LogInn ? (<h2>UserCondition is true</h2>) :(<h2>hello world condition is false</h2>) 

return this.state.LogInn && <h2>Login successfull</h2>
  }



} 


export default UserCondition
