import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import React from "react";

export default function App(){

  const token = localStorage.getItem("token");

  return(

    <div>

      <Navbar/>

      {token ? (
        <Dashboard/>
      ):(
        <>
          <Login/>
          <Signup/>
        </>
      )}

    </div>

  )
}