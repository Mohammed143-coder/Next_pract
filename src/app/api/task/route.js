import { connectDb } from "@/lib/db";
import { Task } from "@/models/Task";
import { NextResponse } from "next/server";

connectDb();
export const GET = async (req) => {
  try {
    const taskId = new URL(req.url).searchParams.get("taskId");
    if (taskId) {
      const task = await Task.findById(taskId);
      return NextResponse.json({
        message: "Task fetched successfully",
        data: task,
      });
    }
    const tasks = await Task.find();
    return NextResponse.json({
      message: "Tasks fetched successfully",
      data: tasks,
    });
  } catch (error) {
    return NextResponse.json({
      message: "Error fetching tasks",
      error: error.message,
    });
  }
};
export const POST = async (req) => {
  try {
    const { title, description, status, assignedTo } = await req.json();
    const task = new Task({ title, description, status, assignedTo });
    const newTask = await task.save();
    return NextResponse.json({
      message: "Task created successfully",
      data: newTask,
    });
  } catch (error) {
    return NextResponse.json({
      message: "Error creating task",
      error: error.message,
    },{ status: 400 });
  }
};
export const PUT = async (req) => {
  try {
    const taskId = new URL(req.url).searchParams.get("taskId");
    const { title, description, status, assignedTo } = await req.json();
    const task = await Task.findByIdAndUpdate(
      taskId,
      { title, description, status, assignedTo },
      { new: true }
    );
    return NextResponse.json({
      message: "Task updated successfully",
      data: task,
    });
  } catch (error) {
    return NextResponse.json({
      message: "Error updating task",
      error: error.message,
    });
  }
};
