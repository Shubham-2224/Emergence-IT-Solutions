import { Icon } from "@/components/ui/Icon";
import { ArrowRight } from "lucide-react";

const nodes = [
  { title: "Business apps", icon: "LayoutDashboard", position: "col-start-1 row-start-1" },
  { title: "Workflow", icon: "Workflow", position: "col-start-2 row-start-1" },
  { title: "APIs", icon: "Plug", position: "col-start-3 row-start-1" },
  { title: "CRM / ERP", icon: "Database", position: "col-start-1 row-start-2" },
  { title: "AI agents", icon: "BrainCircuit", position: "col-start-2 row-start-2" },
  { title: "Data store", icon: "Server", position: "col-start-3 row-start-2" },
  { title: "Messages", icon: "MessagesSquare", position: "col-start-1 row-start-3" },
  { title: "Dashboards", icon: "ChartLine", position: "col-start-2 row-start-3" },
  { title: "Reports", icon: "ClipboardCheck", position: "col-start-3 row-start-3" },
] as const;

export function AutomationNetworkIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-[38rem]">
      <div className="absolute inset-8 rounded-full bg-electric/20 blur-3xl" aria-hidden="true" />
      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.035] p-4 shadow-[0_30px_90px_-40px_rgb(56_189_248/0.4)] backdrop-blur sm:p-6">
        <div className="mb-5 flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-bold text-white">Connected business systems</p>
            <p className="mt-1 text-xs text-slate-400">Illustrative automation blueprint</p>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-sky/20 bg-sky/10 px-3 py-1.5 text-xs font-semibold text-sky">
            <span className="h-1.5 w-1.5 rounded-full bg-sky animate-pulse-soft" aria-hidden="true" />
            Human-reviewed
          </span>
        </div>

        <div className="relative">
          <svg
            viewBox="0 0 600 420"
            className="pointer-events-none absolute inset-0 h-full w-full"
            fill="none"
            aria-hidden="true"
            preserveAspectRatio="none"
          >
            <path
              d="M92 68H300H508M92 210H300H508M92 352H300H508M92 68C190 68 190 210 300 210S410 352 508 352M508 68C410 68 410 210 300 210S190 352 92 352"
              stroke="url(#automation-flow)"
              strokeWidth="2"
              strokeDasharray="8 10"
              className="animate-dash motion-reduce:animate-none"
            />
            <defs>
              <linearGradient id="automation-flow" x1="92" y1="68" x2="508" y2="352" gradientUnits="userSpaceOnUse">
                <stop stopColor="#38BDF8" stopOpacity=".25" />
                <stop offset=".5" stopColor="#60A5FA" />
                <stop offset="1" stopColor="#38BDF8" stopOpacity=".25" />
              </linearGradient>
            </defs>
          </svg>
          <div className="relative grid aspect-[1.4/1] grid-cols-3 grid-rows-3 gap-2 sm:gap-4">
            {nodes.map((node) => {
              const featured = node.title === "AI agents";
              return (
                <div
                  key={node.title}
                  className={`${node.position} flex flex-col items-center justify-center gap-2 rounded-2xl border px-1 text-center shadow-lg backdrop-blur-sm sm:gap-2.5 sm:px-2 ${
                    featured
                      ? "animate-float border-sky/40 bg-navy-800/95 text-sky shadow-[0_15px_45px_-20px_rgb(56_189_248/0.6)] motion-reduce:animate-none"
                      : "border-white/10 bg-navy/90 text-slate-200"
                  }`}
                >
                  <Icon name={node.icon} className={featured ? "h-7 w-7 sm:h-8 sm:w-8" : "h-5 w-5 text-sky sm:h-6 sm:w-6"} />
                  <span className="text-[0.65rem] font-semibold leading-tight sm:text-xs">{node.title}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-[0.68rem] font-medium text-slate-300 sm:text-xs">
          {["Events", "Rules", "AI assist", "Review", "Action"].map((item, index) => (
            <span key={item} className="inline-flex items-center gap-2">
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1.5">{item}</span>
              {index < 4 && <ArrowRight className="h-3 w-3 text-sky" aria-hidden="true" />}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
