import mongoose from "mongoose";

const portfolioSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  type: { type: String, enum: ["stock", "crypto"], required: true },
  symbol: { type: String, required: true },
  quantity: { type: Number, required: true, default: 0 },
  averagePrice: { type: Number, required: true },
}, { timestamps: true });

portfolioSchema.index({ user: 1, symbol: 1, type: 1 }, { unique: true });

export default mongoose.model("Portfolio", portfolioSchema);
