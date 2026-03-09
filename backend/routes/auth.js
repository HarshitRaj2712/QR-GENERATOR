import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Userqr from "../models/Userqr.js";

const router = express.Router();

router.post("/signup", async (req, res) => {
  const { email, password } = req.body;

  const hash = await bcrypt.hash(password, 10);
  const user = await Userqr.create({ email, password: hash });

  res.json(user);
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await Userqr.findOne({ email });
  if (!user) return res.status(400).json({ msg: "User not found" });

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(400).json({ msg: "Wrong password" });

  const token = jwt.sign({ id: user._id }, "secret123");

  res.json({ token });
});

export default router;