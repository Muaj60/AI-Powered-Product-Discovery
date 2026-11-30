import { useState } from "react";
import { Field, inputCls, btnPrimary } from "../components/ui";
import AuthShell from "../components/AuthShell";

export default function Register({ go, onAuth }) {
  const [f, setF] = useState({ name: "", email: "", password: "", confirm: "" });
  const [err, setErr] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (!f.name.trim()) return setErr("Enter your name.");
    if (!/\S+@\S+\.\S+/.test(f.email)) return setErr("Enter a valid email address.");
    if (f.password.length < 6) return setErr("Password must be at least 6 characters.");
    if (f.password !== f.confirm) return setErr("Passwords do not match.");
    // Replace with: POST /api/auth/register
    onAuth({ name: f.name, email: f.email, role: "user" });
  };

  return (
    <AuthShell title="Create your account" sub="Save searches and compare products later.">
      <form onSubmit={submit} className="space-y-4">
        <Field label="Full name"><input className={inputCls} value={f.name} onChange={set("name")} /></Field>
        <Field label="Email"><input className={inputCls} type="email" value={f.email} onChange={set("email")} /></Field>
        <Field label="Password"><input className={inputCls} type="password" value={f.password} onChange={set("password")} /></Field>
        <Field label="Confirm password"><input className={inputCls} type="password" value={f.confirm} onChange={set("confirm")} /></Field>
        {err && <p role="alert" className="text-sm text-rose-700">{err}</p>}
        <button className={btnPrimary + " w-full"}>Sign up</button>
      </form>
      <p className="mt-4 text-center text-sm text-slate-600">
        Already registered? <button onClick={() => go("login")} className="font-semibold text-teal-700 hover:underline">Log in</button>
      </p>
    </AuthShell>
  );
}
