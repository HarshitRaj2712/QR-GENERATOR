// import { useState } from "react";
import axios from "axios";
import React, { useState } from "react";
export default function Signup(){

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const signup = async ()=>{

    await axios.post(
      "http://localhost:5000/api/auth/signup",
      {email,password}
    );

    alert("Signup successful");
  }

  return(

    <div className="container">

      <h2>Signup</h2>

      <input
        placeholder="Email"
        onChange={(e)=>setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e)=>setPassword(e.target.value)}
      />

      <button onClick={signup}>
        Signup
      </button>

    </div>

  )
}