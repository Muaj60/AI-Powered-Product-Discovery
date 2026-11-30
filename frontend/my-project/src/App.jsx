import { useState } from "react";
import Navbar from "./components/Navbar";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Products from "./pages/Products";
import AIPage from "./pages/AIPage";
import AdminPanel from "./pages/admin/AdminPanel";

const PROTECTED = ["dashboard", "profile", "products", "ai", "admin"];

// State-based navigation (no React Router).
export default function App() {
  const [page, setPage] = useState("landing");
  const [user, setUser] = useState(null);
  const [history, setHistory] = useState([]);

  const go = (p) => {
    if (PROTECTED.includes(p) && !user) return setPage("login");
    if (p === "admin" && user?.role !== "admin") return setPage("dashboard");
    setPage(p);
    window.scrollTo(0, 0);
  };
  const onAuth = (u) => { setUser(u); setPage("dashboard"); };
  const logout = () => { setUser(null); setPage("landing"); };
  const addHistory = (q) => setHistory((h) => [q, ...h].slice(0, 5));

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <Navbar page={page} go={go} user={user} logout={logout} />
      {page === "landing" && <Landing go={go} />}
      {page === "login" && <Login go={go} onAuth={onAuth} />}
      {page === "register" && <Register go={go} onAuth={onAuth} />}
      {page === "dashboard" && user && <Dashboard user={user} go={go} history={history} />}
      {page === "profile" && user && <Profile user={user} setUser={setUser} />}
      {page === "products" && user && <Products />}
      {page === "ai" && user && <AIPage addHistory={addHistory} />}
      {page === "admin" && user?.role === "admin" && <AdminPanel />}
    </div>
  );
}
