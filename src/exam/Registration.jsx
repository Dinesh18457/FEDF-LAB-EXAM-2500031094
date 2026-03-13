import React, { useState } from "react";
import "./Registration.css";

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

    setName("")
    setEmail("")
    setPhone("")
    setSubject("")
    setPassword("")
  }

  return(
    <div className="register-container">

      <div className="register-card">

      <h2>Teacher Registration</h2>

      <div className="form-group">
      <label>Name</label>
      <input 
      type="text"
      placeholder="Enter name"
      value={name}
      onChange={(e)=>setName(e.target.value)} />
      </div>

      <div className="form-group">
      <label>Email</label>
      <input 
      type="email"
      autoComplete="off"
      placeholder="Enter email"
      value={email}
      onChange={(e)=>setEmail(e.target.value)} />
      </div>

      <div className="form-group">
      <label>Phone</label>
      <input 
      type="text"
      placeholder="Enter phone"
      value={phone}
      onChange={(e)=>setPhone(e.target.value)} />
      </div>

      <div className="form-group">
      <label>Subject</label>
      <input 
      type="text"
      placeholder="Enter subject"
      value={subject}
      onChange={(e)=>setSubject(e.target.value)} />
      </div>

      <div className="form-group">
      <label>Password</label>
      <input 
      type="password"
      autoComplete="new-password"
      placeholder="Enter password"
      value={password}
      onChange={(e)=>setPassword(e.target.value)} />
      </div>

      <button className="register-btn" onClick={registerUser}>Register</button>

      </div>

    </div>
  )
}