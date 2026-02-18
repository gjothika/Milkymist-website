import { useState } from 'react';
import './Contact.css';
import axios from 'axios';
  function Contact(){
    const[firstName,setFirstName]=useState("")
    const[lastName,setLastName]=useState("")
    const[email,setemail]=useState("")
    const[phone,setphone]=useState("")
    const[location,setlocation]=useState("")
    const[productName,setproductname]=useState("")
    const[otherdetails,setotherdetails]=useState("")
     const handleSubmit=async()=>{
  
   try{
const response = await axios.post("http://localhost:5000/submit",{
  firstname:firstName,
  lastname:lastName,
  email:email,
  mobile:phone,
  location:location,
  productname:productName,
  others:otherdetails
})
    setFirstName("");
    setLastName("");
    setemail("");
    setphone("");
    setlocation("");
    setproductname("");
    setotherdetails("");
    alert("Successfully stored");
console.log(response.data.message)
  }
  catch(err){
    console.log(err)
    alert("Something went wrong!");
  }
  finally{
    console.log("api function");
    
  }
 }
  return (
    <div className="contact-container ">
      <form >
        <div className="row">
          <div className="col">
            <input type="text" className="form-control" placeholder="First Name" name="firstName"value={firstName} onChange={(e)=>setFirstName(e.target.value)}/>
          </div>

          <div className="col">
            <input type="text" className="form-control" placeholder="Last Name" name="lastName" value={lastName} onChange={(e)=>setLastName(e.target.value)}/>
          </div>
        </div>
        <div className="row">
          <div className="col">
            <input type="email" className="form-control" placeholder="Email" name="email" value={email} onChange={(e)=>setemail(e.target.value)}/>
          </div>
          <div className="col">
            <input type="tel" className="form-control" placeholder="Phone" name="phone" value={phone} onChange={(e)=>setphone(e.target.value)}/>
          </div>
        </div>

        <div className="row">
          <div className="col">
            <input type="text" className="form-control" placeholder="Location" name="location" value={location} onChange={(e)=>setlocation(e.target.value)}/>
          </div>

          <div className="col">
            <input type="text" className="form-control"  placeholder="Product Name"  name="product"  value={productName} onChange={(e)=>setproductname(e.target.value)}/>
          </div>
        </div>

        <textarea className="form-control" rows="5"  placeholder="Other Details" name="details"  value={otherdetails} onChange={(e)=>setotherdetails(e.target.value)}></textarea>

        <div className="contact-btn">
        <button type="submit" className="btn w-25 contact-btn" onClick={(e)=>{
          e.preventDefault()
          handleSubmit()
        }}>Submit </button>
        </div>

      </form>
    </div>
   

  );
};

export default Contact;
