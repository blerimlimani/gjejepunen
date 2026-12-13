import { Router } from "express";
import mongoose from "mongoose";
import Job from "../models/Job.js";
import Application from "../models/Application.js";
import { protect, allowRoles } from "../middleware/auth.js";

const router = Router();

// Escape special characters so the search text is safe in a regex
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Only these fields can be sent by the client
const pickJobFields = (body) => {
  const { title, company, city, category, type, salary, description, requirements } = body;
  return { title, company, city, category, type, salary, description, requirements };
};

// Finds a job and checks that the logged-in employer owns it
async function findOwnJob(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    res.status(404).json({ message: "Job not found" });
    return null;
  }
  const job = await Job.findById(req.params.id);
  if (!job) {
    res.status(404).json({ message: "Job not found" });
    return null;
  }
  if (!job.postedBy || !job.postedBy.equals(req.user._id)) {
    res.status(403).json({ message: "You can only change your own jobs" });
    return null;
  }
  return job;
}

// READ ALL (public)  ->  GET /api/jobs?search=&city=&category=&type=
router.get("/", async (req, res) => {
  try {
    const { search, city, category, type } = req.query;
    const filter = {};

    if (search) {
      const regex = new RegExp(escapeRegex(search), "i");
      filter.$or = [{ title: regex }, { company: regex }];
    }
    if (city) filter.city = city;
    if (category) filter.category = category;
    if (type) filter.type = type;

    const jobs = await Job.find(filter).sort({ postedAt: -1 });
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// MY JOBS (employer)  ->  GET /api/jobs/mine
// (must be above "/:id", otherwise "mine" would be read as an id)
router.get("/mine", protect, allowRoles("employer"), async (req, res) => {
  try {
    const jobs = await Job.find({ postedBy: req.user._id }).sort({ postedAt: -1 }).lean();

    // Count applicants for each job
    const counts = await Application.aggregate([
      { $match: { job: { $in: jobs.map((j) => j._id) } } },
      { $group: { _id: "$job", count: { $sum: 1 } } },
    ]);
    const countByJob = Object.fromEntries(counts.map((c) => [c._id.toString(), c.count]));

    res.json(jobs.map((j) => ({ ...j, applicationsCount: countByJob[j._id.toString()] || 0 })));
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// READ ONE (public)  ->  GET /api/jobs/:id
router.get("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({ message: "Job not found" });
    }
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found" });
    res.json(job);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// CREATE (employer)  ->  POST /api/jobs
router.post("/", protect, allowRoles("employer"), async (req, res) => {
  try {
    const job = await Job.create({ ...pickJobFields(req.body), postedBy: req.user._id });
    res.status(201).json(job);
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({ message: err.message });
    }
    res.status(500).json({ message: "Server error" });
  }
});

// UPDATE (owner only)  ->  PUT /api/jobs/:id
router.put("/:id", protect, allowRoles("employer"), async (req, res) => {
  try {
    const job = await findOwnJob(req, res);
    if (!job) return;
    Object.assign(job, pickJobFields(req.body));
    await job.save();
    res.json(job);
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({ message: err.message });
    }
    res.status(500).json({ message: "Server error" });
  }
});

// DELETE (owner only)  ->  DELETE /api/jobs/:id
router.delete("/:id", protect, allowRoles("employer"), async (req, res) => {
  try {
    const job = await findOwnJob(req, res);
    if (!job) return;
    await Application.deleteMany({ job: job._id }); // remove its applications too
    await job.deleteOne();
    res.json({ message: "Job deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
