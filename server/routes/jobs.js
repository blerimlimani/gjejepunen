import { Router } from "express";
import mongoose from "mongoose";
import Job from "../models/Job.js";

const router = Router();

// Escape special characters so the search text is safe in a regex
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Only these fields can be sent by the client
const pickJobFields = (body) => {
  const { title, company, city, category, type, salary, description, requirements } = body;
  return { title, company, city, category, type, salary, description, requirements };
};

// READ ALL  ->  GET /api/jobs?search=&city=&category=&type=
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

// READ ONE  ->  GET /api/jobs/:id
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

// CREATE  ->  POST /api/jobs   (a company posts a new job)
router.post("/", async (req, res) => {
  try {
    const job = await Job.create(pickJobFields(req.body));
    res.status(201).json(job);
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({ message: err.message });
    }
    res.status(500).json({ message: "Server error" });
  }
});

// UPDATE  ->  PUT /api/jobs/:id   (a company edits its job)
router.put("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({ message: "Job not found" });
    }
    const job = await Job.findByIdAndUpdate(req.params.id, pickJobFields(req.body), {
      new: true,
      runValidators: true,
    });
    if (!job) return res.status(404).json({ message: "Job not found" });
    res.json(job);
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({ message: err.message });
    }
    res.status(500).json({ message: "Server error" });
  }
});

// DELETE  ->  DELETE /api/jobs/:id   (a company removes its job)
router.delete("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({ message: "Job not found" });
    }
    const job = await Job.findByIdAndDelete(req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found" });
    res.json({ message: "Job deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
