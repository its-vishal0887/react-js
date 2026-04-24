import React, { useState } from 'react'
import data from './assets/data'
import Tours from './assets/Tours'

const App = () => {
  const [tours, setTours] = useState(data);
  function removeTours(id){
    const newTours = tours.filter(tour => tour.id !== id);
    setTours(newTours);
  }

  if(tours.length === 0){
    return(
      <div>
        <h1>No tours are left</h1>
        <button onClick={()=>{
          setTours(data);
        }}>
          Refesh
        </button>
      </div>
      

    )
  }

  return (
    <div>
      <Tours tours = {tours} removeTours = {removeTours} />
    </div>
  )
}

export default App