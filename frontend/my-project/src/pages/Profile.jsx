import { useState } from "react";
import { Card, Badge, Field, inputCls, btnPrimary, btnGhost } from "../components/ui";

export default function Profile({ user, setUser }) {
  const [f, setF] = useState({ name: user.name, email: user.email, category: "Laptops", budget: "60000" });
  const [saved, setSaved] = useState(false);
  const set = (k) => (e) => { setF({ ...f, [k]: e.target.value }); setSaved(false); };

  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-8">
      <h1 className="text-2xl font-bold text-slate-900">Your profile</h1>
      <Card>
        <div className="mb-6 flex items-center gap-4">
          <div className="grid h-16 w-16 place-items-center rounded-full bg-teal-700 text-2xl font-bold text-white">
            {f.name.charAt(0).toUpperCase() || "U"}
          </div>
          <div>
            <p className="font-semibold text-slate-900">{f.name}</p>
            <Badge tone={user.role === "admin" ? "amber" : "slate"}>{user.role}</Badge>
          </div>
        </div>
        <form
          onSubmit={(e) => { e.preventDefault(); setUser({ ...user, name: f.name, email: f.email }); setSaved(true); }}
          className="grid gap-4 sm:grid-cols-2"
        >
          <Field label="Full name"><input className={inputCls} value={f.name} onChange={set("name")} /></Field>
          <Field label="Email"><input className={inputCls} type="email" value={f.email} onChange={set("email")} /></Field>
          <Field label="Preferred category">
            <select className={inputCls} value={f.category} onChange={set("category")}>
              <option>Laptops</option>
              <option>Smartphones</option>
            </select>
          </Field>
          <Field label="Default budget (BDT)"><input className={inputCls} type="number" value={f.budget} onChange={set("budget")} /></Field>
          <div className="flex items-center gap-3 sm:col-span-2">
            <button className={btnPrimary}>Save changes</button>
            {saved && <span role="status" className="text-sm text-emerald-700">Saved</span>}
          </div>
        </form>
      </Card>

      <Card title="Change password">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Current password"><input className={inputCls} type="password" /></Field>
          <Field label="New password"><input className={inputCls} type="password" /></Field>
        </div>
        <button className={btnGhost + " mt-4"}>Update password</button>
      </Card>
    </div>
  );
}
