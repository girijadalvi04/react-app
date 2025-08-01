import React, { Component } from 'react'
import axios from 'axios'
 class DeleteAxios extends Component {
    constructor(props) {
      super(props)
    
      this.state = {
         postTitle : '',
      }
    }
  Handlechange=(e)=>{
    this.setState({
      postTitle: e.target.value
    })
  } 
  handleSubmit=(e)=>{
    e.preventDefault() 
    axios.delete(`https://jsonp.typicode.com/posts/${this.state.postTitle}`)
    .then((res)=>{
      console.log(res)
      console.log(res.data)
    })
    .catch((error)=>{
      console.log(error)
    })
  }
  render() {
    return (
        <>
      <div>
        
      </div> 
      <form onSubmit={this.handleSubmit}>
   <label>postTitle 
    <input type="text" name="name" onChange={this.Handlechange}></input>
   </label>


    <button type="submit">Submit</button>
      </form>
      </>
    )
  }
}

export default DeleteAxios