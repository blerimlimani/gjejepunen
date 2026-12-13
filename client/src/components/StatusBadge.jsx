const COLORS = {
  Pending: "bg-amber-50 text-amber-700",
  Reviewed: "bg-blue-50 text-blue-700",
  Accepted: "bg-green-50 text-green-700",
  Rejected: "bg-red-50 text-red-700",
};

export default function StatusBadge({ status }) {
  return (
    <span className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${COLORS[status] || ""}`}>
      {status}
    </span>
  );
}
