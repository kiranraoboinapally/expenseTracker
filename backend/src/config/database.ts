import { DataSource } from "typeorm";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

const AppDataSource = new DataSource({
  type: "mysql",
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || "3306"),
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  synchronize: process.env.NODE_ENV === "development", // Only sync in development
  logging: process.env.NODE_ENV === "development", // Enable logging in development
  entities: [
    process.env.NODE_ENV === "production"
      ? __dirname + "/../models/*.js" // In production, use compiled .js files
      : __dirname + "/../models/*.ts", // In dev, use .ts files
  ],
  migrations: [],
  subscribers: [],
});

export default AppDataSource;
