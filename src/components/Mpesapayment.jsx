import axios from 'axios'
import React, { useState } from 'react'
import {useLocation} from "react-router-dom"
const Mpesapayment = () => {

  const {singleproduct} = useLocation().state || {}
  const imagepath="https://georginahhiggs.alwaysdata.net/static/images/"

  // declare your states here 
  const [phone,setPhone]=useState("")
  const [loading,setLoading]=useState("")
  const [success,setSuccess]=useState("")
  const [error,setError]=useState("")

  // function to make payment 
  const handlesubmit = async(e)=>{
    e.preventDefault()
        setLoading("Please wait...")
        // create new envelope 
        const formdata=new FormData()

        // append 
        formdata.append("phone",phone)
        formdata.append("amount",singleproduct.product_cost)

        try{
            const response=await axios.post("https://georginahhiggs.alwaysdata.net/api/mpesa_payment",formdata)
            setSuccess(response.data.message)
            setLoading("")
        }catch(error){
          setError(error.message)
          setLoading("")
        }
  }
  return (
    <div className="row justify-content-center">
      <h1 className='text-success'>Make Payment - Lipa na Mpesa</h1>
      
      <div className="col-md-8 card shadow p-4">
        <img src={imagepath+singleproduct.product_photo} alt="" style={{height:"250px",objectFit:"contain"}}/>
        <div className='card-body'>
          <h1 className='text-info'>{singleproduct.product_name}</h1>
          <p>{singleproduct.product_description}</p>
          <b className='text-warning'>{singleproduct.product_cost}</b><br />
      {/* bind the states */}
      <h2 className='text-warning'>{loading}</h2>
      <h2 className='text-primary'>{success}</h2>
      <h2 className='text-danger'>{error}</h2>
          <form action="" onSubmit={handlesubmit}>
            <input type="number" className='form-control'placeholder='Enter phone 254XXXXXXXXX' onChange={(e)=>setPhone(e.target.value)}/><br />
            <button type="submit" className='btn btn-success w-100'>Make Payment</button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Mpesapayment