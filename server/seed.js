import mongoose from "mongoose";
import dotenv from "dotenv";
import { readFileSync } from "fs";
import Job from "./models/Job.js";
import { getMongoUri } from "./config/db.js";

dotenv.config();

const jobs = JSON.parse(
  readFileSync(new URL("./data/jobs.json", import.meta.url), "utf-8")
);

async function seed() {
  await mongoose.connect(getMongoUri());
  await Job.deleteMany(); // start clean
  const data = jobs.map(({ id, ...rest }) => rest); // MongoDB makes its own _id
  await Job.insertMany(data);
  console.log(`${data.length} jobs added to the database`);
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error("Seed error:", err.message);
  process.exit(1);
});
