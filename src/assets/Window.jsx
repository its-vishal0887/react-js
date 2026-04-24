import React from 'react'
import Nirma from './Nirma'
import Form from './Form'

const Window = () => {
  return (
    <div>
      
      <div className='bg-amber-300 w-fit p-5 flex flex-col gap-5 rounded-2xl'>
        <Nirma month = "September" date = "10" year = "2021" brand = "Nirma"/>
        <Nirma month = "March" date = "02" year = "2021" brand = "Sirf Excel"/>
        <Nirma month = "January" date = "28" year = "2022" brand = "Tide"/>
        <Nirma month = "June" date = "05" year = "2021" brand = "Maggi"/>
      </div>
    </div>
  )
}

export default Window