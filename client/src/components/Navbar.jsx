import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const linkClass = ({ isActive }) =>
  `block px-3 py-2 rounded-md font-medium ${
    isActive ? "text-blue-600" : "text-slate-600 hover:text-blue-600"
  }`;

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="text-xl font-bold text-blue-600">
          GjejePun<span className="text-slate-800">ën</span>
        </Link>

        <button
          className="rounded-md border px-3 py-1 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          ☰
        </button>

        <div className="hidden items-center gap-2 md:flex">
          <NavLink to="/" end className={linkClass}>Home</NavLink>
          <NavLink to="/jobs" end className={linkClass}>Jobs</NavLink>
          <NavLink to="/login" className={linkClass}>Login</NavLink>
          <Link
            to="/post-job"
            className="rounded-md bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
          >
            + Post a job
          </Link>
        </div>
      </nav>

      {open && (
        <div className="border-t px-4 pb-3 md:hidden" onClick={() => setOpen(false)}>
          <NavLink to="/" end className={linkClass}>Home</NavLink>
          <NavLink to="/jobs" end className={linkClass}>Jobs</NavLink>
          <NavLink to="/post-job" className={linkClass}>+ Post a job</NavLink>
          <NavLink to="/login" className={linkClass}>Login</NavLink>
          <NavLink to="/register" className={linkClass}>Register</NavLink>
        </div>
      )}
    </header>
  );
}
