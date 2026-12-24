"use client";

import { useState } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { automationWorkflows } from "@/data/automation";
import { Icon } from "@/components/ui/Icon";

export function AutomationWorkflowShowcase() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const workflow = automationWorkflows[selectedIndex];

  return (
    <div>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4" role="group" aria-label="Example automation workflows">
        {automationWorkflows.map((item, index) => {
          const selected = index === selectedIndex;
          return (
            <button
              key={item.title}
              type="button"
              aria-pressed={selected}
              onClick={() => setSelectedIndex(index)}
              className={`flex min-h-14 items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-colors ${
                selected
                  ? "border-electric bg-electric text-white shadow-[0_12px_30px_-18px_rgb(37_99_235/0.8)]"
                  : "border-slate-200 bg-white text-slate-700 hover:border-electric/40 hover:text-electric"
              }`}
            >
              <Icon name={item.icon} className="h-5 w-5 shrink-0" />
              {item.title}
            </button>
          );
        })}
      </div>

      <div className="mt-7 rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_20px_50px_-35px_rgb(8_20_38/0.28)] sm:p-8" aria-live="polite">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">
              <span className="h-px w-6 bg-electric" aria-hidden="true" />
              Example workflow
            </p>
            <h3 className="mt-3 text-xl font-bold text-ink sm:text-2xl">{workflow.title}</h3>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-muted">
            Illustrative workflow only, not a completed client project. The final steps depend on your software, approvals and data.
          </p>
        </div>

        <ol className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {workflow.steps.map((step, index) => (
            <li key={`${workflow.title}-${step.title}`} className="relative">
              <div className="flex h-full min-h-32 gap-3 rounded-2xl border border-slate-200 bg-surface p-4 sm:flex-col sm:justify-between sm:p-5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-electric/10 text-electric">
                  <Icon name={step.icon} className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-bold text-ink">{step.title}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">{step.detail}</p>
                </div>
              </div>
              {index < workflow.steps.length - 1 && (
                <>
                  <ArrowRight className="absolute -right-3 top-1/2 z-10 hidden h-5 w-5 -translate-y-1/2 text-electric lg:block" aria-hidden="true" />
                  <ArrowDown className="absolute -bottom-4 left-1/2 z-10 h-5 w-5 -translate-x-1/2 text-electric lg:hidden" aria-hidden="true" />
                </>
              )}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
