import mongoose from "mongoose";

const taskSchema =new mongoose.Schema({
title:{type:String,required:true},
description:{type:String,required:true},
status:{type:String,default:"pending"},
assignedTo: {type:mongoose.Schema.Types.ObjectId, ref:"users", required:true},

},{timestamps:true});
export const Task = mongoose.models.tasks || mongoose.model("tasks", taskSchema);