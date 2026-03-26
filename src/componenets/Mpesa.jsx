import axios from 'axios'
import React, { useState } from 'react'
import { useLocation } from 'react-router-dom'

const Mpesa = () => {
  const[phone,setPhone]=useState()
  
  // unpackage the data
  const {product}=useLocation().state||{}
  const[message,setMessage]=useState("")
  const[error,setError]=useState("")
  const handlesubmit=async(e)=>{
    e.preventDefault()

    setMessage("Please wait as we process your request")

    const formData=new FormData()
    formData.append("phone",phone)
    formData.append("amount",product.product_cost)

    const response=await axios.post("https://mambaabel.alwaysdata.net/api/mpesa_payment",formData)

    setMessage(response.data.message)

  }
   const imgurl="http://mambaabel.alwaysdata.net/static/images/"


  return (
    <div className='row justify-content-center'>
      <h2 className="text-success mt-3">Lipa na Mpesa</h2>
      <h2 className='text-success'>{message}</h2>
      <div className="col-md-6 p-3">
        <div className="card shadow p-3">
          <img height={"350px"} src={imgurl+product.product_photo} alt="" />
          <h5>{product.product_name}</h5><br />
          <p>{product.product_description}</p><br />
          <b className='text-warning'>{product.product_cost}</b><br />
          <form action="" onSubmit={handlesubmit}>
          <input type="tel" className='form-control' onChange={(e)=>setPhone(e.target.event)} required placeholder='Enter phone (254xxxxxxx)' /><br /> 
          <button type='submit' className='btn btn-success w-100'>Make payment</button>
          </form>
        </div>

      </div>
        
    </div>
  )
}

export default Mpesa
