import { useState } from "react";
import { Card, Badge, inputCls, btnPrimary } from "../../components/ui";
import { th, td } from "./adminStyles";

export default function SourcesTab({ sources, setSources, runJob }) {
  const [ns, setNs] = useState({ name: "", url: "" });

  const add = (e) => {
    e.preventDefault();
    if (!ns.name || !ns.url) return;
    setSources([...sources, { id: sources.length + 1, name: ns.name, url: ns.url, access: "sample", permitted: true, status: "active" }]);
    setNs({ name: "", url: "" });
  };
  const toggle = (id) =>
    setSources(sources.map((x) => (x.id === id ? { ...x, status: x.status === "active" ? "disabled" : "active" } : x)));

  return (
    <div className="space-y-4">
      <Card title="Add a source">
        <form onSubmit={add} className="flex flex-col gap-2 sm:flex-row">
          <input className={inputCls} placeholder="Source name" value={ns.name} onChange={(e) => setNs({ ...ns, name: e.target.value })} />
          <input className={inputCls} placeholder="Base URL" value={ns.url} onChange={(e) => setNs({ ...ns, url: e.target.value })} />
          <button className={btnPrimary + " whitespace-nowrap"}>Add source</button>
        </form>
      </Card>
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px]">
            <thead>
              <tr><th className={th}>Name</th><th className={th}>URL</th><th className={th}>Access</th><th className={th}>Status</th><th className={th}>Actions</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sources.map((s) => (
                <tr key={s.id}>
                  <td className={td + " font-medium"}>{s.name}</td>
                  <td className={td}>{s.url}</td>
                  <td className={td}>{s.access}</td>
                  <td className={td}><Badge tone={s.status === "active" ? "green" : "slate"}>{s.status}</Badge></td>
                  <td className={td + " space-x-3"}>
                    <button onClick={() => toggle(s.id)} className="text-teal-700 hover:underline">{s.status === "active" ? "Disable" : "Enable"}</button>
                    <button disabled={s.status !== "active"} onClick={() => runJob(s)} className="text-teal-700 hover:underline disabled:text-slate-400 disabled:no-underline">Run collection</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
