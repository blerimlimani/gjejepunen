import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    company: { type: String, required: true, trim: true },
    city: { type: String, required: true },
    category: { type: String, required: true },
    type: {
      type: String,
      enum: ["Full-time", "Part-time", "Remote", "Internship"],
      default: "Full-time",
    },
    salary: { type: String, default: "Negotiable" },
    description: { type: String, required: true },
    requirements: [String],
    postedAt: { type: Date, default: Date.now },
    // The employer who posted this job
    postedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

export default mongoose.model("Job", jobSchema);
