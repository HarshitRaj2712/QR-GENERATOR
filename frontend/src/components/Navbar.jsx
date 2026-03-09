import React from "react";
export default function Navbar(){

  const token = localStorage.getItem("token");

  const logout = () =>{
    localStorage.removeItem("token");
    window.location.reload();
  }

  return(

    <div className="navbar">

      <h2>QR Generator</h2>

      {token && (
        <button onClick={logout} style={{width:"100px"}}>
          Logout
        </button>
      )}

    </div>

  )
}