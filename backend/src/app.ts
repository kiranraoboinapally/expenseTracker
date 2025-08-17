import "reflect-metadata"; 
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/auth";
import expenseRoutes from "./routes/expenses";
import  AppDataSource  from "./config/database"

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect to the database
AppDataSource.initialize()
  .then(() => console.log("Connected to database"))
  .catch((error) => console.log("Database connection error: ", error));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/expenses", expenseRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
