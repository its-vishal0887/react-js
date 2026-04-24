import React, { useState } from 'react'

const Card = ({id,name , info, image , price, removeTours }) => {
  const description = `${info.substring(0, 200)}...`
  const [Read, setRead] = useState(false);
  const [Desc, setDesc] = useState(description)
  function readHandler(){
    setRead(!Read); 
  }
  return (
    <div>
      <img src={image} />
      <div>
        <h4>{price}</h4>
        <h3>{name}</h3>
      </div>
      <div>
        {Read ? `${info}` : `${Desc}`};
        <span onClick={readHandler}>
          {Read ? 'Show less' : 'Show more'}
        </span>
      </div>
      <button onClick={()=>{
        removeTours(id);
      }}>
        Not Interested
      </button>
    </div>
  )
}

export default Card