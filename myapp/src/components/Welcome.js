import React, { Component } from 'react'

class Welcome extends Component {
  render() {
    const {name,city} = this.props
    return (
<>
      {/* <div>
        This is welcome component
      </div> */}
    <h3>Hello my name is {name} city{city}</h3>
    </>
    )
  }
}

export default Welcome
