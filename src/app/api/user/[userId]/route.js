import { connectDb } from "@/lib/db";
import { Task } from "@/models/Task";
import { NextResponse } from "next/server";

connectDb();
export const GET = async (req, { params }) => {
  try {
    const { userId } = params;
  const tasks = await Task.find({ assignedTo: userId });
  return NextResponse.json({
    message: "User Tasks fetched successfully",
    data: tasks,
  });
  } catch (error) {
    return NextResponse.json({
      message: "Error fetching tasks",
      error: error.message,
    });
  }
};
