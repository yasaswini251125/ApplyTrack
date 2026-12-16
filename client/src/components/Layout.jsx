import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { LayoutDashboard, BriefcaseBusiness, CalendarDays, LogOut, Plus, CircleHelp } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    try { await logout(); navigate("/login"); }
    catch { navigate("/login"); }
  }

  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><span className="brand-mark">A</span><span>applytrack</span></div>
      <div className="workspace-label">WORKSPACE</div>
      <nav className="side-nav">
        <NavLink to="/" end><LayoutDashboard size={18}/> Overview</NavLink>
        <NavLink to="/applications"><BriefcaseBusiness size={18}/> Applications</NavLink>
        <NavLink to="/interviews"><CalendarDays size={18}/> Interviews</NavLink>
      </nav>
      <div className="sidebar-bottom">
        <div className="help-card"><CircleHelp size={18}/><div><strong>Stay organized</strong><span>One step closer to your next role.</span></div></div>
        <div className="profile-row">
          <div className="avatar">{user?.name?.slice(0,1).toUpperCase() || "U"}</div>
          <div className="profile-copy"><strong>{user?.name}</strong><span>{user?.email}</span></div>
          <button className="icon-button" onClick={handleLogout} title="Log out"><LogOut size={17}/></button>
        </div>
      </div>
    </aside>
    <main className="main-area">
      <header className="topbar"><div className="breadcrumb">Workspace <span>/</span> <strong>My job search</strong></div><button className="button button-primary button-small" onClick={() => navigate("/applications/new")}><Plus size={16}/> Add application</button></header>
      <div className="page-content"><Outlet /></div>
    </main>
  </div>;
}
