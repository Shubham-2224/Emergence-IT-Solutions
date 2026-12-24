import type { Project } from "@/data/types";

const bar = "rounded-full bg-slate-200";

function Bars({ values, className = "" }: { values: number[]; className?: string }) {
  return (
    <div className={`flex items-end gap-1 ${className}`}>
      {values.map((v, i) => (
        <span key={i} className="flex-1 rounded-t-sm bg-gradient-to-t from-electric to-sky" style={{ height: `${v}%` }} />
      ))}
    </div>
  );
}

function Inner({ visual }: { visual: Project["visual"] }) {
  switch (visual) {
    case "website":
      return (
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between">
            <span className="h-2 w-10 rounded-full bg-electric" />
            <div className="flex gap-1.5">
              {[0, 1, 2, 3].map((i) => (
                <span key={i} className={`h-1.5 w-6 ${bar}`} />
              ))}
            </div>
          </div>
          <div className="mt-4 rounded-lg bg-navy p-4">
            <span className="block h-2.5 w-3/4 rounded-full bg-white/80" />
            <span className="mt-2 block h-2.5 w-1/2 rounded-full bg-sky" />
            <span className="mt-3 block h-4 w-16 rounded-md bg-electric" />
          </div>
          <div className="mt-3 grid flex-1 grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className="rounded-md border border-slate-200 p-2">
                <span className="block h-3 w-3 rounded bg-electric/20" />
                <span className={`mt-2 block h-1.5 w-4/5 ${bar}`} />
                <span className={`mt-1 block h-1.5 w-3/5 ${bar}`} />
              </div>
            ))}
          </div>
        </div>
      );
    case "crm":
      return (
        <div className="grid h-full grid-cols-4 gap-2">
          {["New", "Contacted", "Proposal", "Won"].map((stage, c) => (
            <div key={stage} className="rounded-md bg-slate-100 p-1.5">
              <div className="text-[0.5rem] font-semibold uppercase text-slate-500">{stage}</div>
              {Array.from({ length: 3 - (c % 2) }).map((_, i) => (
                <div key={i} className="mt-1.5 rounded bg-white p-1.5 shadow-sm">
                  <span className={`block h-1.5 w-4/5 ${c === 3 ? "bg-emerald-400" : "bg-electric/60"} rounded-full`} />
                  <span className={`mt-1 block h-1 w-1/2 ${bar}`} />
                </div>
              ))}
            </div>
          ))}
        </div>
      );
    case "erp":
      return (
        <div className="flex h-full flex-col gap-2">
          <div className="grid grid-cols-4 gap-2">
            {["Purchase", "Stock", "Sales", "Accounts"].map((m) => (
              <div key={m} className="rounded-md bg-electric/8 p-1.5 text-center text-[0.5rem] font-semibold text-electric">
                {m}
              </div>
            ))}
          </div>
          <div className="flex-1 rounded-md border border-slate-200">
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i} className="flex items-center gap-2 border-b border-slate-100 px-2 py-1.5 last:border-0">
                <span className={`h-1.5 w-1/4 ${bar}`} />
                <span className={`h-1.5 w-1/5 ${bar}`} />
                <span className={`ml-auto h-2.5 w-10 rounded-full ${i % 2 ? "bg-emerald-200" : "bg-amber-200"}`} />
              </div>
            ))}
          </div>
        </div>
      );
    case "attendance":
      return (
        <div className="grid h-full grid-cols-[1fr_1.3fr] gap-3">
          <div className="flex flex-col items-center justify-center rounded-lg bg-navy p-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-full border-4 border-sky/30 border-t-sky">
              <span className="text-[0.6rem] font-bold text-white">09:02</span>
            </div>
            <span className="mt-3 rounded-md bg-electric px-3 py-1 text-[0.5rem] font-semibold text-white">Check in</span>
          </div>
          <div className="grid grid-cols-7 content-start gap-1">
            {Array.from({ length: 28 }).map((_, i) => (
              <span
                key={i}
                className={`aspect-square rounded-sm ${i % 7 === 6 ? "bg-slate-100" : i === 11 ? "bg-amber-300" : i === 18 ? "bg-rose-300" : "bg-emerald-300"}`}
              />
            ))}
          </div>
        </div>
      );
    case "library":
      return (
        <div className="flex h-full flex-col gap-2">
          <div className="flex items-center gap-2 rounded-md border border-slate-200 px-2 py-1.5">
            <span className="h-2 w-2 rounded-full border border-slate-400" />
            <span className={`h-1.5 w-1/3 ${bar}`} />
          </div>
          <div className="flex flex-1 items-end gap-1.5 rounded-md bg-slate-50 p-2">
            {[70, 90, 60, 80, 100, 65, 85, 75, 95, 55].map((h, i) => (
              <span
                key={i}
                className={`flex-1 rounded-sm ${["bg-electric", "bg-sky", "bg-navy", "bg-emerald-400", "bg-amber-400"][i % 5]}`}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
          <div className="flex justify-between text-[0.5rem] font-semibold text-slate-500">
            <span>Issued · Due soon</span>
            <span className="text-electric">Renew</span>
          </div>
        </div>
      );
    case "chatbot":
      return (
        <div className="flex h-full flex-col justify-end gap-2">
          <div className="max-w-[75%] self-end rounded-xl rounded-br-sm bg-electric px-3 py-2">
            <span className="block h-1.5 w-24 rounded-full bg-white/80" />
          </div>
          <div className="max-w-[85%] rounded-xl rounded-bl-sm bg-slate-100 px-3 py-2">
            <span className={`block h-1.5 w-32 ${bar} bg-slate-300`} />
            <span className={`mt-1.5 block h-1.5 w-24 ${bar} bg-slate-300`} />
            <span className="mt-2 inline-block rounded bg-sky/20 px-1.5 text-[0.45rem] font-semibold text-electric">Source: policy.pdf</span>
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-slate-200 px-2 py-1.5">
            <span className={`h-1.5 flex-1 ${bar}`} />
            <span className="h-4 w-4 rounded-md bg-electric" />
          </div>
        </div>
      );
    case "analytics":
      return (
        <div className="grid h-full grid-cols-[1.4fr_1fr] gap-2">
          <div className="flex flex-col rounded-md border border-slate-200 p-2">
            <span className={`h-1.5 w-1/3 ${bar}`} />
            <Bars values={[40, 55, 45, 70, 62, 80, 74, 92]} className="mt-2 flex-1" />
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex flex-1 items-center justify-center rounded-md border border-slate-200">
              <div className="h-12 w-12 rounded-full" style={{ background: "conic-gradient(#2563EB 0 45%, #38BDF8 45% 75%, #081426 75% 100%)" }} />
            </div>
            <div className="rounded-md bg-navy p-2">
              <span className="block h-1.5 w-1/2 rounded-full bg-white/60" />
              <span className="mt-1.5 block h-2.5 w-3/4 rounded-full bg-sky" />
            </div>
          </div>
        </div>
      );
    case "ecommerce":
      return (
        <div className="grid h-full grid-cols-3 gap-2">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex flex-col rounded-md border border-slate-200 p-1.5">
              <span className={`flex-1 rounded ${["bg-sky/25", "bg-electric/20", "bg-amber-200/70"][i % 3]}`} />
              <span className={`mt-1.5 block h-1.5 w-3/4 ${bar}`} />
              <div className="mt-1 flex items-center justify-between">
                <span className="h-1.5 w-1/3 rounded-full bg-electric/60" />
                <span className="h-2.5 w-2.5 rounded bg-electric" />
              </div>
            </div>
          ))}
        </div>
      );
  }
}

/** Original illustrative preview for demo projects (no screenshots of client work). */
export function ProjectIllustration({ project }: { project: Project }) {
  return (
    <div
      className="relative overflow-hidden rounded-xl bg-gradient-to-br from-[#eef4ff] via-white to-[#e6f6fe] p-4 sm:p-5"
      role="img"
      aria-label={`Illustrative preview of the ${project.name} demo concept`}
    >
      <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-sky/20 blur-2xl" aria-hidden="true" />
      <div className="relative rounded-lg border border-slate-200 bg-white shadow-[0_18px_40px_-22px_rgb(8_20_38/0.45)]" aria-hidden="true">
        <div className="flex items-center gap-1 border-b border-slate-100 px-2.5 py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
          <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
          <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
          <span className="ml-2 h-1.5 w-20 rounded-full bg-slate-100" />
        </div>
        <div className="h-40 p-3 sm:h-44">
          <Inner visual={project.visual} />
        </div>
      </div>
    </div>
  );
}
