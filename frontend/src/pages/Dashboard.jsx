import React, { useState } from "react";
import axios from "axios";

export default function Dashboard(){

  const [url, setUrl] = useState("");
  const [qr, setQr] = useState("");

  const generateQR = async () => {

    try{

      const res = await axios.post(
        "http://localhost:5000/api/qr/generate",
        {
          destination: url,
          type: "url"
        },
        {
          headers:{
            Authorization: localStorage.getItem("token")
          }
        }
      );

      setQr(res.data.qrImage);

    }catch(err){
      alert("QR generation failed");
    }

  };

  return(

    <div className="container">

      <h2>Generate QR</h2>

      <input
        placeholder="Enter URL"
        value={url}
        onChange={(e)=>setUrl(e.target.value)}
      />

      <button onClick={generateQR}>
        Generate QR
      </button>

      {qr && (
        <div className="qr">
          <img src={qr} width="200"/>
        </div>
      )}

      {qr && (
  <div className="qr">

    <img src={qr.qrImage} width="200"/>

    <p>Scans: {qr.scanCount}</p>

  </div>
)}

    </div>

  );
}