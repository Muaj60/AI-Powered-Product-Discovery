import { Card, btnPrimary, btnGhost } from "../components/ui";

export default function Dashboard({ user, go, history }) {
  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Welcome back, {user.name}</h1>
        <p className="text-sm text-slate-600">Pick up where you left off or start a new search.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {[["Searches", history.length], ["Saved products", 3], ["Comparisons", 2]].map(([l, v]) => (
          <div key={l} className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-sm text-slate-500">{l}</p>
            <p className="mt-1 text-3xl font-bold text-slate-900">{v}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card title="Recent searches" right={<button onClick={() => go("ai")} className="text-sm font-semibold text-teal-700 hover:underline">New AI search</button>}>
            {history.length === 0 ? (
              <p className="text-sm text-slate-600">No searches yet. Ask the AI for a product to get started.</p>
            ) : (
              <ul className="divide-y divide-slate-100">
                {history.map((h, i) => (
                  <li key={i} className="flex items-center justify-between gap-3 py-3">
                    <span className="text-sm text-slate-800">{h}</span>
                    <button onClick={() => go("ai")} className="text-sm text-teal-700 hover:underline">Open</button>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>
        <Card title="Quick actions">
          <div className="flex flex-col gap-2">
            <button onClick={() => go("ai")} className={btnPrimary}>Ask the AI</button>
            <button onClick={() => go("products")} className={btnGhost}>Browse and filter</button>
            <button onClick={() => go("profile")} className={btnGhost}>Edit profile</button>
          </div>
        </Card>
      </div>
    </div>
  );
}
