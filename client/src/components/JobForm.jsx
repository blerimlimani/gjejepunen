import { useState } from "react";
import { CITIES, CATEGORIES, JOB_TYPES } from "../constants.js";

const emptyJob = {
  title: "", company: "", city: "", category: "", type: "Full-time",
  salary: "", description: "", requirements: "",
};

// Used by both "Post a job" and "Edit job"
export default function JobForm({ initialJob, onSubmit, submitText }) {
  const [form, setForm] = useState(() =>
    initialJob
      ? { ...initialJob, requirements: (initialJob.requirements || []).join("\n") }
      : emptyJob
  );
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      await onSubmit({
        ...form,
        // one requirement per line -> array
        requirements: form.requirements.split("\n").map((r) => r.trim()).filter(Boolean),
      });
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  };

  const input =
    "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none focus:border-blue-500";
  const label = "mb-1 block text-sm font-medium";

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
      {error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className={label}>Job title *</label>
          <input name="title" required value={form.title} onChange={handleChange} className={input} placeholder="e.g. Junior React Developer" />
        </div>
        <div>
          <label className={label}>Company *</label>
          <input name="company" required value={form.company} onChange={handleChange} className={input} />
        </div>
        <div>
          <label className={label}>City *</label>
          <select name="city" required value={form.city} onChange={handleChange} className={input}>
            <option value="">Choose a city</option>
            {CITIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className={label}>Category *</label>
          <select name="category" required value={form.category} onChange={handleChange} className={input}>
            <option value="">Choose a category</option>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className={label}>Job type</label>
          <select name="type" value={form.type} onChange={handleChange} className={input}>
            {JOB_TYPES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label className={label}>Salary</label>
          <input name="salary" value={form.salary} onChange={handleChange} className={input} placeholder="e.g. 800 - 1000 €" />
        </div>
      </div>

      <div>
        <label className={label}>Description *</label>
        <textarea name="description" required rows={5} value={form.description} onChange={handleChange} className={input} />
      </div>
      <div>
        <label className={label}>Requirements (one per line)</label>
        <textarea name="requirements" rows={4} value={form.requirements} onChange={handleChange} className={input} placeholder={"React\nGit\nGood English"} />
      </div>

      <button
        disabled={saving}
        className="w-full rounded-lg bg-blue-600 py-3 font-medium text-white hover:bg-blue-700 disabled:opacity-60"
      >
        {saving ? "Saving..." : submitText}
      </button>
    </form>
  );
}
