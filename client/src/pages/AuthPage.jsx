import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BriefcaseBusiness, ArrowRight, CheckCircle2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { getErrorMessage } from "../api";

export default function AuthPage({ mode }) {
  const isRegister = mode === "register";
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  function update(e) { setForm({ ...form, [e.target.name]: e.target.value }); }

  async function submit(e) {
    e.preventDefault(); setError(""); setBusy(true);
    try {
      if (isRegister) await register(form);
      else await login({ email: form.email, password: form.password });
      navigate("/");
    } catch (err) { setError(getErrorMessage(err)); }
    finally { setBusy(false); }
  }

  return <div className="auth-page">
    <div className="auth-left">
      <div className="brand auth-brand"><span className="brand-mark">A</span><span>applytrack</span></div>
      <div className="auth-pitch">
        <span className="eyebrow">YOUR CAREER, IN FOCUS</span>
        <h1>A more organized<br/>job search starts here.</h1>
        <p>Keep every application, interview and opportunity moving forward — all in one place.</p>
        <div className="pitch-points">
          <span><CheckCircle2 size={18}/> Track every application</span>
          <span><CheckCircle2 size={18}/> Never miss an interview</span>
          <span><CheckCircle2 size={18}/> See your progress clearly</span>
        </div>
      </div>
      <div className="auth-footnote">A little more clarity. A lot more momentum.</div>
    </div>
    <div className="auth-right">
      <div className="auth-form-wrap">
        <div className="mobile-brand"><span className="brand-mark">A</span> applytrack</div>
        <span className="eyebrow">{isRegister ? "GET STARTED" : "WELCOME BACK"}</span>
        <h2>{isRegister ? "Create your account" : "Sign in to ApplyTrack"}</h2>
        <p className="muted">{isRegister ? "Set up your workspace and take control of your job search." : "Your job search workspace is waiting for you."}</p>
        <form onSubmit={submit} className="auth-form">
          {isRegister && <label>Full name<input name="name" value={form.name} onChange={update} placeholder="e.g. Alex Morgan" minLength="2" maxLength="60" required/></label>}
          <label>Email address<input name="email" type="email" value={form.email} onChange={update} placeholder="you@example.com" required/></label>
          <label>Password<input name="password" type="password" value={form.password} onChange={update} placeholder="At least 8 characters" minLength="8" required/></label>
          {error && <div className="alert alert-error">{error}</div>}
          <button className="button button-primary button-full" disabled={busy}>{busy ? "Please wait…" : isRegister ? "Create account" : "Sign in"} <ArrowRight size={17}/></button>
        </form>
        <p className="auth-switch">{isRegister ? "Already have an account?" : "New to ApplyTrack?"} <Link to={isRegister ? "/login" : "/register"}>{isRegister ? "Sign in" : "Create an account"}</Link></p>
        <div className="auth-security"><BriefcaseBusiness size={15}/> Your job search data stays in your account.</div>
      </div>
    </div>
  </div>;
}
