const mongoose = require('mongoose');
const logger = require('./logger');

// Critical on Workers: never queue queries forever
mongoose.set('bufferCommands', false);
mongoose.set('bufferTimeoutMS', 0);

let connecting = null;

const connectDB = async () => {
  const mongoURI = process.env.MONGODB_URI;

  if (!mongoURI || !/^mongodb(\+srv)?:\/\//.test(mongoURI)) {
    throw new Error(
      'MONGODB_URI is missing or does not start with mongodb:// or mongodb+srv://'
    );
  }

  // Already connected
  if (mongoose.connection.readyState === 1) {
    return mongoose;
  }

  // Connect in progress
  if (connecting) {
    return connecting;
  }

  connecting = mongoose
    .connect(mongoURI, {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 15000,
      connectTimeoutMS: 10000,
      maxPoolSize: 1, // Workers: small pool
      minPoolSize: 0
    })
    .then((m) => {
      logger.info('MongoDB connected successfully');
      return m;
    })
    .catch((error) => {
      logger.error(`MongoDB connection error: ${error.message}`);
      throw error;
    })
    .finally(() => {
      connecting = null;
    });

  return connecting;
};

module.exports = connectDB;