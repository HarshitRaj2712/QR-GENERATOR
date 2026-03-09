import mongoose from "mongoose";

const qrSchema = new mongoose.Schema({

  userId: String,
  type: String,
  destination: String,
  qrImage: String,

  scanCount: {
    type: Number,
    default: 0
  },

  createdAt:{
    type:Date,
    default:Date.now
  }

});

export default mongoose.model("QR", qrSchema);