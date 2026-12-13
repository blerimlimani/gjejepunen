import { Router } from "express";
import { readFileSync } from "fs";

// Phase 1: jobs come from a JSON file. In Phase 2 this becomes MongoDB.
const jobs = JSON.parse(
  readFileSync(new URL("../data/jobs.json", import.meta.url), "utf-8")
);

const router = Router();

// GET /api/jobs?search=&city=&category=
router.get("/", (req, res) => {
  const { search = "", city = "", category = "" } = req.query;
  const q = search.toLowerCase();

  const result = jobs.filter(
    (job) =>
      (!q ||
        job.title.toLowerCase().includes(q) ||
        job.company.toLowerCase().includes(q)) &&
      (!city || job.city === city) &&
      (!category || job.category === category)
  );

  res.json(result);
});

// GET /api/jobs/:id
router.get("/:id", (req, res) => {
  const job = jobs.find((j) => j.id === Number(req.params.id));
  if (!job) return res.status(404).json({ message: "Job not found" });
  res.json(job);
});

export default router;
