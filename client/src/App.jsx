import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Home from "./pages/Home.jsx";
import Jobs from "./pages/Jobs.jsx";
import JobDetails from "./pages/JobDetails.jsx";
import PostJob from "./pages/PostJob.jsx";
import EditJob from "./pages/EditJob.jsx";
import MyJobs from "./pages/MyJobs.jsx";
import JobApplications from "./pages/JobApplications.jsx";
import MyApplications from "./pages/MyApplications.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/jobs/:id" element={<JobDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Employer-only pages */}
          <Route path="/post-job" element={<ProtectedRoute role="employer"><PostJob /></ProtectedRoute>} />
          <Route path="/jobs/:id/edit" element={<ProtectedRoute role="employer"><EditJob /></ProtectedRoute>} />
          <Route path="/my-jobs" element={<ProtectedRoute role="employer"><MyJobs /></ProtectedRoute>} />
          <Route path="/my-jobs/:id/applications" element={<ProtectedRoute role="employer"><JobApplications /></ProtectedRoute>} />

          {/* Job seeker-only pages */}
          <Route path="/my-applications" element={<ProtectedRoute role="jobseeker"><MyApplications /></ProtectedRoute>} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
