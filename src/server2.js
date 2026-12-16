
import express from 'express';
import helmet from 'helmet';
import mongoose from 'mongoose';
import cors from 'cors';
import swaggerUi from 'swagger-ui-express';
import dotenv from 'dotenv';
import morgan from 'morgan';

import { swaggerSpec } from './utils/swagger.js';

import authRoutes from './routes/auth.js';
import userRoutes from './routes/users.js';
import postRoutes from './routes/posts.js';
import bookRoutes from './routes/books.js';
import adminRoutes from './routes/admin.js';
import uploadRoutes from './routes/upload.js';
import taskRoutes from './routes/tasks.js';
import transactionRoutes from './routes/transactions.js';
import categoryRoutes from './routes/categories.js';

import { logger } from './middleware/logger.js';
import { errorHandler } from './middleware/errorHandler.js';
import { notFound } from './middleware/notfound.js';
import { limiter } from './middleware/rateLimiter.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));
app.use(logger);
app.use('/categories', categoryRoutes);

// Swagger
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Home
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Personal Finance Tracker API is running'
  });
});

// Rate Limiter
app.use(limiter);

// Routes
app.use('/users', userRoutes);
app.use('/posts', postRoutes);
app.use('/books', bookRoutes);
app.use('/auth', authRoutes);
app.use('/admin', adminRoutes);
app.use('/upload', uploadRoutes);
app.use('/tasks', taskRoutes);
app.use('/transactions', transactionRoutes);

// 404
app.use(notFound);

// Global Error Handler
app.use(errorHandler);

// Start Server
const startServer = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI_DEV);

    console.log(' ✅MongoDB connected successfully');

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error('Server startup failed:', error.message);
    process.exit(1);
  }
};

startServer();
