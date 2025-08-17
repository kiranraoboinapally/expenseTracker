import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import userRoutes from './routes/userRoutes';
import expenseRoutes from './routes/expenseRoutes';
import AppDataSource from './config/typeorm.config';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/users', userRoutes);
app.use('/api/expenses', expenseRoutes);

// Start the server
const startServer = async () => {
  try {
    await AppDataSource.initialize();
    console.log('Database connected');
    app.listen(process.env.PORT || 5000, () => {
      console.log(`Server running on port ${process.env.PORT || 5000}`);
    });
  } catch (error) {
    console.error('Error connecting to the database', error);
  }
};

startServer();
