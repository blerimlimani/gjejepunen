import { Router } from "express";
import mongoose from "mongoose";
import Application from "../models/Application.js";
import Job from "../models/Job.js";
import { protect, allowRoles } from "../middleware/auth.js";
import { uploadCv } from "../middleware/upload.js";

const router = Router();
const STATUSES = ["Pending", "Reviewed", "Accepted", "Rejected"];

const isId = (id) => mongoose.isValidObjectId(id);

// ---------- JOB SEEKER ----------

// APPLY  ->  POST /api/applications/:jobId   (form-data: cv (PDF), message)
router.post("/:jobId", protect, allowRoles("jobseeker"), uploadCv, async (req, res) => {
  try {
    if (!isId(req.params.jobId)) return res.status(404).json({ message: "Job not found" });
    const job = await Job.findById(req.params.jobId);
    if (!job) return res.status(404).json({ message: "Job not found" });
    if (!job.postedBy) {
      return res.status(400).json({ message: "This job does not accept applications" });
    }
    if (!req.file) return res.status(400).json({ message: "Please upload your CV (PDF)" });

    const alreadyApplied = await Application.exists({ job: job._id, applicant: req.user._id });
    if (alreadyApplied) {
      return res.status(400).json({ message: "You already applied to this job" });
    }

    const application = await Application.create({
      job: job._id,
      applicant: req.user._id,
      employer: job.postedBy,
      message: req.body.message,
      cv: {
        data: req.file.buffer,
        contentType: req.file.mimetype,
        fileName: req.file.originalname,
        size: req.file.size,
      },
    });

    res.status(201).json({ _id: application._id, status: application.status });
  } catch (err) {
    if (err.name === "ValidationError") return res.status(400).json({ message: err.message });
    res.status(500).json({ message: "Server error" });
  }
});

// MY APPLICATIONS  ->  GET /api/applications/mine
router.get("/mine", protect, allowRoles("jobseeker"), async (req, res) => {
  try {
    const applications = await Application.find({ applicant: req.user._id })
      .populate("job", "title company city type")
      .sort({ createdAt: -1 });
    res.json(applications);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// DID I APPLY?  ->  GET /api/applications/status/:jobId
router.get("/status/:jobId", protect, async (req, res) => {
  try {
    if (!isId(req.params.jobId)) return res.json({ applied: false });
    const application = await Application.findOne({
      job: req.params.jobId,
      applicant: req.user._id,
    });
    res.json(application ? { applied: true, status: application.status } : { applied: false });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// WITHDRAW  ->  DELETE /api/applications/:id   (only while still Pending)
router.delete("/:id", protect, allowRoles("jobseeker"), async (req, res) => {
  try {
    if (!isId(req.params.id)) return res.status(404).json({ message: "Application not found" });
    const application = await Application.findById(req.params.id);
    if (!application || !application.applicant.equals(req.user._id)) {
      return res.status(404).json({ message: "Application not found" });
    }
    if (application.status !== "Pending") {
      return res.status(400).json({ message: "You can only withdraw pending applications" });
    }
    await application.deleteOne();
    res.json({ message: "Application withdrawn" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// ---------- EMPLOYER ----------

// APPLICANTS FOR A JOB  ->  GET /api/applications/job/:jobId
router.get("/job/:jobId", protect, allowRoles("employer"), async (req, res) => {
  try {
    if (!isId(req.params.jobId)) return res.status(404).json({ message: "Job not found" });
    const job = await Job.findById(req.params.jobId);
    if (!job) return res.status(404).json({ message: "Job not found" });
    if (!job.postedBy || !job.postedBy.equals(req.user._id)) {
      return res.status(403).json({ message: "You can only see applicants for your own jobs" });
    }

    const applications = await Application.find({ job: job._id })
      .populate("applicant", "name email")
      .sort({ createdAt: -1 });

    res.json({ job: { _id: job._id, title: job.title, company: job.company }, applications });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// CHANGE STATUS  ->  PATCH /api/applications/:id/status   { status: "Reviewed" }
router.patch("/:id/status", protect, allowRoles("employer"), async (req, res) => {
  try {
    const { status } = req.body;
    if (!STATUSES.includes(status)) {
      return res.status(400).json({ message: `Status must be one of: ${STATUSES.join(", ")}` });
    }
    if (!isId(req.params.id)) return res.status(404).json({ message: "Application not found" });

    const application = await Application.findById(req.params.id);
    if (!application || !application.employer.equals(req.user._id)) {
      return res.status(404).json({ message: "Application not found" });
    }

    application.status = status;
    await application.save();
    res.json({ _id: application._id, status: application.status });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// ---------- BOTH ----------

// DOWNLOAD CV  ->  GET /api/applications/:id/cv
// Only the applicant and the employer of that job can open it
router.get("/:id/cv", protect, async (req, res) => {
  try {
    if (!isId(req.params.id)) return res.status(404).json({ message: "CV not found" });
    const application = await Application.findById(req.params.id).select("+cv.data");
    if (!application) return res.status(404).json({ message: "CV not found" });

    const allowed =
      application.applicant.equals(req.user._id) || application.employer.equals(req.user._id);
    if (!allowed) return res.status(403).json({ message: "You can't open this CV" });

    // The first time an employer opens a CV, mark it as Reviewed
    if (application.employer.equals(req.user._id) && application.status === "Pending") {
      application.status = "Reviewed";
      await application.save();
    }

    res.set({
      "Content-Type": application.cv.contentType,
      "Content-Disposition": `inline; filename="${encodeURIComponent(application.cv.fileName)}"`,
    });
    res.send(application.cv.data);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
