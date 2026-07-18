function StatusBadge({ status }) {
  let badgeClass = "bg-secondary";

  switch (status) {
    case "Safe":
      badgeClass = "bg-success";
      break;

    case "Warning":
      badgeClass = "bg-warning text-dark";
      break;

    case "Critical":
      badgeClass = "bg-danger";
      break;

    default:
      badgeClass = "bg-secondary";
  }

  return <span className={`badge ${badgeClass}`}>{status}</span>;
}

export default StatusBadge;