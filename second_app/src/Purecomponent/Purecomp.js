import React, { PureComponent } from 'react'

 class Purecomp extends PureComponent {
  
  render() {
      console.log("This is pure component")
    return (
        <>
      <div>
        this is pure comp my name is {this.props.name}

      </div>
      </>
    )
  }
}

export default Purecomp
