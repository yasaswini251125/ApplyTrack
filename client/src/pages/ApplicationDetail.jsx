import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, CalendarPlus, Pencil, Trash2, ExternalLink } from "lucide-react";
import api, { getErrorMessage } from "../api";
import StatusBadge from "../components/StatusBadge";

export default function ApplicationDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [app, setApp] = useState(null);
  const [error, setError] = useState("");
  const [showInterview, setShowInterview] = useState(false);
  const [interview, setInterview] = useState({ round: "", date: "", mode: "Online", notes: "" });

  async function load() {
    try { const { data } = await api.get(`/applications/${id}`); setApp(data.application); }
    catch (err) { setError(getErrorMessage(err)); }
  }
  useEffect(() => { load(); }, [id]);

  async function remove() {
    if (!window.confirm("Delete this application? This cannot be undone.")) return;
    try { await api.delete(`/applications/${id}`); navigate("/applications"); }
    catch (err) { setError(getErrorMessage(err)); }
  }

  async function addInterview(e) {
    e.preventDefault();
    try { await api.post(`/applications/${id}/interviews`, interview); setInterview({ round: "", date: "", mode: "Online", notes: "" }); setShowInterview(false); load(); }
    catch (err) { setError(getErrorMessage(err)); }
  }

  async function deleteInterview(interviewId) {
    if (!window.confirm("Remove this interview?")) return;
    try { await api.delete(`/applications/${id}/interviews/${interviewId}`); load(); }
    catch (err) { setError(getErrorMessage(err)); }
  }

  if (error && !app) return <div className="alert alert-error">{error}</div>;
  if (!app) return <div className="loading-card">Loading application…</div>;

  return <div className="page-stack narrow-page">
    <Link to="/applications" className="back-link"><ArrowLeft size={16}/> Back to applications</Link>
    {error && <div className="alert alert-error">{error}</div>}
    <section className="panel detail-hero">
      <div className="detail-title-row"><div className="company-avatar company-avatar-large">{app.company.slice(0,1).toUpperCase()}</div><div className="detail-title"><h1>{app.role}</h1><p>{app.company} · {app.location || "Location not specified"}</p></div><StatusBadge status={app.status}/></div>
      <div className="detail-actions"><Link to={`/applications/${id}/edit`} className="button button-secondary"><Pencil size={15}/> Edit</Link><button className="button button-danger" onClick={remove}><Trash2 size={15}/> Delete</button>{app.jobUrl && <a href={app.jobUrl} target="_blank" rel="noreferrer" className="button button-secondary">Job post <ExternalLink size={15}/></a>}</div>
    </section>
    <section className="panel">
      <div className="panel-heading"><div><h3>Application details</h3><p className="muted">The key information for this opportunity</p></div></div>
      <div className="detail-grid">
        <div><span>Applied date</span><strong>{new Date(app.appliedDate).toLocaleDateString()}</strong></div>
        <div><span>Job type</span><strong>{app.jobType}</strong></div>
        <div><span>Work mode</span><strong>{app.workMode}</strong></div>
        <div><span>Salary / stipend</span><strong>{app.salary || "Not specified"}</strong></div>
        <div><span>Follow-up date</span><strong>{app.followUpDate ? new Date(app.followUpDate).toLocaleDateString() : "Not set"}</strong></div>
      </div>
      {app.notes && <div className="notes-block"><span>Notes</span><p>{app.notes}</p></div>}
    </section>
    <section className="panel">
      <div className="panel-heading"><div><h3>Interview timeline</h3><p className="muted">Track every conversation and round</p></div><button className="button button-secondary button-small" onClick={() => setShowInterview(!showInterview)}><CalendarPlus size={15}/> Add interview</button></div>
      {showInterview && <form className="inline-form" onSubmit={addInterview}>
        <label>Round<input value={interview.round} onChange={(e) => setInterview({ ...interview, round: e.target.value })} placeholder="e.g. Technical interview" required/></label>
        <label>Date and time<input type="datetime-local" value={interview.date} onChange={(e) => setInterview({ ...interview, date: e.target.value })} required/></label>
        <label>Mode<select value={interview.mode} onChange={(e) => setInterview({ ...interview, mode: e.target.value })}><option>Online</option><option>In-person</option><option>Phone</option></select></label>
        <label className="full-span">Notes<textarea rows="2" value={interview.notes} onChange={(e) => setInterview({ ...interview, notes: e.target.value })}/></label>
        <button className="button button-primary">Save interview</button>
      </form>}
      {app.interviews?.length ? <div className="interview-list">{[...app.interviews].sort((a,b) => new Date(a.date)-new Date(b.date)).map((item) => <div className="interview-row" key={item._id}>
        <div className="timeline-dot"/><div className="interview-info"><strong>{item.round}</strong><span>{new Date(item.date).toLocaleString()} · {item.mode}</span>{item.notes && <p>{item.notes}</p>}</div><span className="outcome-pill">{item.outcome}</span><button className="icon-button" title="Delete interview" onClick={() => deleteInterview(item._id)}><Trash2 size={15}/></button>
      </div>)}</div> : <div className="empty-small"><CalendarPlus size={24}/><strong>No interviews added yet</strong><span>Add an interview round to keep your schedule in one place.</span></div>}
    </section>
  </div>;
}
