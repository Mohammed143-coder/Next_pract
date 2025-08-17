import { connectDb } from "@/lib/db";
import { User } from "@/models/User";
import { NextResponse } from "next/server";

// Connect to the database

connectDb()
export async function GET(req) {
  
  try {
    const userId = new URL(req.url).searchParams.get("userId");
    if (userId) {
      const user = await User.findById(userId);
      return NextResponse.json({
        message: "User fetched successfully",
        data: user,
      });
    }
    const users = await User.find();
    return NextResponse.json({
      message: "Users fetched successfully",
      data: users,
    });
  } catch (error) {
    return NextResponse.json({
      message: "Error fetching users",
      error: error.message,
    });
  }
};
export async function POST(req) {
  
  try {
    const { name, email, password, role } = await req.json();
    const user = new User({ name, email, password, role });
    const newUser = await user.save();
    return NextResponse.json({
      message: "User created successfully",
      data: newUser,
    });
  } catch (error) {
    return NextResponse.json({
      message: "Error creating user",
      error: error.message,
    });
  }
};
