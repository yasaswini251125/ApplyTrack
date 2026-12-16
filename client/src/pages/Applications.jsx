import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Search, Plus, BriefcaseBusiness, SlidersHorizontal } from "lucide-react";
import api, { getErrorMessage } from "../api";
import StatusBadge from "../components/StatusBadge";

const statuses = ["All", "Applied", "Shortlisted", "Interview", "Offer", "Rejected", "Withdrawn"];

export default function Applications() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [error, setError] = useState("");

  async function load() {
    try {
      const { data } = await api.get("/applications", { params: { search, status } });
      setItems(data.applications); setError("");
    } catch (err) { setError(getErrorMessage(err)); }
  }
  useEffect(() => { const timer = setTimeout(load, 250); return () => clearTimeout(timer); }, [search, status]);

  return <div className="page-stack">
    <div className="page-heading"><div><span className="eyebrow">YOUR PIPELINE</span><h1>Applications</h1><p className="muted">Keep every opportunity organized and moving.</p></div><Link to="/applications/new" className="button button-primary"><Plus size={17}/> Add application</Link></div>
    <section className="panel">
      <div className="toolbar">
        <div className="search-box"><Search size={17}/><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search company or role…"/></div>
        <div className="filter-box"><SlidersHorizontal size={16}/><select value={status} onChange={(e) => setStatus(e.target.value)}>{statuses.map((s) => <option key={s}>{s}</option>)}</select></div>
      </div>
      {error && <div className="alert alert-error">{error}</div>}
      {items.length ? <div className="table-wrap"><table><thead><tr><th>Company / role</th><th>Location</th><th>Applied date</th><th>Status</th><th>Work mode</th><th></th></tr></thead><tbody>
        {items.map((app) => <tr key={app._id}>
          <td><div className="company-cell"><div className="company-avatar">{app.company.slice(0,1).toUpperCase()}</div><div><strong>{app.company}</strong><span>{app.role}</span></div></div></td>
          <td>{app.location || "—"}</td><td>{new Date(app.appliedDate).toLocaleDateString()}</td><td><StatusBadge status={app.status}/></td><td>{app.workMode}</td>
          <td><Link className="table-link" to={`/applications/${app._id}`}>Manage</Link></td>
        </tr>)}
      </tbody></table></div> : <div className="empty-state"><BriefcaseBusiness size={30}/><h3>No applications found</h3><p>{search || status !== "All" ? "Try changing your search or filter." : "Add your first job application to get started."}</p>{!search && status === "All" && <Link to="/applications/new" className="button button-primary"><Plus size={16}/> Add application</Link>}</div>}
      <div className="table-footer">Showing {items.length} application{items.length === 1 ? "" : "s"}</div>
    </section>
  </div>;
}
