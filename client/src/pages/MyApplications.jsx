import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Loading, ErrorMessage } from "../components/Status.jsx";
import StatusBadge from "../components/StatusBadge.jsx";
import { getMyApplications, withdrawApplication, openCv } from "../api.js";
import { formatDate } from "../constants.js";

export default function MyApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getMyApplications()
      .then(setApplications)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const handleWithdraw = async (id) => {
    if (!confirm("Withdraw this application?")) return;
    try {
      await withdrawApplication(id);
      setApplications(applications.filter((a) => a._id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  const handleOpenCv = (id) => openCv(id).catch((err) => setError(err.message));

  return (
    <section className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="mb-6 text-3xl font-bold">My applications</h1>

      {error && <ErrorMessage message={error} />}
      {loading && <Loading />}

      {!loading && applications.length === 0 && (
        <p className="rounded-lg bg-white p-8 text-center text-slate-500">
          You haven't applied to any jobs yet.{" "}
          <Link to="/jobs" className="text-blue-600 hover:underline">Browse jobs</Link>
        </p>
      )}

      <div className="space-y-3">
        {applications.map((a) => (
          <div key={a._id} className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5">
            <div>
              {a.job ? (
                <Link to={`/jobs/${a.job._id}`} className="text-lg font-semibold hover:text-blue-600">
                  {a.job.title}
                </Link>
              ) : (
                <p className="text-lg font-semibold text-slate-400">Job no longer available</p>
              )}
              <p className="text-sm text-slate-500">
                {a.job && `${a.job.company} · ${a.job.city} · `}Applied {formatDate(a.createdAt)}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge status={a.status} />
              <button onClick={() => handleOpenCv(a._id)} className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm hover:bg-slate-50">
                My CV
              </button>
              {a.status === "Pending" && (
                <button onClick={() => handleWithdraw(a._id)} className="rounded-lg border border-red-300 px-3 py-1.5 text-sm text-red-600 hover:bg-red-50">
                  Withdraw
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
