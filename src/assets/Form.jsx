import React, { useState } from 'react'

const Form = () => {

  const [Title, setTitle] = useState('');
  const [Date, setDate] = useState('')

  function titleChangeHandler(event){
    setTitle(event.target.value);
  }

  function dateChangeHandler(event){
    setDate(event.target.value);
  }

  function submitHandler(event){
    event.preventDefault();

    const productData = {
      title:Title,
      date :Date
    }
    setTitle("")
    setDate("")
  }
  return (
    <div className='w-full h-50 flex flex-col justify-center items-center bg-blue-500'>
      <form className='flex flex-col gap-3 justify-center items-center' onSubmit={submitHandler}>
        <label className='flex gap-2' >
          <p className='font-bold'>Title : </p>
          <input type="text" placeholder='Item ' className='bg-white border rounded' onChange={titleChangeHandler} value={Title}/>
        </label>
        <label className='flex gap-2'>
          <p className='font-bold'>Date : </p>
          <input type="date" className='bg-white border' onChange={dateChangeHandler} value={Date}/>
        </label>
        <button type='submit' className='px-5 py-3 bg-gray-600 rounded-2xl text-white'>Add Product</button>
      </form>
    </div>
  )
}

export default Form