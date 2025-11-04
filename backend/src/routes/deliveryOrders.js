import express from "express";
import DeliveryBoy from "../models/DeliveryBoy.js";
import Order from "../models/Order.js";
import jwt from "jsonwebtoken";

const deliveryOrdersRouter = express.Router();

// Middleware to verify Delivery Boy token
function deliveryAuth(req, res, next) {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ message: "No token" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.role !== "deliveryBoy")
      return res.status(403).json({ message: "Access denied" });

    req.deliveryBoyId = decoded.id;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
}

// Get assigned orders
deliveryOrdersRouter.get("/orders", deliveryAuth, async (req, res) => {
  try {
    const deliveryBoy = await DeliveryBoy.findById(req.deliveryBoyId).populate({
      path: "assignedOrders",
      model: Order
    });

    res.json({
      orders: deliveryBoy.assignedOrders
    });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

export default deliveryOrdersRouter;
