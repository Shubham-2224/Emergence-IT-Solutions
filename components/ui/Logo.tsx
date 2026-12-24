import Link from "next/link";
import Image from "next/image";
import { company } from "@/config/company";

export function Logo({ dark = false, className = "" }: { dark?: boolean; className?: string }) {
  return (
    <Link href="/" className={`group inline-flex items-center gap-3 ${className}`} aria-label={`${company.name} — Home`}>
      <Image
        src={dark ? "/images/logo-light.png" : "/logo.png"}
        alt=""
        width={436}
        height={134}
        className="h-12 w-auto shrink-0 transition-transform duration-300 group-hover:scale-[1.02]"
      />
    </Link>
  );
}
