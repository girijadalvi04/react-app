import React, { Component } from 'react'

 class Unmounting extends Component {
  constructor(props) {
    super(props)
  
    this.state = {
       name : "max"
    }
  }
  componentDidMount(){
    this.timerID = setInterval(()=>{
      console.log("Doing something")
    },1000)
  } 

  componentWillUnmount(){
    clearInterval(this.timerID)
    console.log("component is about to unmount ")
    this.ComponentisMounted=true;
  }
  render() {
    return (
      <> 
      <div>
        Uncounting
      </div>
      </>
    )
  }
}

export default Unmounting
