


import path from 'path';
import { fileURLToPath } from 'url';


import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import swaggerUi from 'swagger-ui-express';
import dotenv from 'dotenv';
import morgan from 'morgan';
import dns from 'node:dns';

dns.setServers(['8.8.8.8', '8.8.4.4']);

import connectDB from './config/db.js';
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
app.use(helmet({
  origin: ["http://localhost:5000","https://modev.com"]
}));
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));
app.use(logger);

// Swagger
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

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
app.use('/api/users', userRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/books', bookRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/categories', categoryRoutes);


// Server fronted in Production

if (process.env.NODE_ENV === "production") {

    const __dirname = path.dirname(fileURLToPath(import.meta.url));

    app.use(express.static(path.join(__dirname, '../frontend/dist')));

    // Serve the frontend app

    app.get(/.*/, (req, res) => {
        res.send(path.join(__dirname, '..', 'frontend', 'dist', 'index.html'));
    })
}




// 404
app.use(notFound);

// Global Error Handler
app.use(errorHandler);

// Start Server
const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(` ✅ Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error('Server startup failed:', error.message);
    process.exit(1);
  }
};

startServer();
