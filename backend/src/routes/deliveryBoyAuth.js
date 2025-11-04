import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import DeliveryBoy from "../models/DeliveryBoy.js";

const deliveryBoyAuth = express.Router();

// Register Delivery Boy
deliveryBoyAuth.post("/register", async (req, res) => {
  try {
    const { name, phone, password } = req.body;

    const exist = await DeliveryBoy.findOne({ phone });
    if (exist) return res.status(400).json({ message: "Phone already exists" });

    const hash = await bcrypt.hash(password, 10);

    const deliveryBoy = await DeliveryBoy.create({
      name,
      phone,
      password: hash
    });

    res.json({ message: "Delivery Boy Registered ✅", deliveryBoy });
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
});

// Login Delivery Boy
deliveryBoyAuth.post("/login", async (req, res) => {
  try {
    const { phone, password } = req.body;

    const deliveryBoy = await DeliveryBoy.findOne({ phone });
    if (!deliveryBoy)
      return res.status(400).json({ message: "Invalid Phone or Password" });

    const match = await bcrypt.compare(password, deliveryBoy.password);
    if (!match)
      return res.status(400).json({ message: "Invalid Phone or Password" });

    const token = jwt.sign(
      { id: deliveryBoy._id, role: "deliveryBoy" },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      message: "Login Successful ✅",
      token,
      deliveryBoy
    });
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
});

export default deliveryBoyAuth;
