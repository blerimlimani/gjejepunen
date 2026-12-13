import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import JobForm from "../components/JobForm.jsx";
import { Loading, ErrorMessage } from "../components/Status.jsx";
import { getJob, updateJob } from "../api.js";

export default function EditJob() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getJob(id).then(setJob).catch((err) => setError(err.message));
  }, [id]);

  const handleUpdate = async (data) => {
    await updateJob(id, data); // PUT /api/jobs/:id
    navigate(`/jobs/${id}`);
  };

  return (
    <section className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="mb-6 text-3xl font-bold">Edit job</h1>
      {error && <ErrorMessage message={error} />}
      {!job && !error && <Loading />}
      {job && <JobForm initialJob={job} onSubmit={handleUpdate} submitText="Save changes" />}
    </section>
  );
}
