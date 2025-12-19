import mongoose from "mongoose";

const OrdersSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  qty: {
    type: Number,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  mode: {
    type: String,
    required: true, // BUY / SELL
  },
});

// Schema ➜ Model
const Orders = mongoose.model("Order", OrdersSchema);

export default Orders;
