import { DataSource } from "typeorm";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

const AppDataSource = new DataSource({
  type: "mysql", // or "postgres"
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || "3306"),
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  synchronize: true, // Automatically syncs models with database (for dev)
  logging: true, // Enable SQL logging in development
  entities: [
    __dirname + "/../models/*.ts", // Path to your models
  ],
  migrations: [],
  subscribers: [],
});

export default AppDataSource;
