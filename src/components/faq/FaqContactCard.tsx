"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Check, Copy, Mail } from "lucide-react";
import { contact } from "@/lib/content";

/** Compact metallic antique-gold & violet question-beacon motif */
function QueryMotif() {
  return (
    <svg viewBox="0 0 44 44" fill="none" aria-hidden="true" className="size-10 shrink-0">
      <defs>
        <linearGradient id="faq-motif-gold" x1="6" y1="6" x2="38" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F3B58E" />
          <stop offset="100%" stopColor="#B78B50" />
        </linearGradient>
      </defs>
      <rect
        x="2"
        y="2"
        width="40"
        height="40"
        rx="12"
        fill="#21113C"
        fillOpacity="0.85"
        stroke="url(#faq-motif-gold)"
        strokeOpacity="0.5"
        strokeWidth="1.2"
      />
      <circle cx="22" cy="22" r="14" stroke="#B78B50" strokeOpacity="0.22" strokeDasharray="2 3" />
      <path
        d="M18.75 17.5a3.35 3.35 0 0 1 6.55.9c0 2.05-2.3 2.7-2.85 3.85-.25.5-.3 1-.3 1.5"
        stroke="url(#faq-motif-gold)"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="22.15" cy="28.4" r="1.4" fill="#F3B58E" />
    </svg>
  );
}

function ContactEmailRow({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = useCallback(async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        const ta = document.createElement("textarea");
        ta.value = email;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      setCopied(true);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }, [email]);

  return (
    <li className="flex items-center justify-between gap-1.5 rounded-xl border border-ivory/10 bg-midnight/70 pl-3 pr-1.5 py-1.5 transition-colors duration-200 hover:border-gold/45">
      <a
        href={`mailto:${email}`}
        className="group/mail flex min-w-0 items-center gap-2 py-1 text-xs font-medium text-ivory/85 transition-colors duration-200 hover:text-peach focus-visible:outline-peach"
      >
        <Mail
          aria-hidden="true"
          className="size-3.5 shrink-0 text-gold transition-colors duration-200 group-hover/mail:text-peach"
        />
        <span className="relative truncate">
          {email}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-gold via-peach to-gold transition-transform duration-300 ease-out group-hover/mail:scale-x-100 group-focus-visible/mail:scale-x-100"
          />
        </span>
      </a>

      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? `Copied ${email}` : `Copy ${email}`}
        className={`grid size-7 shrink-0 cursor-pointer place-items-center rounded-lg transition-colors duration-200 focus-visible:outline-peach ${
          copied
            ? "bg-gold/20 text-peach"
            : "text-ivory/45 hover:bg-ivory/10 hover:text-peach"
        }`}
      >
        {copied ? (
          <Check aria-hidden="true" className="size-3.5" strokeWidth={2.2} />
        ) : (
          <Copy aria-hidden="true" className="size-3.5" />
        )}
      </button>
    </li>
  );
}

/**
 * Compact organiser contact panel placed at the bottom of the FAQ sidebar (desktop)
 * and below the accordion (mobile).
 */
export function FaqContactCard({ id, className = "" }: { id?: string; className?: string }) {
  return (
    <div
      id={id}
      className={`scroll-mt-24 relative overflow-hidden rounded-2xl border border-gold/25 bg-gradient-to-br from-violet-deep/75 via-midnight/95 to-midnight p-4 sm:p-5 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/55 to-transparent"
      />

      <div className="flex items-start gap-3">
        <QueryMotif />
        <div>
          <h3 className="font-heading text-sm font-bold text-ivory sm:text-base">
            {contact.heading}
          </h3>
          <p className="mt-0.5 text-xs leading-relaxed text-ivory/65">
            {contact.subtext}
          </p>
        </div>
      </div>

      <ul className="mt-4 space-y-2">
        {contact.emails.map((email) => (
          <ContactEmailRow key={email} email={email} />
        ))}
      </ul>
    </div>
  );
}
