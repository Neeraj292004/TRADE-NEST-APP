import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  balance: { type: Number, default: 100000 }, // 100,000 virtual balance
}, { timestamps: true });

export default mongoose.model("User", userSchema);
