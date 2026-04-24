import React, { useState } from 'react'

const Nirma = (props) => {
  const [brand, setBrand] = useState(props.brand)
  const clickHandler = () =>{
    if(brand !== "Popcorn"){
      setBrand("Popcorn");
    }
    else{
      setBrand(props.brand);
    }
  }
  return (
    <div>
      <div className='flex w-100 justify-between h-30 bg-blue-300 px-2 rounded-2xl py-3'>
        <div className='flex flex-col items-center border px-3 py-2 rounded-xl justify-center text-white bg-black leading-5 w-25 border-none'>
          <p>{props.month}</p>
          <p className='text-sm'>{props.year}</p>
          <p className='text-2xl font-bold '>{props.date}</p>
        </div>
        <div className='flex justify-center items-center h-full'>
          <p className='text-2xl font-bold text-red-500 mr-4 '>{brand}</p>
          <button className='bg-black text-white text-sm px-2 py-1 rounded-lg' onClick={clickHandler}>Add To Cart</button>
        </div>
      </div>
    </div>
  )
}

export default Nirma