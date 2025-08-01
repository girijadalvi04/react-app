import React, { Component } from 'react'

 class LifeCycle2 extends Component {
    constructor(props) {
      super(props)
    
      this.state = {
            name : "som"
      }
       console.log("Lifecycle2 constructor")
    }
     static getDerivedStateFromProps(state,props){
      console.log("Lifecycle2 getderivedstatefromprops method")
      return null;
    }

     componentDidMount(){
      console.log("Lifecycle2 componentDidMount method")
     }
     shouldComponentUpdate(){
      console.log("Lifecycle2 shouldComponentUpdate method")
       return true;
     } 
     getSnapshotBeforeUpdate(){
      console.log("Lifecycle2 getSnapshotBeforeUpdate method")
      return null;
     } 
     componentDidUpdate(){
      console.log("Lifecycle2 componentDidUpdate method ")
     } 
     changeState=()=>{
      this.setState ({
        name : "John"
      })
     }
  render() {
      console.log("Lifecycle2 render method")
    return (
        <>
      <div>
        
      </div>
       {/* <button onClick={this.changeState} type='button'>Clickme</button> */}
       </>
    )
  }
}

export default LifeCycle2
