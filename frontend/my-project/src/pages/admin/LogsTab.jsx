import { Card, Badge } from "../../components/ui";
import { LOGS } from "../../data/mockData";

export default function LogsTab() {
  return (
    <Card title="Activity logs">
      <ul className="divide-y divide-slate-100">
        {LOGS.map(([t, type, d], i) => (
          <li key={i} className="flex flex-wrap items-center gap-3 py-3 text-sm">
            <span className="w-28 text-slate-500">{t}</span>
            <Badge tone={type === "error" ? "red" : "slate"}>{type}</Badge>
            <span className="text-slate-800">{d}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
