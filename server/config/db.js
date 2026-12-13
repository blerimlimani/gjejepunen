import mongoose from "mongoose";

// Builds the MongoDB link from separate .env values,
// so special characters in the password don't break it.
export function getMongoUri() {
  const { MONGO_USER, MONGO_PASSWORD, MONGO_HOST, MONGO_DB, MONGO_URI } = process.env;

  if (MONGO_USER && MONGO_PASSWORD && MONGO_HOST) {
    const user = encodeURIComponent(MONGO_USER);
    const pass = encodeURIComponent(MONGO_PASSWORD);
    return `mongodb+srv://${user}:${pass}@${MONGO_HOST}/${MONGO_DB || "gjejepunen"}?retryWrites=true&w=majority`;
  }
  return MONGO_URI;
}

export default async function connectDB() {
  try {
    await mongoose.connect(getMongoUri());
    console.log("MongoDB connected");
  } catch (err) {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  }
}
