import React from 'react'
import Card from './Card'

const Tours = ({tours, removeTours}) => {
  return (
    <div>
      {
        tours.map((tour) =>{
          return <Card {...tour} removeTours = {removeTours} />
        })
      }
    </div>
  )
}

export default Tours