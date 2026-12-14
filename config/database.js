
const mongoose = require("mongoose");
const logger = require("./logger");

const connectDB = async () => {
  const mongoURI = process.env.MONGODB_URI;

  if (!mongoURI || !/^mongodb(\+srv)?:\/\//.test(mongoURI)) {
    throw new Error(
      "MONGODB_URI is missing or does not start with mongodb:// or mongodb+srv://"
    );
  }

  if (mongoose.connection.readyState === 1) {
    return mongoose;
  }

  if (mongoose.connection.readyState === 2) {
    return mongoose.connection.asPromise();
  }

  try {
    await mongoose.connect(mongoURI);
    logger.info("MongoDB connected successfully");
    return mongoose;
  } catch (error) {
    logger.error(`MongoDB connection error: ${error.message}`);
    throw error;
  }
};

module.exports = connectDB;
