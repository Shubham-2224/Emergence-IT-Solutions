import { BrainCircuit, Cloud, CodeXml, ShieldCheck, Workflow } from "lucide-react";

/**
 * Original, code-drawn hero illustration: a software dashboard with a code
 * editor, cloud, AI and automation nodes. Pure SVG/CSS — no image downloads.
 */
export function HeroIllustration() {
  return (
    <div className="relative mx-auto aspect-[1/1] w-full max-w-[34rem] select-none" aria-hidden="true">
      {/* Orbit rings */}
      <div className="absolute inset-[6%] rounded-full border border-white/[0.07]" />
      <div className="absolute inset-[18%] animate-spin-slow rounded-full border border-dashed border-sky/20" />

      {/* Connection lines */}
      <svg viewBox="0 0 500 500" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="hero-line" x1="0" x2="1">
            <stop offset="0" stopColor="#38BDF8" stopOpacity="0" />
            <stop offset="0.5" stopColor="#38BDF8" stopOpacity="0.8" />
            <stop offset="1" stopColor="#2563EB" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g fill="none" stroke="url(#hero-line)" strokeWidth="1.5" strokeDasharray="6 8" className="animate-dash">
          <path d="M70 95 C 150 120, 170 170, 210 190" />
          <path d="M440 120 C 380 140, 360 170, 330 190" />
          <path d="M60 400 C 120 380, 150 350, 190 330" />
          <path d="M445 395 C 400 380, 360 360, 330 340" />
        </g>
      </svg>

      {/* Main dashboard window */}
      <div className="absolute left-[4%] right-[4%] top-[24%] sm:left-[14%] sm:right-[10%] animate-float-slow rounded-2xl border border-white/10 bg-navy-800/90 p-4 shadow-[0_40px_80px_-30px_rgb(37_99_235/0.55)] backdrop-blur">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#f87171]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#fbbf24]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#34d399]" />
          <span className="ml-3 h-2 w-24 rounded-full bg-white/10" />
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2.5">
          {[
            ["Revenue", "w-12", "bg-sky"],
            ["Orders", "w-9", "bg-electric"],
            ["Tasks", "w-10", "bg-emerald-400"],
          ].map(([label, w, c]) => (
            <div key={label} className="rounded-lg border border-white/5 bg-white/[0.04] p-2.5">
              <div className="text-[0.55rem] font-medium uppercase tracking-wider text-slate-400">{label}</div>
              <div className={`mt-2 h-2 ${w} rounded-full ${c}`} />
              <div className="mt-1.5 h-1.5 w-8 rounded-full bg-white/10" />
            </div>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-[1.6fr_1fr] gap-2.5">
          <div className="rounded-lg border border-white/5 bg-white/[0.04] p-2.5">
            <svg viewBox="0 0 200 80" className="h-20 w-full">
              <defs>
                <linearGradient id="hero-area" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#38BDF8" stopOpacity="0.45" />
                  <stop offset="1" stopColor="#38BDF8" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M0 62 L25 55 L50 58 L75 40 L100 44 L125 28 L150 32 L175 16 L200 20 L200 80 L0 80Z" fill="url(#hero-area)" />
              <path d="M0 62 L25 55 L50 58 L75 40 L100 44 L125 28 L150 32 L175 16 L200 20" fill="none" stroke="#38BDF8" strokeWidth="2.2" strokeLinejoin="round" />
              <circle cx="175" cy="16" r="3.5" fill="#fff" className="animate-pulse-soft" />
            </svg>
          </div>
          <div className="flex items-end gap-1.5 rounded-lg border border-white/5 bg-white/[0.04] p-2.5">
            {[45, 70, 55, 85, 60, 95].map((h, i) => (
              <span key={i} className="flex-1 rounded-sm bg-gradient-to-t from-electric to-sky" style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
      </div>

      {/* Code editor card */}
      <div className="absolute left-0 top-[6%] hidden w-[46%] animate-float sm:block rounded-xl border border-white/10 bg-navy-950/95 p-3.5 font-mono text-[0.6rem] leading-relaxed shadow-2xl sm:text-[0.66rem]">
        <div className="mb-2 flex items-center gap-1.5 text-slate-500">
          <CodeXml className="h-3.5 w-3.5 text-sky" /> app.py
        </div>
        <div>
          <span className="text-[#c084fc]">def</span> <span className="text-sky">automate</span>
          <span className="text-slate-300">(task):</span>
        </div>
        <div className="pl-3">
          <span className="text-[#c084fc]">return</span> <span className="text-emerald-300">ai</span>
          <span className="text-slate-300">.solve(task)</span>
          <span className="ml-0.5 inline-block h-3 w-1.5 translate-y-0.5 animate-blink bg-sky" />
        </div>
      </div>

      {/* AI node */}
      <div className="absolute right-[2%] top-[12%] flex animate-float items-center gap-2.5 rounded-xl border border-white/10 bg-navy-800/95 px-3.5 py-2.5 shadow-2xl [animation-delay:1.2s]">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#8b5cf6] to-electric text-white">
          <BrainCircuit className="h-4.5 w-4.5" />
        </span>
        <div>
          <div className="text-[0.7rem] font-semibold text-white">AI Engine</div>
          <div className="text-[0.6rem] text-emerald-300">● Processing</div>
        </div>
      </div>

      {/* Cloud node */}
      <div className="absolute bottom-[10%] left-[3%] flex animate-float-slow items-center gap-2.5 rounded-xl border border-white/10 bg-navy-800/95 px-3.5 py-2.5 shadow-2xl [animation-delay:0.6s]">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-sky to-electric text-white">
          <Cloud className="h-4.5 w-4.5" />
        </span>
        <div>
          <div className="text-[0.7rem] font-semibold text-white">Cloud Deploy</div>
          <div className="mt-1 h-1.5 w-20 overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-4/5 rounded-full bg-sky" />
          </div>
        </div>
      </div>

      {/* Automation node */}
      <div className="absolute bottom-[8%] right-[3%] hidden animate-float sm:flex items-center gap-2.5 rounded-xl border border-white/10 bg-navy-800/95 px-3.5 py-2.5 shadow-2xl [animation-delay:2s]">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-400 to-teal-600 text-white">
          <Workflow className="h-4.5 w-4.5" />
        </span>
        <div>
          <div className="text-[0.7rem] font-semibold text-white">Workflow</div>
          <div className="text-[0.6rem] text-slate-400">Automated</div>
        </div>
      </div>

      {/* Security badge */}
      <div className="absolute left-[42%] top-[0%] hidden animate-pulse-soft sm:inline-flex items-center gap-1.5 rounded-full border border-sky/30 bg-sky/10 px-3 py-1 text-[0.6rem] font-semibold text-sky">
        <ShieldCheck className="h-3.5 w-3.5" /> Secure by design
      </div>
    </div>
  );
}
