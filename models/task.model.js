import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
    title: String,
    description: String,
    dueDate: Date,

    priority: {
        type: String,
        enum: ["High", "Medium", "Low"],
        default: "Medium"
    },
    status: {
        type: String,
        enum: ["Pending", "Completed"],
        default: "Pending"
    },
    assignedTo: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "User"
    }
}, { timestamps: true });

export default mongoose.model("Task", taskSchema)  