import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import JobCard from "../components/JobCard.jsx";
import { Loading, ErrorMessage } from "../components/Status.jsx";
import { getJobs } from "../api.js";
import { CITIES, CATEGORIES, JOB_TYPES } from "../constants.js";

export default function Jobs() {
  const [params] = useSearchParams();
  const [filters, setFilters] = useState({
    search: params.get("search") || "",
    city: "",
    category: "",
    type: "",
  });
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Ask the backend again every time a filter changes
  // (waits 300ms after typing so we don't send a request for every letter)
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      getJobs(filters)
        .then((data) => { setJobs(data); setError(""); })
        .catch((err) => setError(err.message))
        .finally(() => setLoading(false));
    }, 300);
    return () => clearTimeout(timer);
  }, [filters]);

  const handleChange = (e) => setFilters({ ...filters, [e.target.name]: e.target.value });

  const input =
    "rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none focus:border-blue-500";

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="mb-6 text-3xl font-bold">All jobs</h1>

      <div className="mb-8 grid gap-3 md:grid-cols-4">
        <input name="search" value={filters.search} onChange={handleChange} placeholder="Search title or company..." className={input} />
        <select name="city" value={filters.city} onChange={handleChange} className={input}>
          <option value="">All cities</option>
          {CITIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <select name="category" value={filters.category} onChange={handleChange} className={input}>
          <option value="">All categories</option>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <select name="type" value={filters.type} onChange={handleChange} className={input}>
          <option value="">All job types</option>
          {JOB_TYPES.map((t) => <option key={t}>{t}</option>)}
        </select>
      </div>

      {error && <ErrorMessage message={error} />}
      {loading ? (
        <Loading />
      ) : (
        <>
          <p className="mb-4 text-sm text-slate-500">{jobs.length} jobs found</p>
          {jobs.length === 0 ? (
            <p className="rounded-lg bg-white p-8 text-center text-slate-500">No jobs match your search.</p>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {jobs.map((job) => <JobCard key={job._id} job={job} />)}
            </div>
          )}
        </>
      )}
    </section>
  );
}
