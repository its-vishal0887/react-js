import React from 'react'
import Nirma from './assets/Nirma'
import Window from './assets/Window'
import Form from './assets/Form'

const App = () => {
  return (
    <div className='h-screen w-screen flex justify-between items-center flex-col'>
      <Form/>
      <Window/>
    </div>
  )
}

export default App