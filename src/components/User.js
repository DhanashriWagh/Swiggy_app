
import React from 'react'

const User = (props) => {
  return (
    <div className='user-card'>
        <h1>{props.name}</h1>
        <p>{props.location}</p>
        <p>09876544321</p>
    </div>
  )
}

export default User;