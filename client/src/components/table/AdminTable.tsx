import { fmtPrice } from "@/utils/format";

const activity = [
  {
    id: "GH-241104",
    customer: "Mina Chen",
    item: "Kind of Blue",
    total: 45,
    status: "Paid",
  },
  {
    id: "GH-241103",
    customer: "Aaron Lin",
    item: "Debut Carbon EVO",
    total: 499,
    status: "Packing",
  },
  {
    id: "GH-241102",
    customer: "Yuki Tan",
    item: "A Love Supreme",
    total: 48,
    status: "Paid",
  },
  {
    id: "GH-241101",
    customer: "Evan Wu",
    item: "PM6007",
    total: 799,
    status: "Shipped",
  },
];

const orderColumns = [
  { key: "order", label: "Order" },
  { key: "customer", label: "Customer" },
  { key: "item", label: "Item" },
  { key: "total", label: "Total" },
  { key: "status", label: "Status" },
] as const;

export default function AdminTable() {
  return (
    <table className="w-full border-collapse min-w-180">
      <thead>
        <tr>
          {orderColumns.map((col) => (
            <th key={col.key} className="table-th">
              {col.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {activity.map((row) => (
          <tr key={row.id}>
            <td className="p-4 border-t border-t-noir text-hurricane font-sans text-[0.75rem]">
              <strong className="font-medium text-milk">{row.id}</strong>
            </td>
            <td className="p-4 border-t border-t-noir text-hurricane font-sans text-[0.75rem]">
              {row.customer}
            </td>
            <td className="p-4 border-t border-t-noir text-hurricane font-sans text-[0.75rem]">
              {row.item}
            </td>
            <td className="p-4 border-t border-t-noir text-hurricane font-sans text-[0.75rem]">
              {fmtPrice(row.total)}
            </td>
            <td className="p-4 border-t border-t-noir text-hurricane font-sans text-[0.75rem]">
              <span className="inline-block px-2 py-[0.3rem] border border-noir text-vibrant-amber font-mono text-[0.55rem] tracking-[0.08em] uppercase">
                {row.status}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
