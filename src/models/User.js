import mongoose from "mongoose";
const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, default: "new_user" },
  },
  {
    timestamps: true,
  }
);
export const User = mongoose.models.users || mongoose.model("users", userSchema);
