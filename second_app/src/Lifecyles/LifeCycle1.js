import React, { Component } from 'react'
import LifeCycle2 from './LifeCycle2'
 class LifeCycle1 extends Component {
    constructor(props) {
      super(props)
    
      this.state = {
         name : "som"
      }
      console.log("Lifecycle constructor")
    }
    
    static getDerivedStateFromProps(state,props){
      console.log("Lifecycle getderivedstatefromprops method")
      return null;
    }

     componentDidMount(){
      console.log("Lifecycle componentDidMount method")
     }
     shouldComponentUpdate(){
      console.log("Lifecycle shouldComponentUpdate method")
      return true;
     } 
     getSnapshotBeforeUpdate(){
      console.log("Lifecycle getSnapshotBeforeUpdate method")
       return null;
     } 
     componentDidUpdate(){
      console.log("Lifecycle componentDidUpdate method ")
     } 
     changeState=()=>{
      this.setState ({
        name : "John"
      })
     }
  render() {
    console.log("Lifecycle render method")
    return (
      <>
      <div>
        LifeCycle
      </div>
      <LifeCycle2/>
     <button onClick={this.changeState} type='button'>Clickme</button>
      </>
    )
  }
}

export default LifeCycle1
