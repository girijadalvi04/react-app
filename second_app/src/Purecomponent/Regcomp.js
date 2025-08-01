import React, { Component } from 'react'

 class Regcomp extends Component {
  render() {
    console.log("This is regular component")
    return (
      <div>
        This is regular component.. ... my name is {this.props.name}
      </div>
    )
  }
}

export default Regcomp
