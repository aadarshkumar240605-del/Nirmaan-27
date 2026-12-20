import { Check, ExternalLink } from "lucide-react";
import { registrationUrl, type FaqItem } from "@/lib/content";

/**
 * Structured renderer for FAQ answers supporting paragraphs, quoted principles,
 * key-value date schedules, disqualification lists, inline Unstop links,
 * and the visually organised Grand Finale checklist.
 */
export function FaqAnswerBody({ item }: { item: FaqItem }) {
  const isExternalReg = registrationUrl.startsWith("http");

  return (
    <div className="space-y-2.5 text-sm leading-relaxed text-ivory/75 sm:text-[0.95rem]">
      {item.paragraphs?.map((text, idx) => (
        <p key={idx}>{text}</p>
      ))}

      {item.quote && (
        <p className="mt-2 border-l-2 border-gold/55 bg-violet-deep/30 py-2 pl-3.5 pr-3 text-xs leading-relaxed text-ivory/90 sm:text-sm">
          {item.quote}
        </p>
      )}

      {item.linkText && (
        <p>
          {item.linkText.before}
          <a
            href={registrationUrl}
            target={isExternalReg ? "_blank" : undefined}
            rel={isExternalReg ? "noopener noreferrer" : undefined}
            className="inline-flex items-center gap-1 font-medium text-peach underline decoration-gold/60 underline-offset-4 transition-colors hover:text-ivory hover:decoration-peach"
          >
            <span>{item.linkText.label}</span>
            {isExternalReg && <ExternalLink aria-hidden="true" className="size-3.5" />}
          </a>
          {item.linkText.after}
        </p>
      )}

      {item.dates && (
        <dl className="space-y-2 pt-0.5">
          {item.dates.map((row) => (
            <div
              key={row.label}
              className="flex flex-col gap-0.5 border-l border-gold/35 pl-3 sm:flex-row sm:items-baseline sm:gap-2"
            >
              <dt className="shrink-0 font-heading text-xs font-semibold text-peach sm:text-[0.82rem]">
                {row.label}:
              </dt>
              <dd className="text-sm text-ivory/80">{row.value}</dd>
            </div>
          ))}
        </dl>
      )}

      {item.lead && <p className="font-medium text-ivory/90">{item.lead}</p>}

      {item.bullets && (
        <ul className="space-y-1.5 pt-0.5">
          {item.bullets.map((b) => (
            <li key={b} className="flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className="mt-[0.55em] size-1.5 shrink-0 rotate-45 bg-gold"
              />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      )}

      {item.checklist && (
        <div className="grid gap-3 pt-1 sm:grid-cols-2">
          <div className="rounded-xl border border-gold/30 bg-violet-deep/35 p-3.5">
            <p className="font-heading text-[0.68rem] font-bold uppercase tracking-[0.22em] text-peach">
              Mandatory
            </p>
            <ul className="mt-2.5 space-y-2">
              {item.checklist.mandatory.map((entry) => (
                <li key={entry} className="flex items-start gap-2 text-xs text-ivory/85 sm:text-sm">
                  <Check aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-peach" strokeWidth={2.2} />
                  <span>{entry}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-ivory/10 bg-ivory/[0.03] p-3.5">
            <p className="font-heading text-[0.68rem] font-bold uppercase tracking-[0.22em] text-gold">
              Recommended
            </p>
            <ul className="mt-2.5 space-y-2">
              {item.checklist.recommended.map((entry) => (
                <li key={entry} className="flex items-start gap-2 text-xs text-ivory/80 sm:text-sm">
                  <Check aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-gold" strokeWidth={2.2} />
                  <span>{entry}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
