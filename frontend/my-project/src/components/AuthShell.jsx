export default function AuthShell({ title, sub, children }) {
  return (
    <div className="mx-auto grid max-w-md px-4 py-14">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
        <p className="mt-1 text-sm text-slate-600">{sub}</p>
        <div className="mt-6">{children}</div>
      </div>
    </div>
  );
}
