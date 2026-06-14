import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import { connectDB } from './src/db/connection.js';
import cipherRoutes from './src/routes/cipher.js';
import { errorHandler, notFoundHandler } from './src/middleware/errorHandler.js';

const app = express();
const PORT = process.env.PORT || 5000;
const NODE_ENV = process.env.NODE_ENV || 'development';

// Security middleware
app.use(helmet());
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

// Rate limiting
const limiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS, 10) || 15 * 60 * 1000,
  max: parseInt(process.env.RATE_LIMIT_MAX, 10) || 100,
  message: {
    success: false,
    error: 'Too many requests, please try again later.',
  },
  standardHeaders: true,
  legacyHeaders: false,
});
app.use('/api/', limiter);

// Body parsing
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// Logging
if (NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'CipherVerse API is running',
    timestamp: new Date().toISOString(),
    environment: NODE_ENV,
  });
});

// Routes
app.use('/api/cipher', cipherRoutes);

// Error handling
app.use(notFoundHandler);
app.use(errorHandler);

// Only start the server when this file is run directly (not when imported for testing)
const isRunningDirectly = process.argv[1] && (process.argv[1].endsWith('server.js') || process.argv[1].endsWith('server'));

if (isRunningDirectly) {
  const startServer = async () => {
    try {
      await connectDB();
      app.listen(PORT, () => {
        console.log(`\n🚀 CipherVerse API server started`);
        console.log(`   Environment: ${NODE_ENV}`);
        console.log(`   Port:        ${PORT}`);
        console.log(`   URL:         http://localhost:${PORT}`);
        console.log(`   Health:      http://localhost:${PORT}/api/health\n`);
      });
    } catch (error) {
      console.error('Failed to start server:', error.message);
      process.exit(1);
    }
  };

  startServer();
}

export default app;
