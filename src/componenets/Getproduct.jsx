import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Getproduct = () => {
  const navigate=useNavigate()
  const[products,setProducts]=useState([])
  const[loading,setLoading]=useState("")
  const[error,setError]=useState("")
  // function to handle the get products process
  const getproduct=async()=>{
    setLoading("Please wait we are retriving products")
    try {
      const response=await axios.get("https://mambaabel.alwaysdata.net/api/get_product")
      setLoading("")
      setProducts(response.data)
      setError("")
    } catch (error) {
      setLoading("")
      setError(error.message)
    }

  }
  useEffect(()=>{
    getproduct()
  },[])
  const imgurl="http://mambaabel.alwaysdata.net/static/images/"

  
  return (
    <div className='row'>
      <h2 className='text-info'>Available Materials</h2>
      <h2 className='text-secondary'>{loading}</h2>
      <h2 className="text-danger">{error}</h2>
      {products.map((product)=>(

      <div className='col-md-3 justify-content-center'>
        <div className="card shadow m-3 bg-secondary">
          <img src={imgurl+product.product_photo} alt="" height={"250px"}/>
          <div className="card-body">
            <h5>{product.product_name}</h5>

            
            <p className="text-muted">{product.product_description}</p>
            <b className="text-warning">{product.product_cost}</b> <br />
            <button className='btn btn-outline-dark w-100' onClick={()=>navigate("/mpesa",{state:{product}})}>Purchase Now</button>
          </div>
        </div>

      </div>
    ))}  
    </div>
    
  )
}

export default Getproduct
