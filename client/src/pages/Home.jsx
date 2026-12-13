import { useState } from "react";
import { useNavigate } from "react-router-dom";
import JobCard from "../components/JobCard.jsx";
import jobs from "../data/jobs.json";

export default function Home() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate(`/jobs?search=${encodeURIComponent(search)}`);
  };

  return (
    <>
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="mx-auto max-w-6xl px-4 py-20 text-center">
          <h1 className="text-4xl font-bold md:text-5xl">
            Find your next IT & Telecom job in Kosova
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-blue-100">
            Network, helpdesk, developer and telecom jobs in one place.
          </p>
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-8 flex max-w-xl flex-col gap-2 sm:flex-row"
          >
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Job title or company..."
              className="flex-1 rounded-lg px-4 py-3 text-slate-800 bg-white outline-none"
            />
            <button className="rounded-lg bg-slate-900 px-6 py-3 font-medium hover:bg-slate-800">
              Search
            </button>
          </form>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="mb-6 text-2xl font-bold">Latest jobs</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {jobs.slice(0, 3).map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      </section>
    </>
  );
}
