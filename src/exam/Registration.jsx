import React, { useState } from "react";

export default function Registration(){

  const [name,setName] = useState("")
  const [email,setEmail] = useState("")
  const [phone,setPhone] = useState("")
  const [subject,setSubject] = useState("")
  const [password,setPassword] = useState("")

  const registerUser = () => {

    let users = JSON.parse(localStorage.getItem("users")) || []

    const newUser = {
      name,
      email,
      phone,
      subject,
      password
    }

    users.push(newUser)

    localStorage.setItem("users", JSON.stringify(users))

    alert("User Stored in Local Storage")
  }

  return(
    <div autoComplete="off">

      <h2>Teacher Registration</h2>

      <label>Name:</label>
      <input 
      type="text"
      autoComplete="off"
      onChange={(e)=>setName(e.target.value)} />

      <br/><br/>

      <label>Email:</label>
      <input 
      type="text"
      autoComplete="off"
      onChange={(e)=>setEmail(e.target.value)} />

      <br/><br/>

      <label>Phone:</label>
      <input 
      type="text"
      autoComplete="off"
      onChange={(e)=>setPhone(e.target.value)} />

      <br/><br/>

      <label>Subject:</label>
      <input 
      type="text"
      autoComplete="off"
      onChange={(e)=>setSubject(e.target.value)} />

      <br/><br/>

      <label>Password:</label>
      <input 
      type="password"
      autoComplete="new-password"
      onChange={(e)=>setPassword(e.target.value)} />

      <br/><br/>

      <button onClick={registerUser}>Register</button>

    </div>
  )
}