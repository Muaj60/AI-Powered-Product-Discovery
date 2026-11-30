import { useState, useMemo } from "react";
import { PRODUCTS } from "../data/mockData";
import { taka } from "../utils/helpers";
import { Card, Field, inputCls, btnPrimary } from "../components/ui";

const ROWS = [
  ["Price", (p) => taka(p.price), "price"],
  ["CPU", (p) => p.cpu, "cpu"],
  ["RAM", (p) => p.ram + " GB", "ram"],
  ["Storage", (p) => p.storage, "storage"],
  ["Screen", (p) => p.screen + '"', "screen"],
  ["Source", (p) => p.source, "source"],
];

export default function Products() {
  const [f, setF] = useState({ q: "", max: 70000, ram: 0, ssd: false, sort: "price" });
  const [picked, setPicked] = useState([]);
  const [showCmp, setShowCmp] = useState(false);

  const list = useMemo(() => {
    const r = PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(f.q.toLowerCase()) &&
        p.price <= f.max &&
        p.ram >= f.ram &&
        (!f.ssd || p.storage.includes("SSD"))
    );
    return r.sort((a, b) => (f.sort === "price" ? a.price - b.price : b.ram - a.ram));
  }, [f]);

  const toggle = (id) =>
    setPicked((s) => (s.includes(id) ? s.filter((x) => x !== id) : s.length < 4 ? [...s, id] : s));
  const chosen = PRODUCTS.filter((p) => picked.includes(p.id));

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-2xl font-bold text-slate-900">Find products</h1>
      <div className="mt-6 grid gap-6 lg:grid-cols-4">
        <aside className="lg:col-span-1">
          <Card title="Filters">
            <div className="space-y-4">
              <Field label="Name">
                <input className={inputCls} value={f.q} onChange={(e) => setF({ ...f, q: e.target.value })} placeholder="e.g. Lenovo" />
              </Field>
              <Field label={`Max price: ${taka(f.max)}`}>
                <input type="range" min="40000" max="70000" step="500" value={f.max} onChange={(e) => setF({ ...f, max: +e.target.value })} className="w-full accent-teal-700" />
              </Field>
              <Field label="Minimum RAM">
                <select className={inputCls} value={f.ram} onChange={(e) => setF({ ...f, ram: +e.target.value })}>
                  <option value={0}>Any</option>
                  <option value={8}>8 GB</option>
                  <option value={16}>16 GB</option>
                </select>
              </Field>
              <label className="flex items-center gap-2 text-sm text-slate-700">
                <input type="checkbox" checked={f.ssd} onChange={(e) => setF({ ...f, ssd: e.target.checked })} className="accent-teal-700" /> SSD only
              </label>
              <Field label="Sort by">
                <select className={inputCls} value={f.sort} onChange={(e) => setF({ ...f, sort: e.target.value })}>
                  <option value="price">Lowest price</option>
                  <option value="ram">Most RAM</option>
                </select>
              </Field>
            </div>
          </Card>
        </aside>

        <div className="lg:col-span-3">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-sm text-slate-600">{list.length} products found</p>
            <button disabled={picked.length < 2} onClick={() => setShowCmp(true)} className={btnPrimary}>
              Compare ({picked.length})
            </button>
          </div>

          {list.length === 0 ? (
            <Card><p className="text-sm text-slate-600">No product matches these filters. Raise the price limit or lower the RAM requirement.</p></Card>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {list.map((p) => (
                <article key={p.id} className="flex flex-col rounded-xl border border-slate-200 bg-white p-4">
                  <div className="mb-3 grid h-28 place-items-center rounded-lg bg-slate-100 text-sm text-slate-400">{p.brand}</div>
                  <h3 className="font-semibold text-slate-900">{p.name}</h3>
                  <p className="mt-1 text-sm text-slate-600">{p.cpu} · {p.ram} GB · {p.storage}</p>
                  <p className="mt-2 text-lg font-bold text-teal-800">{taka(p.price)}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <label className="flex items-center gap-2 text-sm text-slate-700">
                      <input type="checkbox" checked={picked.includes(p.id)} onChange={() => toggle(p.id)} className="accent-teal-700" /> Compare
                    </label>
                    <a href="#" onClick={(e) => e.preventDefault()} className="text-sm font-medium text-teal-700 hover:underline">View at {p.source}</a>
                  </div>
                </article>
              ))}
            </div>
          )}

          {showCmp && (
            <div className="mt-6">
              <Card title="Side-by-side comparison" right={<button onClick={() => setShowCmp(false)} className="text-sm text-slate-600 hover:underline">Close</button>}>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[480px] text-left text-sm">
                    <thead>
                      <tr className="border-b border-slate-200">
                        <th className="py-2 pr-3 font-medium text-slate-500">Spec</th>
                        {chosen.map((p) => <th key={p.id} className="px-3 py-2 font-semibold text-slate-900">{p.name}</th>)}
                      </tr>
                    </thead>
                    <tbody>
                      {ROWS.map(([label, fn, key]) => {
                        const diff = new Set(chosen.map((p) => p[key])).size > 1;
                        return (
                          <tr key={label} className="border-b border-slate-100">
                            <td className="py-2 pr-3 text-slate-500">{label}</td>
                            {chosen.map((p) => (
                              <td key={p.id} className={`px-3 py-2 ${diff ? "bg-amber-50 font-medium text-slate-900" : "text-slate-700"}`}>{fn(p)}</td>
                            ))}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                <p className="mt-3 text-xs text-slate-500">Highlighted rows differ between the selected products.</p>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
