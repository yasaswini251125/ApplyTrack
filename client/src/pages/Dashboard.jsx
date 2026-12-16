import { useEffect, useState } from "react";
import { BriefcaseBusiness, CalendarDays, CheckCircle2, Clock3, ArrowUpRight, Plus, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import api, { getErrorMessage } from "../api";
import StatusBadge from "../components/StatusBadge";

function dateLabel(value) {
  if (!value) return "—";
  return new Date(value).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}

export default function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/dashboard/summary").then((res) => setSummary(res.data.summary))
      .catch((err) => setError(getErrorMessage(err)));
  }, []);

  if (error) return <div className="alert alert-error">{error}</div>;
  if (!summary) return <div className="loading-card">Loading your overview…</div>;

  const stats = [
    { label: "Total applications", value: summary.total, icon: BriefcaseBusiness, color: "violet", note: "Across all companies" },
    { label: "In progress", value: summary.applied + summary.shortlisted + summary.interview, icon: Clock3, color: "blue", note: "Active opportunities" },
    { label: "Interviews", value: summary.interview, icon: CalendarDays, color: "amber", note: "Interview stage" },
    { label: "Offers received", value: summary.offers, icon: CheckCircle2, color: "green", note: "Time to celebrate" }
  ];
  const statuses = ["Applied", "Shortlisted", "Interview", "Offer", "Rejected", "Withdrawn"];
  const max = Math.max(1, ...statuses.map((s) => summary.byStatus[s] || 0));

  return <div className="page-stack">
    <div className="page-heading">
      <div><span className="eyebrow">YOUR OVERVIEW</span><h1>Good to see you again.</h1><p className="muted">Here's what's happening with your job search.</p></div>
      <Link to="/applications/new" className="button button-primary"><Plus size={17}/> Add application</Link>
    </div>
    <div className="stats-grid">
      {stats.map(({ label, value, icon: Icon, color, note }) => <div className="stat-card" key={label}>
        <div className="stat-top"><span>{label}</span><span className={`stat-icon ${color}`}><Icon size={19}/></span></div>
        <div className="stat-value">{value}</div><div className="stat-note">{note}</div>
      </div>)}
    </div>
    <div className="dashboard-grid">
      <section className="panel">
        <div className="panel-heading"><div><h3>Application pipeline</h3><p className="muted">A snapshot of your progress</p></div><Link to="/applications">View all <ArrowUpRight size={15}/></Link></div>
        <div className="pipeline-total"><strong>{summary.total}</strong><span>total applications tracked</span></div>
        <div className="pipeline-bars">
          {statuses.map((status) => <div className="pipeline-row" key={status}>
            <div className="pipeline-label"><span>{status}</span><strong>{summary.byStatus[status] || 0}</strong></div>
            <div className="bar-track"><div className={`bar-fill bar-${status.toLowerCase()}`} style={{ width: `${((summary.byStatus[status] || 0) / max) * 100}%` }}/></div>
          </div>)}
        </div>
      </section>
      <section className="panel">
        <div className="panel-heading"><div><h3>Upcoming interviews</h3><p className="muted">Stay ready for what's next</p></div><CalendarDays size={19} className="subtle-icon"/></div>
        {summary.upcomingInterviews.length ? <div className="upcoming-list">{summary.upcomingInterviews.map((item) => <div className="upcoming-item" key={item._id}>
          <div className="date-tile"><strong>{new Date(item.date).getDate()}</strong><span>{new Date(item.date).toLocaleDateString(undefined, { month: "short" })}</span></div>
          <div className="upcoming-copy"><strong>{item.company}</strong><span>{item.round} · {item.role}</span></div>
        </div>)}</div> : <div className="empty-small"><CalendarDays size={25}/><strong>No upcoming interviews</strong><span>Interview dates you add will appear here.</span></div>}
      </section>
    </div>
    <section className="panel">
      <div className="panel-heading"><div><h3>Recent applications</h3><p className="muted">Your latest tracked opportunities</p></div><Link to="/applications">See all <ChevronRight size={15}/></Link></div>
      {summary.recentApplications.length ? <div className="table-wrap"><table><thead><tr><th>Company / role</th><th>Applied</th><th>Status</th><th></th></tr></thead><tbody>
        {summary.recentApplications.map((app) => <tr key={app._id}><td><div className="company-cell"><div className="company-avatar">{app.company.slice(0,1).toUpperCase()}</div><div><strong>{app.company}</strong><span>{app.role}</span></div></div></td><td>{dateLabel(app.appliedDate)}</td><td><StatusBadge status={app.status}/></td><td><Link className="table-link" to={`/applications/${app._id}`}>Open</Link></td></tr>)}
      </tbody></table></div> : <div className="empty-state"><BriefcaseBusiness size={30}/><h3>Your job search starts here</h3><p>Add your first application to see your progress.</p><Link className="button button-primary" to="/applications/new"><Plus size={16}/> Add first application</Link></div>}
    </section>
  </div>;
}
