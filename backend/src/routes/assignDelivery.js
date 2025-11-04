import express from "express";
import Order from "../models/Order.js";
import DeliveryBoy from "../models/DeliveryBoy.js";

const assignRouter = express.Router();

// Assign order to delivery boy
assignRouter.post("/assign", async (req, res) => {
  try {
    const { orderId, deliveryBoyId } = req.body;

    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ message: "Order not found" });

    const rider = await DeliveryBoy.findById(deliveryBoyId);
    if (!rider) return res.status(404).json({ message: "Delivery boy not found" });

    // Assign order
    order.status = "out-for-delivery";
    order.deliveryBoyId = rider._id;
    await order.save();

    // Add order to rider's list
    rider.assignedOrders.push(order._id);
    await rider.save();

    res.json({ message: "Order assigned successfully ✅", order });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

export default assignRouter;
