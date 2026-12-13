import { useNavigate } from "react-router-dom";
import JobForm from "../components/JobForm.jsx";
import { createJob } from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function PostJob() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleCreate = async (job) => {
    const newJob = await createJob(job); // POST /api/jobs (with token)
    navigate(`/jobs/${newJob._id}`);
  };

  return (
    <section className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="mb-2 text-3xl font-bold">Post a job</h1>
      <p className="mb-6 text-slate-500">Find the right IT & Telecom talent in Kosova.</p>
      {/* The company name is filled in from the employer account */}
      <JobForm initialJob={{ company: user.name }} onSubmit={handleCreate} submitText="Publish job" />
    </section>
  );
}
