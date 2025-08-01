import React, { Component } from 'react'
import axios from 'axios'
 class DeleteAxios extends Component {
    constructor(props) {
      super(props)
    
      this.state = {
       
         postTitle: " ",
       
      }
    }
    handlechange=(e)=>{
        this.setState({
            postTitle : e.target.value
        })
    } 
    handlesubmit=(e)=>{
        e.preventDefault()
        // axios.delete('https://jsonplaceholder.typicode.com/posts,${this.state.postTitle}')
        .then((res)=>{
         console.log(res)
         console.log(res.data);
        })
        .catch((error)=>{
console.log(error);
        })
    } 
  render() {
    return (
        <>
      <div>
        DeleteAxios
      </div>
      <form onSubmit={this.handlesubmit}>
<label>Postitle</label>
<input type="text" name="name" onChange={this.handlechange}/>

<button type="submit">Delete</button>
      </form>
      </>
    )
  }
}

export default DeleteAxios
