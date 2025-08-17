// src/app.ts

import express from 'express';
import authRoutes from './routes/authRoutes';  // Import auth routes
import bodyParser from 'body-parser';

const app = express();

// Middleware to parse JSON
app.use(bodyParser.json());

// Use authRoutes for handling login requests
app.use('/api/users', authRoutes);

// Your other routes go here...

export default app;
