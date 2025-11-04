import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const DeliveryLogin = () => {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/deliveryboy/login", {
        phone,
        password,
      });

      if (res.data?.token && res.data?.deliveryBoy) {
        localStorage.setItem("deliveryToken", res.data.token);
        localStorage.setItem("deliveryBoy", JSON.stringify(res.data.deliveryBoy));

        toast.success("Login successful ✅");
        navigate("/delivery/orders");
      } else {
        toast.error("Invalid response from server ❌");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed ❌");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-green-50">
      <div className="bg-white shadow-lg p-8 rounded-2xl w-full max-w-sm">
        <h2 className="text-2xl font-semibold text-center mb-6">
          Delivery Boy Login
        </h2>

        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Enter phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="border border-gray-300 w-full p-2 rounded mb-4"
            required
          />
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border border-gray-300 w-full p-2 rounded mb-4"
            required
          />

          <button
            type="submit"
            className="bg-green-600 hover:bg-green-700 text-white w-full py-2 rounded transition"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default DeliveryLogin;
