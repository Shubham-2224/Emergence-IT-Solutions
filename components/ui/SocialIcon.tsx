import { brandLogos } from "@/data/brand-logos";

const labels: Record<string, string> = {
  linkedin: "LinkedIn",
  github: "GitHub",
  instagram: "Instagram",
  x: "X (Twitter)",
  facebook: "Facebook",
  youtube: "YouTube",
};

export function SocialIcon({ network, url }: { network: string; url: string }) {
  const logo = brandLogos[network];
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${labels[network] ?? network} (opens in a new tab)`}
      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-all hover:-translate-y-0.5 hover:border-sky/50 hover:text-white"
    >
      {logo && (
        <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="currentColor" aria-hidden="true">
          <path d={logo.path} />
        </svg>
      )}
    </a>
  );
}
