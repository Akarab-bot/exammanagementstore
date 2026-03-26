import axios from 'axios'
import React, { use, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const SignIn = () => {
  const navigate=useNavigate() 
  // states to hold data
  const[email,setEmail]=useState("")
  const[password,setPassword]=useState("")
  // 3 states to show what is happening
  const[loading,setLoading]=useState("")
  const[success,setSuccess]=useState("")
  const[error,setError]=useState("")

  // cr eate a function to handle submit
  const handlesubmit=async(e)=>{
    e.preventDefault()
    // updateLoading state
    setLoading("Please wait.....")

    // creating a form data
    const formData=new FormData()
    formData.append("email",email)
    formData.append("password",password)

    try {
      const response=await axios.post("https://mambaabel.alwaysdata.net/api/signin",formData)

    if(response.data.user){
      setLoading("")
      setSuccess(response.data.Message)
      navigate("/getproduct")
    }
    else{
      setLoading("")
      setSuccess("")
      setError(response.data.Message)
    }
      
    }      
    catch (error) {
      setLoading("")
      setSuccess("")
      setError(error.message)
      
    }


  }



  return (
    <div className='row justify-content-center mt-4'>
      <div className='col-md-6 card shadow p-4 bg-secondary'>
        <h2 >Sign In</h2>
        {/* binding the steps */}
        <h2 className='text-warning'>{loading}</h2>
        <h2 className='text-success'>{success}</h2>
        <h2 className='text-danger'>{error}</h2>
        
        <form action="" onSubmit={handlesubmit}>
          <input type="email" required className='form-control' placeholder='Enter your name or the name of institution ' onChange={(e)=>setEmail(e.target.value)}/><br />
          <input type="password" required className='form-control' placeholder='Password' onChange={(e)=>setPassword(e.target.value)}/><br />
          <input type="submit" value="Sign In" required className='text-white form-control w-100 bg-primary' /><br />          
        </form>
        Don't have an account?<Link to="/signup">SignUp</Link>

      </div>
      
    </div>
  )
}

export default SignIn
