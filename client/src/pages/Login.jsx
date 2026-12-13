import { useState } from "react";
import { Link } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login:", form); // Phase 2: send to the API
  };

  return (
    <section className="mx-auto max-w-md px-4 py-16">
      <form onSubmit={handleSubmit} className="rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="mb-6 text-2xl font-bold">Login</h1>
        <label className="mb-1 block text-sm font-medium">Email</label>
        <input
          type="email" name="email" required value={form.email} onChange={handleChange}
          className="mb-4 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
        />
        <label className="mb-1 block text-sm font-medium">Password</label>
        <input
          type="password" name="password" required value={form.password} onChange={handleChange}
          className="mb-6 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
        />
        <button className="w-full rounded-lg bg-blue-600 py-2.5 font-medium text-white hover:bg-blue-700">
          Login
        </button>
        <p className="mt-4 text-center text-sm text-slate-500">
          No account? <Link to="/register" className="text-blue-600 hover:underline">Register</Link>
        </p>
      </form>
    </section>
  );
}
