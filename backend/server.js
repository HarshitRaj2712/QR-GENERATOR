
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.js";
import qrRoutes from "./routes/qr.js";

dotenv.config();
const app = express();

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/qrify")
.then(()=>console.log("MongoDB connected"))
.catch(err=>console.log(err));

app.use("/api/auth", authRoutes);
app.use("/api/qr", qrRoutes);

app.get("/r/:id", async (req,res)=>{

  const qr = await QR.findById(req.params.id);

  if(!qr){
    return res.status(404).send("QR not found");
  }

  qr.scanCount++;

  await qr.save();

  res.redirect(qr.destination);

});

app.listen(5000,()=>console.log("Server running on 5000"));
