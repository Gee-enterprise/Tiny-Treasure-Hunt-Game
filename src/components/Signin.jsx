import axios from 'axios';
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
const Signin = () => {

  let navigate =useNavigate()

  // declare the two states here
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")


  // three states for posting data 
  const[loading,setLoading]=useState("")
  const[success,setSuccess]=useState("")
  const[error,setError]=useState("")
 
  // function to handle submit 
  const handlesubmit=async (e) =>{
    e.preventDefault()
    setLoading("Please wait...")

    // create empty digital envelope to store user input 
    const formdata=new FormData()

    // append/add 
    formdata.append("email",email)
    formdata.append("password",password)

    try{
      const response=await axios.post("https://higgs.alwaysdata.net/api/signin",formdata)
      setSuccess(response.data.message)
      setLoading("")
      // if login/signin is successful we save user to local storage 
      // N/B:redirect user to hompage(getproduct) 
      if(response.data.user){
        // login success 
        localStorage.setItem("user",JSON.stringify(response.data.user))

        // redirect the user to homepage 
        navigate("/")

      }else{
        // login failed 
        setSuccess(response.data.message)
      }
    }catch(error){
      setError(error.message)
      setLoading("")
    }
  }

  return (
    <div className='row mt-4 justify-content-center'>
      <div className='col-md-6 card shadow pt-4'>
        <h1 className='text-danger'>Signin</h1>

        {/* bind the two variables  */}
        <h2 className='text-warning'>{loading}</h2>
        <h2 className='text-primary'>{success}</h2>
        <h2 className='text-danger'>{error}</h2>
                
        <form action="" onSubmit={handlesubmit}>
          <input type="email" className="form-control" placeholder="Email" onChange={(e)=>setEmail(e.target.value)} /><br />
          <input type="password" className="form-control" placeholder="Password" onChange={(e)=>setPassword(e.target.value)} /><br />
          <button type="submit" className='btn btn-info w-100'>Signin</button><br />
          <h5>Don't have an account? <Link to="/signup">Signup</Link></h5>
        </form>
      </div>
    </div>
  )
}

export default Signin