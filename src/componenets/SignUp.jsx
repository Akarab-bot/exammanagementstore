import axios from 'axios'
import React, { use, useState } from 'react'
import { Link } from 'react-router-dom'

const SignUp = () => {
  // delare the four steps to hold the data
  const[username,setUsername]=useState("")
  const[email,setEmail]=useState("")
  const[password,setPassword]=useState("")
  const[phone,setPhone]=useState("")

  // create the 3 state
  const[loading,setLoading]=useState("")
  const[success, setSuccess]=useState("")
  const[error,setError]=useState("")

  // create a function to handle data submitions
  const handlesubmit=async(e)=>{
    e.preventDefault()

    // set the loading
    setLoading("Please wait......")
    // create a form data
    const formData=new FormData()
    formData.append("username",username)
    formData.append("email",email)
    formData.append("password",password)
    formData.append("phone",phone)
    // submit the details
    try {
    const response=await axios.post("https://mambaabel.alwaysdata.net/api/signup",formData)  
    setSuccess(response.data.messsage)
    setLoading("")
    
    
    }catch (error) {
    setError(error.message)
    setLoading("")
      
    }  
  }
  return (
    <div className='row mt-4 justify-content-center'>
      <div className="col-md-6 card shadow p-4 bg-secondary" >
        <h1>SignUp </h1>
        <b className='text-white'>An institution looking to manage your exams, click the button below and create an account  <img src="img/point.svg" alt="" height={"30px"} width={"30px"} className='bg-primary' /></b>
        
        
        <button className='form-control btn btn-outline-info' data-bs-target="#mymodal" data-bs-toggle="modal">Institution</button>        
        {/* create a form */}
        <div className='modal' id='mymodal'>
          <div className='modal-dialog'>
            <div className='modal-content'>
              <div className="modal-header">
                <h1>Institution`s Sign Up</h1>
                <h2 className='text-secondary'>{loading}</h2>
                <h2 className='text-success'>{success}</h2>
                <h2 className='text-danger'>{error}</h2>

              </div>
              <div className='modal-body'>                      
                <form action="" onSubmit={handlesubmit}>                  
                  <input required type="text" placeholder='Enter the name of institution ' className='form-control' onChange={(e)=>setUsername(e.target.value)} /> <br />
                  {   /* input for email */}
                  <input required type="email" placeholder='Enter the email of institution ' className='form-control' onChange={(e)=>setEmail(e.target.value)}/><br />
                  {/* input for password */}
                  <input required type="password" placeholder='Enter Password' className='form-control'  onChange={(e)=>setPassword(e.target.value)}/><br />
                  {/* input for phone */}
                  <input required type="tel" placeholder='Enter Phone' className='form-control'  onChange={(e)=>setPhone(e.target.value)}/><br />
                  {/* create a submit button */}
                  <input type="submit" value={"SignUp"} className='btn btn-outline-dark w-100'/>
                </form>
        Already have an acount? <Link to='/signin'>SignIn</Link>
              </div>
              <div className="modal-footer">
                <button class="btn btn-outline-danger" data-bs-dismiss="modal">Cancel</button>
              </div>
            </div>
          </div>
        </div> <br /><br />
        <b className='text-white'>A student looking to improve your grades and get materials for your upcoming examinations, Click the button below <img src="img/point.svg" alt="" height={"30px"} width={"30px"} className='bg-primary' /></b>
        <button className='form-control btn btn-outline-info' data-bs-target="#mymodal1" data-bs-toggle="modal">Individual</button>        
        {/* create a form */}
        <div className='modal' id='mymodal1'>
          <div className='modal-dialog'>
            <div className='modal-content'>
              <div className="modal-header">
                <h1>Learners SignUp</h1>
                <h2 className='text-secondary'>{loading}</h2>
                <h2 className='text-success'>{success}</h2>
                <h2 className='text-danger'>{error}</h2>
              </div>
              <div className='modal-body'>                      
                <form action="" onSubmit={handlesubmit}>                  
                  <input required type="text" placeholder='Enter your Name' className='form-control' onChange={(e)=>setUsername(e.target.value)} /> <br />
                  {   /* input for email */}
                  <input required type="email" placeholder='Enter your email' className='form-control' onChange={(e)=>setEmail(e.target.value)}/><br />
                  {/* input for password */}
                  <input required type="password" placeholder='Enter Password' className='form-control'  onChange={(e)=>setPassword(e.target.value)}/><br />
                  {/* input for phone */}
                  <input required type="tel" placeholder='Enter Phone' className='form-control'  onChange={(e)=>setPhone(e.target.value)}/><br />
                  {/* create a submit button */}
                  <input type="submit" value={"SignUp"} className='btn btn-outline-dark w-100'/>
                </form>
        Already have an acount? <Link to='/signin'>SignIn</Link>
              </div>
              <div className="modal-footer">
                <button class="btn btn-outline-danger" data-bs-dismiss="modal">Cancel</button>
              </div>
            </div>
          </div>
        </div>



      </div>            
    </div>
    
  )
}

export default SignUp
