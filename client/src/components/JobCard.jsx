import { Link } from "react-router-dom";
import { formatDate } from "../constants.js";

export default function JobCard({ job }) {
  return (
    <Link
      to={`/jobs/${job._id}`}
      className="block rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-lg font-semibold">{job.title}</h3>
          <p className="text-slate-500">{job.company}</p>
        </div>
        <span className="whitespace-nowrap rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
          {job.type}
        </span>
      </div>
      <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate-600">
        <span>📍 {job.city}</span>
        <span>🏷️ {job.category}</span>
        <span>💶 {job.salary}</span>
      </div>
      <p className="mt-3 text-xs text-slate-400">{formatDate(job.postedAt)}</p>
    </Link>
  );
}
