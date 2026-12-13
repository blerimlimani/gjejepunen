import mongoose from "mongoose";
import dotenv from "dotenv";
import { readFileSync } from "fs";
import Job from "./models/Job.js";
import User from "./models/User.js";
import Application from "./models/Application.js";
import { getMongoUri } from "./config/db.js";

dotenv.config();

const jobs = JSON.parse(
  readFileSync(new URL("./data/jobs.json", import.meta.url), "utf-8")
);

// A demo employer account, so you can log in and edit the sample jobs
const DEMO_EMAIL = "demo@gjejepunen.com";
const DEMO_PASSWORD = "demo1234";

async function seed() {
  await mongoose.connect(getMongoUri());

  let demo = await User.findOne({ email: DEMO_EMAIL });
  if (!demo) {
    demo = await User.create({
      name: "Demo Company",
      email: DEMO_EMAIL,
      password: DEMO_PASSWORD,
      role: "employer",
    });
  }

  await Application.deleteMany(); // old applications point to old jobs
  await Job.deleteMany(); // start clean (users are kept)
  const data = jobs.map(({ id, ...rest }) => ({ ...rest, postedBy: demo._id }));
  await Job.insertMany(data);

  console.log(`${data.length} jobs added to the database`);
  console.log(`Demo employer: ${DEMO_EMAIL} / ${DEMO_PASSWORD}`);
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error("Seed error:", err.message);
  process.exit(1);
});
