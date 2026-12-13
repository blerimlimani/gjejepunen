import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Loading, ErrorMessage } from "../components/Status.jsx";
import { getJob, deleteJob } from "../api.js";
import { formatDate } from "../constants.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [error, setError] = useState("");
  const { user } = useAuth();

  useEffect(() => {
    getJob(id).then(setJob).catch((err) => setError(err.message));
  }, [id]);

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this job?")) return;
    try {
      await deleteJob(id); // DELETE /api/jobs/:id
      navigate("/jobs");
    } catch (err) {
      setError(err.message);
    }
  };

  if (error) return <section className="mx-auto max-w-3xl px-4 py-10"><ErrorMessage message={error} /></section>;
  if (!job) return <Loading />;

  // Only the employer who posted this job can edit or delete it
  const isOwner = user && job.postedBy === user._id;

  return (
    <section className="mx-auto max-w-3xl px-4 py-10">
      <Link to="/jobs" className="text-sm text-blue-600 hover:underline">← Back to jobs</Link>

      <div className="mt-4 rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">{job.title}</h1>
            <p className="mt-1 text-lg text-slate-500">{job.company}</p>
          </div>
          {isOwner && (
          <div className="flex gap-2">
            <Link to={`/jobs/${id}/edit`} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium hover:bg-slate-50">
              Edit
            </Link>
            <button onClick={handleDelete} className="rounded-lg border border-red-300 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50">
              Delete
            </button>
          </div>
          )}
        </div>

        <div className="mt-4 flex flex-wrap gap-3 text-sm">
          <span className="rounded-full bg-slate-100 px-3 py-1">📍 {job.city}</span>
          <span className="rounded-full bg-slate-100 px-3 py-1">🏷️ {job.category}</span>
          <span className="rounded-full bg-slate-100 px-3 py-1">⏱️ {job.type}</span>
          <span className="rounded-full bg-slate-100 px-3 py-1">💶 {job.salary}</span>
        </div>

        <h2 className="mt-8 text-xl font-semibold">Description</h2>
        <p className="mt-2 whitespace-pre-line text-slate-600">{job.description}</p>

        {job.requirements?.length > 0 && (
          <>
            <h2 className="mt-6 text-xl font-semibold">Requirements</h2>
            <ul className="mt-2 list-disc pl-6 text-slate-600">
              {job.requirements.map((r) => <li key={r}>{r}</li>)}
            </ul>
          </>
        )}

        <p className="mt-6 text-sm text-slate-400">Posted on {formatDate(job.postedAt)}</p>

        {user?.role !== "employer" && (
          <button
            className="mt-6 w-full rounded-lg bg-blue-600 py-3 font-medium text-white hover:bg-blue-700"
            onClick={() => (user ? alert("Applying will work in Phase 3!") : navigate("/login"))}
          >
            {user ? "Apply now" : "Login to apply"}
          </button>
        )}
      </div>
    </section>
  );
}
