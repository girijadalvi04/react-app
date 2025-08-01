import React, { Component } from 'react'
import Purecomp from './Purecomp'
// import Regcomp from './Regcomp'
import Memocomp from './Memocomp'

 class Parentcomp extends Component {
    constructor(props) {
      super(props)
    
      this.state = {
         name : "som"
      }
    }
    componentDidMount(){
        setInterval(()=>{
            this.setState({
                name : "john"
            })
        },2000)
    }
  render() {
    console.log("This is parent component")
    return (
        <>
      <div>
        Parentcomp
      </div>
      {/* <Regcomp name={this.state.name}/> */}
      <Purecomp name={this.state.name}/>
<Memocomp name={this.state.name}/>
    
      </>
    )
  }
}

export default Parentcomp
