import React, { Component } from 'react'

class Errorhandling extends Component {
    constructor(props) {
      super(props)
    
      this.state = {
         hasError : false
      }
    }
    componentDidCatch(error,errorInfo){
        this.setState({
            hasError : false
        })
        console.log("error caught by error boundary",error ,errorInfo);
    }
  render() {

    if(this.state.hasError){
        return<h1>something went wrong try again later</h1>
    }
    return (
        <>
      <div>
       {this.props.children}
      </div>
      </>
    )
  }
}

export default Errorhandling
