import express from "express";
import crypto from "crypto";
import Order from "../models/Order.js";
import { sendViaSms, sendViaWhatsApp, sendViaCall } from "../utils/sendOtp.js";

const orderOtpRouter = express.Router();

function generateOtp() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// ✅ Generate OTP
orderOtpRouter.post("/:orderId/generate-otp", async (req, res) => {
  try {
    const { orderId } = req.params;
    const { channel = "sms" } = req.query;

    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ message: "Order not found" });

    const otp = generateOtp();
    const otpHash = crypto.createHash("sha256").update(otp).digest("hex");

    order.otp = otpHash;
    order.otpExpires = new Date(Date.now() + 10 * 60 * 1000);
    order.status = "out-for-delivery";
    await order.save();

    if (channel === "whatsapp") {
      await sendViaWhatsApp(order.phone, `Your AgroConnect delivery OTP is ${otp}`);
    } else if (channel === "call") {
      await sendViaCall(order.phone, otp);
    } else {
      await sendViaSms(order.phone, `Your AgroConnect delivery OTP is ${otp}`);
    }

    res.json({ message: "OTP sent ✅" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
});

// ✅ Verify OTP
orderOtpRouter.post("/:orderId/verify-otp", async (req, res) => {
  try {
    const { orderId } = req.params;
    const { otp } = req.body;

    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ message: "Order not found" });

    const otpHash = crypto.createHash("sha256").update(otp).digest("hex");

    if (otpHash !== order.otp) {
      return res.status(400).json({ message: "Invalid OTP ❌" });
    }

    order.otp = undefined;
    order.otpExpires = undefined;
    order.otpVerified = true;
    order.status = "delivered";
    await order.save();

    res.json({ message: "Order delivered successfully ✅" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
});

export default orderOtpRouter;
