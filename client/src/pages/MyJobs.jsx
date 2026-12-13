import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Loading, ErrorMessage } from "../components/Status.jsx";
import { getMyJobs, deleteJob } from "../api.js";
import { formatDate } from "../constants.js";

export default function MyJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getMyJobs()
      .then(setJobs)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this job?")) return;
    try {
      await deleteJob(id);
      setJobs(jobs.filter((j) => j._id !== id)); // remove it from the list
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="mx-auto max-w-5xl px-4 py-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold">My jobs</h1>
        <Link to="/post-job" className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700">
          + Post a job
        </Link>
      </div>

      {error && <ErrorMessage message={error} />}
      {loading && <Loading />}

      {!loading && jobs.length === 0 && (
        <p className="rounded-lg bg-white p-8 text-center text-slate-500">
          You haven't posted any jobs yet.
        </p>
      )}

      <div className="space-y-3">
        {jobs.map((job) => (
          <div key={job._id} className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5">
            <div>
              <Link to={`/jobs/${job._id}`} className="text-lg font-semibold hover:text-blue-600">
                {job.title}
              </Link>
              <p className="text-sm text-slate-500">
                📍 {job.city} · {job.type} · {formatDate(job.postedAt)}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link to={`/my-jobs/${job._id}/applications`} className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
                {job.applicationsCount} applicant{job.applicationsCount === 1 ? "" : "s"}
              </Link>
              <Link to={`/jobs/${job._id}/edit`} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium hover:bg-slate-50">
                Edit
              </Link>
              <button onClick={() => handleDelete(job._id)} className="rounded-lg border border-red-300 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
