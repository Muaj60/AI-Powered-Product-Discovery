import { btnGhost, btnPrimary } from "./ui";

export default function Navbar({ page, go, user, logout }) {
  const links = user
    ? [
        ["dashboard", "Dashboard"],
        ["products", "Find products"],
        ["ai", "Ask AI"],
        ["profile", "Profile"],
        ...(user.role === "admin" ? [["admin", "Admin"]] : []),
      ]
    : [];

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <button onClick={() => go(user ? "dashboard" : "landing")} className="flex items-center gap-2 font-bold text-slate-900">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-teal-700 text-sm text-white">AI</span>
          <span className="hidden sm:inline">AI-Powered Product Discovery</span>
          <span className="sm:hidden">Product Discovery</span>
        </button>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map(([k, l]) => (
            <button
              key={k}
              onClick={() => go(k)}
              className={`rounded-lg px-3 py-2 text-sm font-medium ${page === k ? "bg-teal-50 text-teal-800" : "text-slate-600 hover:bg-slate-100"}`}
            >
              {l}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {user ? (
            <button onClick={logout} className={btnGhost}>Log out</button>
          ) : (
            <>
              <button onClick={() => go("login")} className={btnGhost}>Log in</button>
              <button onClick={() => go("register")} className={btnPrimary}>Sign up</button>
            </>
          )}
        </div>
      </div>

      {links.length > 0 && (
        <nav className="flex gap-1 overflow-x-auto border-t border-slate-100 px-3 py-2 md:hidden">
          {links.map(([k, l]) => (
            <button
              key={k}
              onClick={() => go(k)}
              className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-medium ${page === k ? "bg-teal-50 text-teal-800" : "text-slate-600"}`}
            >
              {l}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}
