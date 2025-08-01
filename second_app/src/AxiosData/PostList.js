import axios from 'axios'
import React, { Component } from 'react'

 class PostList extends Component {
    constructor(props) {
      super(props)
    
      this.state = {
         posts: [],
         errorMsg:" "
      }
    }
    componentDidMount(){
        axios.get("https://jsonplaceholder.typicode.co/posts")
        .then(response=>{
            console.log(response);
            this.setState({
                posts:response.data,
                errorMsg: "Error while searching data"
            })
            
        }).catch(error=>{
            console.log(error)
            this.setState({
                // errorMsg : error.message
            })
        })
    }
    
  render() {
    const {posts,errorMsg} = this.state
    return (
      <>
      <div>
     PostList{
            posts.length? posts.map(Post=>
                <h4 key={Post.id}>{Post.title} </h4>
            ) : null
        } 
        {
              errorMsg ? <h2>{errorMsg}</h2>:null
        }
       
      </div>

      
      </>
      
    )
  }
}

export default PostList
