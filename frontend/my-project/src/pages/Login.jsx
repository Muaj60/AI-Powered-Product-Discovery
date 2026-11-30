import { useState } from "react";
import { Field, inputCls, btnPrimary } from "../components/ui";
import AuthShell from "../components/AuthShell";

export default function Login({ go, onAuth }) {
  const [f, setF] = useState({ email: "", password: "" });
  const [err, setErr] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!/\S+@\S+\.\S+/.test(f.email)) return setErr("Enter a valid email address.");
    if (f.password.length < 6) return setErr("Password must be at least 6 characters.");
    setErr("");
    // Replace with: POST /api/admin/login or /api/auth/login
    const isAdmin = f.email.startsWith("admin");
    onAuth({ name: isAdmin ? "Admin" : f.email.split("@")[0], email: f.email, role: isAdmin ? "admin" : "user" });
  };

  return (
    <AuthShell title="Log in" sub="Use an email starting with “admin” to open the admin panel.">
      <form onSubmit={submit} className="space-y-4">
        <Field label="Email">
          <input className={inputCls} type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} placeholder="you@example.com" />
        </Field>
        <Field label="Password">
          <input className={inputCls} type="password" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} placeholder="At least 6 characters" />
        </Field>
        {err && <p role="alert" className="text-sm text-rose-700">{err}</p>}
        <button className={btnPrimary + " w-full"}>Log in</button>
      </form>
      <p className="mt-4 text-center text-sm text-slate-600">
        New here? <button onClick={() => go("register")} className="font-semibold text-teal-700 hover:underline">Create an account</button>
      </p>
    </AuthShell>
  );
}
