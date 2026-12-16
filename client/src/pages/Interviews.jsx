import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CalendarDays, Clock3 } from "lucide-react";
import api from "../api";

export default function Interviews() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");
  useEffect(() => {
    api.get("/applications").then(({ data }) => {
      const all = data.applications.flatMap((app) => (app.interviews || []).map((interview) => ({ ...interview, company: app.company, role: app.role, appId: app._id })));
      all.sort((a,b) => new Date(a.date) - new Date(b.date));
      setItems(all);
    }).catch((err) => setError(err.response?.data?.message || "Unable to load interviews."));
  }, []);

  return <div className="page-stack">
    <div className="page-heading"><div><span className="eyebrow">YOUR SCHEDULE</span><h1>Interviews</h1><p className="muted">Every conversation, all in one timeline.</p></div></div>
    {error && <div className="alert alert-error">{error}</div>}
    <section className="panel">
      <div className="panel-heading"><div><h3>All interview rounds</h3><p className="muted">{items.length} interview{items.length === 1 ? "" : "s"} tracked</p></div><CalendarDays className="subtle-icon"/></div>
      {items.length ? <div className="all-interviews">{items.map((item) => <div className="all-interview-row" key={item._id}>
        <div className="date-tile"><strong>{new Date(item.date).getDate()}</strong><span>{new Date(item.date).toLocaleDateString(undefined,{month:"short"})}</span></div>
        <div className="upcoming-copy"><strong>{item.round}</strong><span>{item.company} · {item.role}</span><small><Clock3 size={13}/> {new Date(item.date).toLocaleString()} · {item.mode}</small></div>
        <Link className="table-link" to={`/applications/${item.appId}`}>View role</Link>
      </div>)}</div> : <div className="empty-state"><CalendarDays size={30}/><h3>Your interview calendar is clear</h3><p>Interview rounds added to applications will appear here.</p><Link className="button button-primary" to="/applications">View applications</Link></div>}
    </section>
  </div>;
}
