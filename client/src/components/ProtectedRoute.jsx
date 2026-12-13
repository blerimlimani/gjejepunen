import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { Loading } from "./Status.jsx";

// Only shows the page if the user is logged in (and has the right role)
export default function ProtectedRoute({ children, role }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <Loading />;
  if (!user) return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  if (role && user.role !== role) {
    return (
      <p className="mx-auto max-w-xl px-4 py-24 text-center text-slate-600">
        This page is only for {role === "employer" ? "employers" : "job seekers"}.
      </p>
    );
  }
  return children;
}
