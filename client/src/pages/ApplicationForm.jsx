import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import api, { getErrorMessage } from "../api";

const initial = { company: "", role: "", location: "", jobType: "Full-time", workMode: "On-site", salary: "", jobUrl: "", status: "Applied", appliedDate: new Date().toISOString().slice(0,10), followUpDate: "", notes: "" };

export default function ApplicationForm() {
  const { id } = useParams();
  const editing = Boolean(id);
  const navigate = useNavigate();
  const [form, setForm] = useState(initial);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (editing) api.get(`/applications/${id}`).then(({ data }) => {
      const app = data.application;
      setForm({ ...initial, ...app, appliedDate: app.appliedDate?.slice(0,10), followUpDate: app.followUpDate?.slice(0,10) || "" });
    }).catch((err) => setError(getErrorMessage(err)));
  }, [id]);

  function update(e) { setForm({ ...form, [e.target.name]: e.target.value }); }

  async function submit(e) {
    e.preventDefault(); setBusy(true); setError("");
    const payload = { ...form, followUpDate: form.followUpDate || null };
    try {
      const { data } = editing ? await api.put(`/applications/${id}`, payload) : await api.post("/applications", payload);
      navigate(`/applications/${data.application._id}`);
    } catch (err) { setError(getErrorMessage(err)); }
    finally { setBusy(false); }
  }

  return <div className="page-stack narrow-page">
    <Link to="/applications" className="back-link"><ArrowLeft size={16}/> Back to applications</Link>
    <div className="page-heading"><div><span className="eyebrow">OPPORTUNITY DETAILS</span><h1>{editing ? "Edit application" : "Add an application"}</h1><p className="muted">Capture the details so nothing slips through the cracks.</p></div></div>
    <form className="panel form-panel" onSubmit={submit}>
      {error && <div className="alert alert-error">{error}</div>}
      <div className="form-section-title">Role information</div>
      <div className="form-grid">
        <label>Company name *<input name="company" value={form.company} onChange={update} placeholder="e.g. Frigga Cloud" required maxLength="100"/></label>
        <label>Job title *<input name="role" value={form.role} onChange={update} placeholder="e.g. Software Developer Intern" required maxLength="120"/></label>
        <label>Location<input name="location" value={form.location} onChange={update} placeholder="e.g. Hyderabad, India"/></label>
        <label>Job type<select name="jobType" value={form.jobType} onChange={update}><option>Full-time</option><option>Internship</option><option>Contract</option><option>Part-time</option></select></label>
        <label>Work mode<select name="workMode" value={form.workMode} onChange={update}><option>On-site</option><option>Hybrid</option><option>Remote</option></select></label>
        <label>Salary / stipend<input name="salary" value={form.salary} onChange={update} placeholder="e.g. ₹6 LPA"/></label>
        <label>Application status<select name="status" value={form.status} onChange={update}><option>Applied</option><option>Shortlisted</option><option>Interview</option><option>Offer</option><option>Rejected</option><option>Withdrawn</option></select></label>
        <label>Applied date<input type="date" name="appliedDate" value={form.appliedDate} onChange={update}/></label>
        <label>Follow-up date<input type="date" name="followUpDate" value={form.followUpDate} onChange={update}/></label>
        <label className="full-span">Job posting URL<input type="url" name="jobUrl" value={form.jobUrl} onChange={update} placeholder="https://…"/></label>
        <label className="full-span">Notes<textarea name="notes" value={form.notes} onChange={update} rows="4" placeholder="Recruiter contact, job requirements, preparation notes…"/></label>
      </div>
      <div className="form-actions"><Link className="button button-secondary" to="/applications">Cancel</Link><button className="button button-primary" disabled={busy}><Save size={16}/>{busy ? "Saving…" : "Save application"}</button></div>
    </form>
  </div>;
}
