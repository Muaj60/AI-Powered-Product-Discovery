import { useState } from "react";
import { Badge, inputCls, btnPrimary } from "../components/ui";
import { taka, parseCriteria, rankProducts } from "../utils/helpers";

export default function AIPage({ addHistory }) {
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [msgs, setMsgs] = useState([
    { role: "ai", text: "Describe what you need, including budget, use and specs. I will find and rank matching products." },
  ]);

  const send = (text) => {
    const q = text.trim();
    if (!q || busy) return;
    setInput("");
    setBusy(true);
    addHistory(q);
    setMsgs((m) => [...m, { role: "user", text: q }]);

    // Replace this timeout with:
    // const res = await fetch("/api/search", { method: "POST", headers: {"Content-Type":"application/json"}, body: JSON.stringify({ query: q }) });
    setTimeout(() => {
      const criteria = parseCriteria(q);
      const results = rankProducts(criteria);
      setMsgs((m) => [...m, { role: "ai", criteria, results }]);
      setBusy(false);
    }, 900);
  };

  return (
    <div className="mx-auto flex h-[calc(100vh-110px)] max-w-4xl flex-col px-4 py-6">
      <h1 className="text-2xl font-bold text-slate-900">Ask the AI</h1>

      <div className="mt-4 flex-1 space-y-4 overflow-y-auto rounded-xl border border-slate-200 bg-white p-4" aria-live="polite">
        {msgs.map((m, i) =>
          m.role === "user" ? (
            <div key={i} className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-teal-700 px-4 py-2.5 text-sm text-white">{m.text}</div>
          ) : m.text ? (
            <div key={i} className="max-w-[85%] rounded-2xl rounded-bl-sm bg-slate-100 px-4 py-2.5 text-sm text-slate-800">{m.text}</div>
          ) : (
            <div key={i} className="space-y-3">
              <details className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm">
                <summary className="cursor-pointer font-medium text-slate-700">Criteria I understood</summary>
                <pre className="mt-2 overflow-x-auto text-xs text-slate-700">{JSON.stringify(m.criteria, null, 2)}</pre>
              </details>
              {m.results.length === 0 ? (
                <p className="text-sm text-slate-600">No products match. Try a higher budget or fewer requirements.</p>
              ) : (
                m.results.map((p, idx) => (
                  <div key={p.id} className="flex items-start gap-3 rounded-xl border border-slate-200 p-3">
                    <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-teal-50 font-bold text-teal-800">{idx + 1}</div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-semibold text-slate-900">{p.name}</h3>
                        <Badge tone={p.score >= 85 ? "green" : "amber"}>{p.score}% match</Badge>
                      </div>
                      <p className="text-sm text-slate-600">{taka(p.price)} · {p.ram} GB · {p.storage} · {p.source}</p>
                      <p className="mt-1 text-sm text-slate-800">{p.why}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          )
        )}
        {busy && <p className="text-sm text-slate-500">Finding matches…</p>}
      </div>

      <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="mt-3 flex gap-2">
        <input value={input} onChange={(e) => setInput(e.target.value)} className={inputCls} placeholder="e.g. Laptop under 60000 BDT for programming, 16 GB RAM, SSD" aria-label="Your request" />
        <button disabled={busy} className={btnPrimary}>Send</button>
      </form>
    </div>
  );
}
