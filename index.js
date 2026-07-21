import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
connectDB();
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);


app.get("/", (req, res) => {
  res.send(new Date().toString());
}); 
app.get("/moeed-data", (req, res) => {
  res.json( [
    { name1: "Abdul Moeed",
     age1: 15,
    email1: "moeed#123@gmail.com" }
  ]);
});

const port = process.env.PORT || 1000;
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});


