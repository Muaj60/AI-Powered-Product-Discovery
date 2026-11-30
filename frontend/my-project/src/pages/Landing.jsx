import { useState } from "react";
import { inputCls, btnPrimary } from "../components/ui";

export default function Landing({ go }) {
  const [q, setQ] = useState("");
  const examples = [
    "Laptop under 60,000 BDT for programming, 16 GB RAM, SSD",
    "Phone with a great camera under 35,000 BDT",
    "Light laptop for university, long battery life",
  ];

  return (
    <div>
      <section className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <h1 className="max-w-3xl text-4xl font-bold leading-tight text-slate-900 md:text-6xl">
          Tell us what you need. We find the product that fits.
        </h1>
        <p className="mt-5 max-w-xl text-lg text-slate-600">
          Write your budget and requirements in plain language. AI-Powered Product Discovery searches several shops, ranks the best matches, and explains each pick.
        </p>
        <div className="mt-8 flex max-w-2xl flex-col gap-2 sm:flex-row">
          <input value={q} onChange={(e) => setQ(e.target.value)} className={inputCls} placeholder="Describe the product you want" aria-label="Product request" />
          <button onClick={() => go("login")} className={btnPrimary + " whitespace-nowrap"}>Find products</button>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {examples.map((e) => (
            <button key={e} onClick={() => setQ(e)} className="rounded-full border border-slate-300 bg-white px-3 py-1.5 text-left text-xs text-slate-600 hover:border-teal-600">
              {e}
            </button>
          ))}
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 md:grid-cols-3">
          {[
            ["Search the way you talk", "Budget, use and specs written in one sentence are understood together."],
            ["Matches with reasons", "Every recommendation says what fits and which requirement is missing."],
            ["Compare side by side", "Pick two to four products and see the differences highlighted."],
          ].map(([t, d]) => (
            <div key={t}>
              <h3 className="font-semibold text-slate-900">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-2xl font-bold text-slate-900">How it works</h2>
        <ol className="mt-6 grid gap-4 md:grid-cols-4">
          {["Describe your need", "AI turns it into criteria", "We match stored products", "You get a ranked shortlist"].map((s, i) => (
            <li key={s} className="rounded-xl border border-slate-200 bg-white p-4">
              <span className="text-sm font-semibold text-teal-700">Step {i + 1}</span>
              <p className="mt-1 text-sm text-slate-700">{s}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10">
          <button onClick={() => go("register")} className={btnPrimary}>Create a free account</button>
        </div>
      </section>

      <footer className="border-t border-slate-200 py-6 text-center text-xs text-slate-500">
        AI-Powered Product Discovery · CSE4104-7C-T10 · Software Development III
      </footer>
    </div>
  );
}
