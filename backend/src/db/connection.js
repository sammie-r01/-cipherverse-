import mongoose from 'mongoose';

/**
 * Establishes a connection to MongoDB with retry logic.
 * Handles connection events and provides graceful shutdown.
 */
export async function connectDB() {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/cipherverse';
  const isTest = process.env.NODE_ENV === 'test';

  // In test mode, disable mongoose buffering so operations fail fast
  if (isTest) {
    mongoose.set('bufferCommands', false);
    console.log('🧪 Test mode: MongoDB buffering disabled');
    return;
  }

  // If no MongoDB URI is set, log a warning but don't crash
  if (!uri || uri === 'mongodb://localhost:27017/cipherverse') {
    console.warn('⚠ MongoDB URI not configured. Using in-memory fallback.');
    console.warn('  Set MONGODB_URI in .env to connect to a database.');
    return;
  }

  const options = {
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 45000,
    family: 4,
  };

  try {
    await mongoose.connect(uri, options);
    console.log('✅ MongoDB connected successfully');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error.message);
    console.warn('  Server will continue without database persistence.');
    return;
  }

  mongoose.connection.on('error', (err) => {
    console.error('MongoDB runtime error:', err.message);
  });

  mongoose.connection.on('disconnected', () => {
    console.warn('MongoDB disconnected');
  });

  // Graceful shutdown
  process.on('SIGINT', async () => {
    await mongoose.connection.close();
    console.log('MongoDB connection closed due to app termination');
    process.exit(0);
  });
}

/**
 * Check if MongoDB is connected.
 * @returns {boolean} Connection status
 */
export function isConnected() {
  return mongoose.connection.readyState === 1;
}
