import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "jobseeker" });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      const user = await register(form);
      navigate(user.role === "employer" ? "/post-job" : "/jobs");
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  };

  const input =
    "mb-4 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500";

  return (
    <section className="mx-auto max-w-md px-4 py-16">
      <form onSubmit={handleSubmit} className="rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="mb-6 text-2xl font-bold">Create account</h1>
        {error && <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}

        <div className="mb-4 grid grid-cols-2 gap-2">
          {["jobseeker", "employer"].map((r) => (
            <button
              type="button" key={r} onClick={() => setForm({ ...form, role: r })}
              className={`rounded-lg border py-2 text-sm font-medium ${
                form.role === r ? "border-blue-600 bg-blue-50 text-blue-700" : "border-slate-300"
              }`}
            >
              {r === "jobseeker" ? "I'm looking for a job" : "I'm hiring"}
            </button>
          ))}
        </div>

        <label className="mb-1 block text-sm font-medium">
          {form.role === "employer" ? "Company name" : "Full name"}
        </label>
        <input name="name" required value={form.name} onChange={handleChange} className={input} />
        <label className="mb-1 block text-sm font-medium">Email</label>
        <input type="email" name="email" required value={form.email} onChange={handleChange} className={input} />
        <label className="mb-1 block text-sm font-medium">Password (min. 6 characters)</label>
        <input type="password" name="password" required minLength={6} value={form.password} onChange={handleChange} className={input} />

        <button disabled={saving} className="w-full rounded-lg bg-blue-600 py-2.5 font-medium text-white hover:bg-blue-700 disabled:opacity-60">
          {saving ? "Creating account..." : "Register"}
        </button>
        <p className="mt-4 text-center text-sm text-slate-500">
          Already have an account? <Link to="/login" className="text-blue-600 hover:underline">Login</Link>
        </p>
      </form>
    </section>
  );
}
