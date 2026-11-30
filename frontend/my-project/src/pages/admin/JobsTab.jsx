import { Card, Badge, btnGhost } from "../../components/ui";
import { th, td } from "./adminStyles";

export default function JobsTab({ jobs, setJobs }) {
  const clean = () => setJobs(jobs.map((j) => (j.status === "running" ? { ...j, status: "done", records: 120 } : j)));
  return (
    <Card title="Collection jobs" right={<button onClick={clean} className={btnGhost}>Clean and standardize data</button>}>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[480px]">
          <thead>
            <tr><th className={th}>Job</th><th className={th}>Source</th><th className={th}>Status</th><th className={th}>Records</th><th className={th}>Started</th></tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {jobs.map((j) => (
              <tr key={j.id}>
                <td className={td}>#{j.id}</td>
                <td className={td}>{j.source}</td>
                <td className={td}><Badge tone={j.status === "done" ? "green" : j.status === "failed" ? "red" : "amber"}>{j.status}</Badge></td>
                <td className={td}>{j.records}</td>
                <td className={td}>{j.at}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
