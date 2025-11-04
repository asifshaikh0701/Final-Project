import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import wishlistRoutes from "./routes/wishlistRoutes.js";
import orderOtpRouter from "./routes/orderOtp.js";
import deliveryBoyAuth from "./routes/deliveryBoyAuth.js";
import assignRouter from "./routes/assignDelivery.js";
import deliveryOrdersRouter from "./routes/deliveryOrders.js";


dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/orders", orderOtpRouter); // ✅ OTP delivery routes
app.use("/api/cart", cartRoutes);
app.use("/api/wishlist", wishlistRoutes);
app.use("/api/deliveryboy", deliveryBoyAuth); // ✅ Delivery
app.use("/api/assign", assignRouter); // ✅ Assign delivery routes
app.use("/api/deliveryboy", deliveryOrdersRouter); // ✅ Delivery boy orders routes

app.get("/", (req, res) => res.send("API running ✅"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));

export default app;
