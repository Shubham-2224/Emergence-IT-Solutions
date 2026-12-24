"use client";

import { useEffect, useState } from "react";
import { ArrowUp, Mail, Phone } from "lucide-react";

interface Props {
  whatsappHref: string;
  phoneHref: string;
  emailHref: string;
  whatsappIconPath: string;
}

const btn =
  "inline-flex h-12 w-12 items-center justify-center rounded-full shadow-[0_10px_25px_-8px_rgb(8_20_38/0.45)] transition-all duration-300 hover:-translate-y-0.5";

/**
 * Floating actions sit bottom-right with safe-area padding. Each contact button
 * renders only when the matching detail is configured in config/company.ts.
 */
export function FloatingContact({ whatsappHref, phoneHref, emailHref, whatsappIconPath }: Props) {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 flex flex-col items-end gap-3 sm:right-6"
      aria-label="Quick contact"
      role="complementary"
    >
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        tabIndex={showTop ? 0 : -1}
        className={`${btn} h-11 w-11 border border-slate-200 bg-white text-navy hover:text-electric ${
          showTop ? "visible opacity-100" : "invisible translate-y-3 opacity-0"
        }`}
      >
        <ArrowUp className="h-5 w-5" aria-hidden="true" />
      </button>
      {emailHref && (
        <a href={emailHref} aria-label="Send us an email" className={`${btn} hidden bg-navy text-white hover:bg-navy-700 sm:inline-flex`}>
          <Mail className="h-5 w-5" aria-hidden="true" />
        </a>
      )}
      {phoneHref && (
        <a href={phoneHref} aria-label="Call us" className={`${btn} bg-electric text-white hover:bg-electric-600`}>
          <Phone className="h-5 w-5" aria-hidden="true" />
        </a>
      )}
      {whatsappHref && (
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp (opens in a new tab)"
          className={`${btn} h-14 w-14 bg-[#25D366] text-white hover:bg-[#1ebe5a]`}
        >
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden="true">
            <path d={whatsappIconPath} />
          </svg>
        </a>
      )}
    </div>
  );
}
