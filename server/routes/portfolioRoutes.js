import express from "express";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import Portfolio from "../models/Portfolio.js";

const router = express.Router();

const authMiddleware = async (req, res, next) => {
  const token = req.header("Authorization")?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "No token" });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "secret");
    req.user = await User.findById(decoded.id);
    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid token" });
  }
};

router.get("/", authMiddleware, async (req, res) => {
  try {
    const portfolio = await Portfolio.find({ user: req.user._id });
    res.json(portfolio);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

router.post("/buy", authMiddleware, async (req, res) => {
  const { symbol, type, quantity, price } = req.body;
  const totalCost = quantity * price;

  if (req.user.balance < totalCost) {
    return res.status(400).json({ message: "Insufficient balance" });
  }

  try {
    req.user.balance -= totalCost;
    await req.user.save();

    let asset = await Portfolio.findOne({ user: req.user._id, symbol, type });
    if (asset) {
      const totalValue = (asset.quantity * asset.averagePrice) + totalCost;
      asset.quantity += quantity;
      asset.averagePrice = totalValue / asset.quantity;
      await asset.save();
    } else {
      asset = new Portfolio({
        user: req.user._id,
        type,
        symbol,
        quantity,
        averagePrice: price
      });
      await asset.save();
    }
    
    res.json({ message: "Purchase successful", balance: req.user.balance, asset });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

router.post("/sell", authMiddleware, async (req, res) => {
  const { symbol, type, quantity, price } = req.body;

  try {
    let asset = await Portfolio.findOne({ user: req.user._id, symbol, type });
    if (!asset || asset.quantity < quantity) {
      return res.status(400).json({ message: "Insufficient asset quantity" });
    }

    const totalRevenue = quantity * price;
    req.user.balance += totalRevenue;
    await req.user.save();

    asset.quantity -= quantity;
    if (asset.quantity === 0) {
      await Portfolio.deleteOne({ _id: asset._id });
    } else {
      await asset.save();
    }

    res.json({ message: "Sale successful", balance: req.user.balance, asset });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
