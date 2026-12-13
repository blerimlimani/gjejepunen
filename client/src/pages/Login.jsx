import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      const user = await login(form.email, form.password);
      // Go back to the page they wanted, or a default page for their role
      navigate(location.state?.from || (user.role === "employer" ? "/my-jobs" : "/jobs"));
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
        <h1 className="mb-6 text-2xl font-bold">Login</h1>
        {error && <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}

        <label className="mb-1 block text-sm font-medium">Email</label>
        <input type="email" name="email" required value={form.email} onChange={handleChange} className={input} />
        <label className="mb-1 block text-sm font-medium">Password</label>
        <input type="password" name="password" required value={form.password} onChange={handleChange} className={input} />

        <button disabled={saving} className="w-full rounded-lg bg-blue-600 py-2.5 font-medium text-white hover:bg-blue-700 disabled:opacity-60">
          {saving ? "Logging in..." : "Login"}
        </button>
        <p className="mt-4 text-center text-sm text-slate-500">
          No account? <Link to="/register" className="text-blue-600 hover:underline">Register</Link>
        </p>
      </form>
    </section>
  );
}
