import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import 'express-async-errors';
import { Server } from 'socket.io';
import { createServer } from 'http';
import dotenv from 'dotenv';

// Import routes
import authRoutes from './routes/authRoutes.js';
import farmerRoutes from './routes/farmerRoutes.js';
import postRoutes from './routes/postRoutes.js';
import blockchainRoutes from './routes/blockchainRoutes.js';

// Import middleware
import errorHandler from './middleware/errorHandler.js';
import authMiddleware from './middleware/authMiddleware.js';

// Load environment variables
dotenv.config();

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
  },
});

// === MIDDLEWARE ===
app.use(helmet()); // Security headers
app.use(cors()); // CORS
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Rate limiting
const limiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000,
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100,
  message: 'Too many requests, please try again later.',
});
app.use(limiter);

// === DATABASE SETUP ===
mongoose
  .connect(process.env.MONGO_URI || 'mongodb://localhost:27017/agrolink', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log('✅ MongoDB Connected'))
  .catch((err) => console.error('❌ MongoDB Connection Error:', err));

// === ROUTES ===
app.use('/api/auth', authRoutes);
app.use('/api/farmer', farmerRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/blockchain', blockchainRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'AgroLink Backend is Running!' });
});

// === WEBSOCKET SETUP ===
io.on('connection', (socket) => {
  console.log('New user connected:', socket.id);

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });

  // Notify when new post is created
  socket.on('newPost', (data) => {
    io.emit('postCreated', data);
  });

  // Notify when post is liked
  socket.on('postLiked', (data) => {
    io.emit('postLiked', data);
  });

  // Notify when comment is added
  socket.on('commentAdded', (data) => {
    io.emit('commentAdded', data);
  });

  // Contact request notification
  socket.on('contactRequest', (data) => {
    io.emit('contactRequest', data);
  });
});

// === ERROR HANDLING ===
app.use(errorHandler);

// === SERVER STARTUP ===
const PORT = process.env.PORT || 5000;
httpServer.listen(PORT, () => {
  console.log(`🚀 AgroLink Backend running on port ${PORT}`);
  console.log(`📡 WebSocket server ready`);
});

export default app;
export { io };
