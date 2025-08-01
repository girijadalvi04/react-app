import React, { Component } from 'react'
 class Form extends Component {
    constructor(props) {
      super(props)
    
      this.state = {
         Username: " ",
         Comments: " ",
         Education: " "
      }
    }
    handleusername=(event)=>{
       this.setState({
        Username: event.target.value
       })
    }
    handletextarea=(event)=>{
      this.setState({
        Comments:event.target.value
      })
    }
    handleeducation=(event)=>{
      this.setState({
        Education:event.target.value
      })
    } 
    handleSubmit=(event)=>{
      alert(`Username : ${this.state.Username} Comments : ${this.state.Comments} Education : ${this.state.Education}`)
      event.preventDefault()
    }
  render() {
    return (
<> 
  <form onSubmit={this.handlesubmit}>
      <div>
        Form
      </div>
    
      <div>
      <label>Username::</label>
      <input type="text" value={this.state.Username} onChange={this.handleusername}/><br></br><br></br>
      </div>
      <div>
      <label>Comments:</label>
      <textarea type='text' value={this.state.Comments} onChange={this.handletextarea}/><br></br><br></br>
</div>
<div>
      <label>Stream:</label>
  <select value={this.state.Education} onChange={this.handleeducation}>
  <option>BE</option>
  <option>BTECH</option>
  <option>ME</option>
  <option>MTECH</option>

  </select>
  </div>

  <div>
    <button type='submit'>Submit</button>

  </div>
  </form>
   </>
     
    )
  }
}

export default Form
