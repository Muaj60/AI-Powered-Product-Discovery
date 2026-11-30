import { useState } from "react";
import { PRODUCTS, SOURCES, JOBS } from "../../data/mockData";
import SourcesTab from "./SourcesTab";
import JobsTab from "./JobsTab";
import ProductsTab from "./ProductsTab";
import LogsTab from "./LogsTab";

const TABS = [
  ["sources", "Data sources"],
  ["jobs", "Collection jobs"],
  ["products", "Products"],
  ["logs", "Activity logs"],
];

export default function AdminPanel() {
  const [tab, setTab] = useState("sources");
  const [sources, setSources] = useState(SOURCES);
  const [jobs, setJobs] = useState(JOBS);
  const [products, setProducts] = useState(PRODUCTS);

  // Replace with: POST /api/admin/scrape-jobs
  const runJob = (s) =>
    setJobs((j) => [{ id: (j[0]?.id ?? 0) + 1, source: s.name, status: "running", records: 0, at: "just now" }, ...j]);

  const stats = [
    ["Total products", products.length],
    ["Active sources", sources.filter((s) => s.status === "active").length],
    ["Jobs run", jobs.length],
    ["Failed jobs", jobs.filter((j) => j.status === "failed").length],
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-8">
      <h1 className="text-2xl font-bold text-slate-900">Admin panel</h1>

      <div className="grid gap-4 sm:grid-cols-4">
        {stats.map(([l, v]) => (
          <div key={l} className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-sm text-slate-500">{l}</p>
            <p className="mt-1 text-2xl font-bold text-slate-900">{v}</p>
          </div>
        ))}
      </div>

      <div className="flex gap-1 overflow-x-auto border-b border-slate-200">
        {TABS.map(([k, l]) => (
          <button
            key={k}
            onClick={() => setTab(k)}
            className={`whitespace-nowrap border-b-2 px-4 py-2 text-sm font-medium ${tab === k ? "border-teal-700 text-teal-800" : "border-transparent text-slate-600 hover:text-slate-900"}`}
          >
            {l}
          </button>
        ))}
      </div>

      {tab === "sources" && <SourcesTab sources={sources} setSources={setSources} runJob={runJob} />}
      {tab === "jobs" && <JobsTab jobs={jobs} setJobs={setJobs} />}
      {tab === "products" && <ProductsTab products={products} setProducts={setProducts} />}
      {tab === "logs" && <LogsTab />}
    </div>
  );
}
