import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

import userRouter from './routes/user.router.js'
import taskRouter from './routes/task.router.js'

dotenv.config();

const app = express();

const PORT = process.env.PORT || 4000

app.use(express.json());
app.use(cors());

app.use("/user", userRouter);
app.use("/tasks", taskRouter);

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
