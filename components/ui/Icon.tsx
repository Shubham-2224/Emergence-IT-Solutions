import { icons, type IconName } from "@/lib/icons";

export function Icon({ name, className = "h-5 w-5", strokeWidth = 1.8 }: { name: IconName; className?: string; strokeWidth?: number }) {
  const Component = icons[name];
  return <Component className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}

export function IconBadge({ name, dark = false, size = "md" }: { name: IconName; dark?: boolean; size?: "sm" | "md" | "lg" }) {
  const box = size === "lg" ? "h-14 w-14 rounded-2xl" : size === "sm" ? "h-9 w-9 rounded-lg" : "h-12 w-12 rounded-xl";
  const icon = size === "lg" ? "h-7 w-7" : size === "sm" ? "h-4.5 w-4.5" : "h-6 w-6";
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center ${box} ${
        dark
          ? "bg-white/5 text-sky ring-1 ring-white/10"
          : "bg-gradient-to-br from-electric/10 to-sky/15 text-electric ring-1 ring-electric/15"
      }`}
    >
      <Icon name={name} className={icon} />
    </span>
  );
}
