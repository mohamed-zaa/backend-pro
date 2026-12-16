
import express from 'express';
import helmet from 'helmet';


import mongoose from 'mongoose';
import cors from 'cors';
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './utils/swagger.js';
import authRoutes from './routes/auth.js';
import dotenv from 'dotenv';
import morgan from 'morgan';
import { logger } from './middleware/logger.js';
import { errorHandler } from './middleware/errorHandler.js';
import rateLimit from 'express-rate-limit';


import userRoutes from './routes/users.js';
import postRoutes from './routes/posts.js';
import bookRoutes from './routes/books.js';
import adminRoutes from './routes/admin.js';
import uploadRoutes from './routes/upload.js';
import taskRoutes from './routes/tasks.js';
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

app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
// Routes
app.get('/', (req, res) => {
  res.send('Hello Express');
});
app.use(limiter);
app.use('/users', userRoutes);
app.use('/posts', postRoutes);
app.use('/books', bookRoutes);
app.use('/auth', authRoutes);
app.use('/admin', adminRoutes);
app.use('/upload', uploadRoutes);
app.use('/tasks', tasksRoutes);
console.log('UPLOAD ROUTE REGISTERED');


// Last route
app.use(notFound);
app.use(errorHandler);


// MongoDB
mongoose.connect(process.env.MONGO_URI_DEV)
  .then(() => console.log('✅ MongoDB connected'))
  .catch((err) => console.log('❌ Connection error:', err));

// Server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
