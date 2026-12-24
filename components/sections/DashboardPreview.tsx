import type { DashboardPreview as Preview, PreviewTone } from "@/data/types";
import { Icon } from "@/components/ui/Icon";
import type { IconName } from "@/lib/icons";

const tones: Record<PreviewTone, string> = {
  blue: "bg-electric/10 text-electric",
  green: "bg-emerald-500/10 text-emerald-700",
  amber: "bg-amber-500/15 text-amber-700",
  slate: "bg-slate-500/10 text-slate-600",
};

/** Illustrative dashboard mock-up rendered from sample data. Clearly labelled as a preview. */
export function DashboardPreview({ preview, icon, appName }: { preview: Preview; icon: IconName; appName: string }) {
  const max = Math.max(...preview.chart);
  return (
    <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_30px_70px_-30px_rgb(8_20_38/0.35)]">
      <div className="flex items-center gap-3 border-b border-slate-100 bg-surface px-4 py-3">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
        </div>
        <span className="truncate text-xs font-medium text-slate-500">{appName} — {preview.title}</span>
        <span className="ml-auto shrink-0 rounded-full bg-amber-100 px-2.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wide text-amber-800">
          Sample data
        </span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-[3.25rem_1fr]">
        <div className="hidden flex-col items-center gap-3 border-r border-slate-100 bg-navy py-4 sm:flex" aria-hidden="true">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-electric text-white">
            <Icon name={icon} className="h-4 w-4" />
          </span>
          {["LayoutDashboard", "Users", "ChartColumn", "Settings2"].map((n) => (
            <span key={n} className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400">
              <Icon name={n as IconName} className="h-4 w-4" />
            </span>
          ))}
        </div>
        <div className="p-4 sm:p-5">
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {preview.metrics.map((m) => (
              <div key={m.label} className="rounded-xl border border-slate-100 p-3">
                <div className="truncate text-[0.68rem] font-medium uppercase tracking-wide text-slate-500">{m.label}</div>
                <div className="mt-1 font-display text-lg font-bold text-ink">{m.value}</div>
                <div className="truncate text-[0.68rem] font-medium text-emerald-700">{m.trend}</div>
              </div>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[1.2fr_1fr]">
            <div className="rounded-xl border border-slate-100 p-4">
              <div className="text-xs font-semibold text-slate-600">{preview.chartLabel}</div>
              <div className="mt-4 flex h-32 items-end gap-1.5">
                {preview.chart.map((v, i) => (
                  <span
                    key={i}
                    className="flex-1 rounded-t-md bg-gradient-to-t from-electric to-sky opacity-90"
                    style={{ height: `${Math.max(8, (v / max) * 100)}%` }}
                  />
                ))}
              </div>
            </div>
            <div className="rounded-xl border border-slate-100 p-4">
              <div className="text-xs font-semibold text-slate-600">{preview.listTitle}</div>
              <ul className="mt-3 space-y-2.5">
                {preview.rows.map((r) => (
                  <li key={r.primary} className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="truncate text-sm font-medium text-ink">{r.primary}</div>
                      <div className="truncate text-xs text-slate-500">{r.secondary}</div>
                    </div>
                    <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-[0.68rem] font-semibold ${tones[r.tone]}`}>{r.status}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="border-t border-slate-100 px-4 py-2.5 text-xs text-slate-500">
        Illustrative preview with sample data. Final screens are designed around your requirements.
      </figcaption>
    </figure>
  );
}
