import React from 'react'

function Persons({name}) {
  return (
    <>
    <div>
      Person
    </div>
{/* <h3>My name is {person.name}.I am {person.age} year old and my id is {person.id} and my course is : {person.course}</h3> */}

<h3>my name is{name.name}</h3>
    </>
  )
}

export default Persons
