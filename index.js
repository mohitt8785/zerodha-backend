import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/connectDB.js"

import HoldingsModel from "./Models/HoldingsModel.js";
import PositionsModel from "./Models/PositionsModel.js";
import OrderModel from "./Models/OrdersModel.js";

import authRoutes from "./Routes/authRoutes.js";


import marketRoutes from "./Routes/marketRoutes.js";




dotenv.config();

const app = express();

// middleware
app.use(express.json());
app.use(cors());

// DB
connectDB();

// ===== ROUTES =====

// AUTH ROUTES
app.use("/api/auth", authRoutes);


app.use("/api/market", marketRoutes);

// Holdings
app.get("/allHoldings", async (req, res) => {
  const allHoldings = await HoldingsModel.find({});
  res.json(allHoldings);
});

// Positions
app.get("/allPositions", async (req, res) => {
  const allPositions = await PositionsModel.find({});
  res.json(allPositions);
});




// Orders
app.post("/newOrder", async (req, res) => {
  const newOrder = new OrderModel({
    name: req.body.name,
    qty: req.body.qty,
    price: req.body.price,
    mode: req.body.mode,
  });

  await newOrder.save();
  res.status(201).json({ message: "Order Saved" });
});

// SERVER
app.listen(process.env.PORT, () => {
  console.log(`✅ Server running on port ${process.env.PORT}`);
});
