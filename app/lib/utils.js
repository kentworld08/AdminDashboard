import mongoose from "mongoose";

const connection = {};

export const connectToDB = async () => {
  if (connection.isConnected) {
    console.log("=> Using existing database connection");
    return;
  }

  if (mongoose.connections.length > 0) {
    connection.isConnected = mongoose.connections[0].readyState;
    if (connection.isConnected === 1) {
      console.log("=> Using previous mongoose connection");
      return;
    }
  }

  try {
    const db = await mongoose.connect(process.env.MONGO);
    connection.isConnected = db.connections[0].readyState;
    console.log("=> New database connection established");
  } catch (error) {
    console.error("Error connecting to DB", error);
    throw error;
  }
};
