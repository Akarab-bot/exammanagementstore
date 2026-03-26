import axios from 'axios'
import React, { useState } from 'react'

const Addproduct = () => {
  const[productname,setProductName]=useState("")
  const[productdescription,setProductDescription]=useState("")
  const[productcost,setProductCost]=useState()
  const[productphoto,setProductPhoto]=useState()

  const[loading,setLoading]=useState("")
  const[success,setSuccess]=useState("")
  const[error,setError]=useState("")

  const handlesubmit=async(e)=>{
    e.preventDefault()
    // set loading
    setLoading("Please Wait.....")
    // craete formdata
    const formData=new FormData()
    formData.append("product_name",productname)
    formData.append("product_description",productdescription)
    formData.append("product_cost",productcost)
    formData.append("product_photo",productphoto)

    try {
      const response=await axios.post("https://mambaabel.alwaysdata.net/api/add_product",formData)
    
      setSuccess(response.data.message)
      setLoading("")
      setError("")
      // reset the for to empty
      setProductName("")
      setProductCost("")
      setProductDescription("")
      setProductPhoto("")
    } catch (error) {
      setLoading("")
      setSuccess("")
      setError(error.message)
      
    }


  }

  return (
    <div className='row justify-content-center mt-4'>
      <div className='col-md-6 card shadow p-3 bg-secondary'>
        <h2>Upload Materials</h2>
        <h2 className='text-warning'>{loading}</h2>
        <h2 className='text-success'>{success}</h2>
        <h2 className='text-danger'>{error}</h2>
        <form action=""onSubmit={handlesubmit}>
        <input required type="text" placeholder='Enter Material name' className='form-control' onChange={(e)=>setProductName(e.target.value)}/><br />
        <textarea required name="" id="" cols="30" rows="3" className='form-control' placeholder='Describe your product' onChange={(e)=>setProductDescription(e.target.value)}></textarea><br />
        <input required type="number" placeholder='Enter material cost' className="form-control" onChange={(e)=>setProductCost(e.target.value)}/><br />
        <input required type="file" accept='image/*' className="form-control" onChange={(e)=>setProductPhoto(e.target.files[0])} /><br />
        <input required type="submit" value={"Upload product"} className="form-control btn btn-outline-warning text-primary" />
        </form>

      </div>
      
    </div>
  )
}

export default Addproduct
