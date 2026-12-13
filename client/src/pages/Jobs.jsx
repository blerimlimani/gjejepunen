import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import JobCard from "../components/JobCard.jsx";
import jobs from "../data/jobs.json";

const cities = [...new Set(jobs.map((j) => j.city))];
const categories = [...new Set(jobs.map((j) => j.category))];

export default function Jobs() {
  const [params] = useSearchParams();
  const [search, setSearch] = useState(params.get("search") || "");
  const [city, setCity] = useState("");
  const [category, setCategory] = useState("");

  const q = search.toLowerCase();
  const filtered = jobs.filter(
    (job) =>
      (!q ||
        job.title.toLowerCase().includes(q) ||
        job.company.toLowerCase().includes(q)) &&
      (!city || job.city === city) &&
      (!category || job.category === category)
  );

  const inputClass =
    "rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none focus:border-blue-500";

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="mb-6 text-3xl font-bold">All jobs</h1>

      <div className="mb-8 grid gap-3 md:grid-cols-3">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search title or company..."
          className={inputClass}
        />
        <select value={city} onChange={(e) => setCity(e.target.value)} className={inputClass}>
          <option value="">All cities</option>
          {cities.map((c) => <option key={c}>{c}</option>)}
        </select>
        <select value={category} onChange={(e) => setCategory(e.target.value)} className={inputClass}>
          <option value="">All categories</option>
          {categories.map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>

      <p className="mb-4 text-sm text-slate-500">{filtered.length} jobs found</p>

      {filtered.length === 0 ? (
        <p className="rounded-lg bg-white p-8 text-center text-slate-500">
          No jobs match your search.
        </p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((job) => <JobCard key={job.id} job={job} />)}
        </div>
      )}
    </section>
  );
}
