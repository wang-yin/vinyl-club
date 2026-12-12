import AdminTable from "@/components/table/AdminTable";

const metrics = [
  {
    label: "Gross revenue",
    value: "$18,420",
    change: "+12.4%",
    note: "vs. last 30 days",
  },
  {
    label: "Open orders",
    value: "24",
    change: "08 due",
    note: "awaiting dispatch",
  },
  {
    label: "Low stock",
    value: "07",
    change: "3 critical",
    note: "pieces need attention",
  },
  { label: "Members", value: "1,248", change: "+36", note: "this month" },
];

export default function AdminPage() {
  return (
    <>
      <div className="grid grid-cols-4 border border-noir mb-12">
        {metrics.map((metric) => (
          <article
            key={metric.label}
            className="p-6 border-r border-noir bg-king-kong"
          >
            <span className="block text-hurricane text-[0.6rem] font-mono tracking-widest uppercase">
              {metric.label}
            </span>
            <strong className="block font-medium text-[2rem] font-fraunces mt-4 mx-0 mb-5">
              {metric.value}
            </strong>
            <div className="flex justify-between gap-2 text-[0.58rem] font-mono">
              <b className="text-vibrant-amber font-normal">{metric.change}</b>
              <small className="text-whiskey-and-wine">{metric.note}</small>
            </div>
          </article>
        ))}
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)_240px] gap-8">
        <section>
          <div className="flex justify-between items-end mb-4">
            <div>
              <small className="text-vibrant-amber font-mono text-[0.55rem] tracking-[0.15em]">
                ORDER STREAM
              </small>
              <h2 className="font-medium text-[1.35rem] mt-[0.35rem] font-fraunces">
                Recent activity
              </h2>
            </div>
            <a
              href="/admin/orders"
              className="text-hurricane text-[0.68rem] font-sans"
            >
              View all
            </a>
          </div>
          <div className="overflow-x-auto border border-noir">
            <AdminTable />
          </div>
        </section>
        <aside className="border border-noir p-6 bg-king-kong">
          <small className="text-vibrant-amber text-[0.55rem] font-mono tracking-[.15em]">
            NEEDS ATTENTION
          </small>
          <h2 className="font-fraunces text-[1.35rem] font-medium mt-[0.35rem] mb-5">
            Today’s queue
          </h2>
          {[
            ["08", "Orders to dispatch"],
            ["03", "Payment reviews"],
            ["07", "Low-stock items"],
          ].map(([count, label]) => (
            <div
              key={label}
              className="flex items-baseline gap-4 py-4 border-t border-t-noir"
            >
              <strong className="text-vibrant-amber font-normal text-[1.25rem] font-mono ">
                {count}
              </strong>
              <span className="text-hurricane font-sans text-[0.72rem] ml-1.5">
                {label}
              </span>
            </div>
          ))}
          <p className="mt-4 p-4 bg-bg text-whiskey-and-wine font-mono text-[0.6rem] leading-[1.7]">
            Next carrier collection
            <br />
            <b className="text-milk font-normal">16:30 — Taipei</b>
          </p>
        </aside>
      </div>
    </>
  );
}
