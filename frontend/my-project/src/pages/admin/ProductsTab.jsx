import { Card } from "../../components/ui";
import { taka } from "../../utils/helpers";
import { th, td } from "./adminStyles";

export default function ProductsTab({ products, setProducts }) {
  return (
    <Card title="Stored products">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px]">
          <thead>
            <tr><th className={th}>Name</th><th className={th}>Price</th><th className={th}>Specs</th><th className={th}>Source</th><th className={th}>Actions</th></tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {products.map((p) => (
              <tr key={p.id}>
                <td className={td + " font-medium"}>{p.name}</td>
                <td className={td}>{taka(p.price)}</td>
                <td className={td}>{p.ram} GB · {p.storage}</td>
                <td className={td}>{p.source}</td>
                <td className={td}>
                  <button onClick={() => setProducts(products.filter((x) => x.id !== p.id))} className="text-rose-700 hover:underline">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
