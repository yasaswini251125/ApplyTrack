export default function StatusBadge({ status }) {
  const className = `status-badge status-${String(status).toLowerCase()}`;
  return <span className={className}>{status}</span>;
}
