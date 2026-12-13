import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const linkClass = ({ isActive }) =>
  `block px-3 py-2 rounded-md font-medium ${
    isActive ? "text-blue-600" : "text-slate-600 hover:text-blue-600"
  }`;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const isEmployer = user?.role === "employer";
  const isJobseeker = user?.role === "jobseeker";

  const handleLogout = () => {
    logout();
    navigate("/");
  };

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
          {isEmployer && <NavLink to="/my-jobs" className={linkClass}>My jobs</NavLink>}
          {isJobseeker && <NavLink to="/my-applications" className={linkClass}>My applications</NavLink>}

          {user ? (
            <>
              <span className="px-3 text-sm text-slate-500">Hi, {user.name}</span>
              <button onClick={handleLogout} className="px-3 py-2 font-medium text-slate-600 hover:text-red-600">
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={linkClass}>Login</NavLink>
              <NavLink to="/register" className={linkClass}>Register</NavLink>
            </>
          )}

          {(isEmployer || !user) && (
            <Link
              to="/post-job"
              className="rounded-md bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
            >
              + Post a job
            </Link>
          )}
        </div>
      </nav>

      {open && (
        <div className="border-t px-4 pb-3 md:hidden" onClick={() => setOpen(false)}>
          <NavLink to="/" end className={linkClass}>Home</NavLink>
          <NavLink to="/jobs" end className={linkClass}>Jobs</NavLink>
          {isEmployer && <NavLink to="/my-jobs" className={linkClass}>My jobs</NavLink>}
          {isJobseeker && <NavLink to="/my-applications" className={linkClass}>My applications</NavLink>}
          {(isEmployer || !user) && <NavLink to="/post-job" className={linkClass}>+ Post a job</NavLink>}
          {user ? (
            <button onClick={handleLogout} className="block px-3 py-2 font-medium text-red-600">
              Logout ({user.name})
            </button>
          ) : (
            <>
              <NavLink to="/login" className={linkClass}>Login</NavLink>
              <NavLink to="/register" className={linkClass}>Register</NavLink>
            </>
          )}
        </div>
      )}
    </header>
  );
}
