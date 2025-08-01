import React, { Component } from 'react'

 class  Mycomponent extends Component {
    constructor(props) {
      super(props)
    
      this.state = {
         hasError : true,
         data:{}
      }
    }
    componentDidMount(){
        try{
            throw new Error("error in mycomponent")
        }catch(error){
            this.setState({hasError :true})
        } 
    }
  render() {
    if(this.state.hasError){
        return<h1>something went wrong</h1>
    } 

    return (
 
      <div>
    <h1>There is no error so welcome to mycomponent</h1>
      </div>

    )
  }
}

export default Mycomponent
