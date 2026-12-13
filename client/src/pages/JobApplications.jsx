import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Loading, ErrorMessage } from "../components/Status.jsx";
import StatusBadge from "../components/StatusBadge.jsx";
import { getJobApplications, updateApplicationStatus, openCv } from "../api.js";
import { formatDate } from "../constants.js";

const STATUSES = ["Pending", "Reviewed", "Accepted", "Rejected"];

export default function JobApplications() {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getJobApplications(id)
      .then((data) => {
        setJob(data.job);
        setApplications(data.applications);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  // Update one application in the list without reloading everything
  const setStatusInList = (appId, status) =>
    setApplications((list) => list.map((a) => (a._id === appId ? { ...a, status } : a)));

  const handleStatus = async (appId, status) => {
    try {
      await updateApplicationStatus(appId, status);
      setStatusInList(appId, status);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleOpenCv = async (application) => {
    try {
      await openCv(application._id);
      // The backend marks a Pending application as Reviewed when the CV is opened
      if (application.status === "Pending") setStatusInList(application._id, "Reviewed");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="mx-auto max-w-5xl px-4 py-10">
      <Link to="/my-jobs" className="text-sm text-blue-600 hover:underline">← Back to my jobs</Link>
      <h1 className="mt-4 text-3xl font-bold">Applicants</h1>
      {job && <p className="mb-6 text-slate-500">{job.title} · {applications.length} applicants</p>}

      {error && <ErrorMessage message={error} />}
      {loading && <Loading />}

      {!loading && !error && applications.length === 0 && (
        <p className="rounded-lg bg-white p-8 text-center text-slate-500">No one has applied yet.</p>
      )}

      <div className="space-y-3">
        {applications.map((a) => (
          <div key={a._id} className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-lg font-semibold">{a.applicant?.name || "Deleted user"}</p>
                {a.applicant && (
                  <a href={`mailto:${a.applicant.email}`} className="text-sm text-blue-600 hover:underline">
                    {a.applicant.email}
                  </a>
                )}
                <p className="text-xs text-slate-400">Applied {formatDate(a.createdAt)}</p>
              </div>
              <StatusBadge status={a.status} />
            </div>

            {a.message && (
              <p className="mt-3 whitespace-pre-line rounded-lg bg-slate-50 p-3 text-sm text-slate-600">{a.message}</p>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <button onClick={() => handleOpenCv(a)} className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
                📄 View CV
              </button>
              <select
                value={a.status}
                onChange={(e) => handleStatus(a._id, e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                {STATUSES.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
