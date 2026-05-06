import mongoose, { Mongoose } from "mongoose";

const MONGODB_URI = process.env.MONGODB_STRING;

if (!MONGODB_URI) {
  throw new Error("Please define MONGODB_STRING in .env.local");
}

type MongooseCache = {
  conn: Mongoose | null;
  promise: Promise<Mongoose> | null;
};

// Extend global type (important fix)
declare global {
  // eslint-disable-next-line no-var
  var mongoose: MongooseCache | undefined;
}

const cached: MongooseCache = global.mongoose ?? {
  conn: null,
  promise: null,
};

const connectDB = async () => {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI).then((m) => m);
  }

  cached.conn = await cached.promise;
  global.mongoose = cached;

  return cached.conn;
};

export default connectDB;