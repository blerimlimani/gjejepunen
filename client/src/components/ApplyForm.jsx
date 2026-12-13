import { useState } from "react";
import { applyToJob } from "../api.js";

const MAX_SIZE_MB = 2;

export default function ApplyForm({ jobId, onApplied, onCancel }) {
  const [message, setMessage] = useState("");
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  const handleFile = (e) => {
    const chosen = e.target.files[0];
    setError("");
    if (!chosen) return setFile(null);
    // Check on the frontend too, so the user gets the message right away
    if (chosen.type !== "application/pdf") {
      setError("Only PDF files are allowed");
      e.target.value = "";
      return setFile(null);
    }
    if (chosen.size > MAX_SIZE_MB * 1024 * 1024) {
      setError(`The CV must be smaller than ${MAX_SIZE_MB} MB`);
      e.target.value = "";
      return setFile(null);
    }
    setFile(chosen);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return setError("Please choose your CV (PDF)");
    setError("");
    setSending(true);
    try {
      const formData = new FormData();
      formData.append("cv", file);
      formData.append("message", message);
      const result = await applyToJob(jobId, formData);
      onApplied(result.status);
    } catch (err) {
      setError(err.message);
      setSending(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-4 rounded-xl border border-blue-200 bg-blue-50/40 p-6">
      <h2 className="text-xl font-semibold">Apply for this job</h2>
      {error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}

      <div>
        <label className="mb-1 block text-sm font-medium">Your CV (PDF, max {MAX_SIZE_MB} MB) *</label>
        <input
          type="file"
          accept="application/pdf"
          onChange={handleFile}
          className="block w-full rounded-lg border border-slate-300 bg-white text-sm file:mr-4 file:border-0 file:bg-blue-600 file:px-4 file:py-2 file:text-white"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">Message to the employer (optional)</label>
        <textarea
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          maxLength={2000}
          placeholder="A few words about why you are a good fit..."
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none focus:border-blue-500"
        />
      </div>

      <div className="flex gap-2">
        <button disabled={sending} className="flex-1 rounded-lg bg-blue-600 py-3 font-medium text-white hover:bg-blue-700 disabled:opacity-60">
          {sending ? "Sending..." : "Send application"}
        </button>
        <button type="button" onClick={onCancel} className="rounded-lg border border-slate-300 bg-white px-5 font-medium hover:bg-slate-50">
          Cancel
        </button>
      </div>
    </form>
  );
}
