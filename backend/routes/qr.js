
import express from "express";
import QRCode from "qrcode";
import QR from "../models/QR.js";

const router = express.Router();

router.post("/generate", async(req,res)=>{
 const {destination}=req.body;
 const img=await QRCode.toDataURL(destination);
 const qr=await QR.create({destination,qrImage:img});
 res.json(qr);
});

router.get("/all",async(req,res)=>{
 const data=await QR.find();
 res.json(data);
});

export default router;
