const STATUS_STYLES = {
  NEW: {
    bg: "bg-green-100",
    text: "text-green-700",
    border: "border-green-200",
    label: "New",
  },
  UNDER_REVIEW: {
    bg: "bg-blue-100",
    text: "text-blue-700",
    border: "border-blue-200",
    label: "Under Review",
  },
  SHORTLISTED: {
    bg: "bg-purple-100",
    text: "text-purple-700",
    border: "border-purple-200",
    label: "Shortlisted",
  },
  REJECTED: {
    bg: "bg-red-100",
    text: "text-red-700",
    border: "border-red-200",
    label: "Rejected",
  },
  HIRED: {
    bg: "bg-yellow-100",
    text: "text-yellow-700",
    border: "border-yellow-200",
    label: "Hired",
  },
};

const StatusBadge = ({ status }) => {
  const badge =
    STATUS_STYLES[status] || {
      bg: "bg-gray-100",
      text: "text-gray-700",
      border: "border-gray-200",
      label: status || "Unknown",
    };

  return (
    <span
      className={`
        inline-flex
        items-center
        px-3
        py-1
        rounded-full
        text-xs
        font-semibold
        border
        ${badge.bg}
        ${badge.text}
        ${badge.border}
      `}
    >
      {badge.label}
    </span>
  );
};

export default StatusBadge;