// Small helpers for loading and error states
export function Loading() {
  return <p className="py-12 text-center text-slate-500">Loading...</p>;
}

export function ErrorMessage({ message }) {
  return (
    <p className="rounded-lg bg-red-50 p-4 text-center text-red-700">
      {message}
    </p>
  );
}
