import { Link, useParams } from "react-router-dom";
import jobs from "../data/jobs.json";
import NotFound from "./NotFound.jsx";

export default function JobDetails() {
  const { id } = useParams();
  const job = jobs.find((j) => j.id === Number(id));

  if (!job) return <NotFound />;

  return (
    <section className="mx-auto max-w-3xl px-4 py-10">
      <Link to="/jobs" className="text-sm text-blue-600 hover:underline">
        ← Back to jobs
      </Link>

      <div className="mt-4 rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-bold">{job.title}</h1>
        <p className="mt-1 text-lg text-slate-500">{job.company}</p>

        <div className="mt-4 flex flex-wrap gap-3 text-sm">
          <span className="rounded-full bg-slate-100 px-3 py-1">📍 {job.city}</span>
          <span className="rounded-full bg-slate-100 px-3 py-1">🏷️ {job.category}</span>
          <span className="rounded-full bg-slate-100 px-3 py-1">⏱️ {job.type}</span>
          <span className="rounded-full bg-slate-100 px-3 py-1">💶 {job.salary}</span>
        </div>

        <h2 className="mt-8 text-xl font-semibold">Description</h2>
        <p className="mt-2 text-slate-600">{job.description}</p>

        <h2 className="mt-6 text-xl font-semibold">Requirements</h2>
        <ul className="mt-2 list-disc pl-6 text-slate-600">
          {job.requirements.map((r) => <li key={r}>{r}</li>)}
        </ul>

        <p className="mt-6 text-sm text-slate-400">Posted on {job.postedAt}</p>

        <button
          className="mt-6 w-full rounded-lg bg-blue-600 py-3 font-medium text-white hover:bg-blue-700"
          onClick={() => alert("Applying will work in Phase 3!")}
        >
          Apply now
        </button>
      </div>
    </section>
  );
}
