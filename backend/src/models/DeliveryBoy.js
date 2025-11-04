import mongoose from "mongoose";

const deliveryBoySchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, default: "deliveryBoy" },
    assignedOrders: [{ type: mongoose.Schema.Types.ObjectId, ref: "Order" }]
  },
  { timestamps: true }
);

const DeliveryBoy =
  mongoose.models.DeliveryBoy ||
  mongoose.model("DeliveryBoy", deliveryBoySchema);

export default DeliveryBoy;
