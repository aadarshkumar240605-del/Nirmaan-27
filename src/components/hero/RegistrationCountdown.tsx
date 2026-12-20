"use client";

import { useSyncExternalStore } from "react";
import { REGISTRATION_DEADLINE_ISO } from "@/lib/content";

const DEADLINE_MS = Date.parse(REGISTRATION_DEADLINE_ISO);

const listeners = new Set<() => void>();
let intervalId: number | null = null;
let currentSecond = 0;

function subscribeSecond(cb: () => void) {
  listeners.add(cb);
  if (intervalId === null) {
    currentSecond = Math.floor(Date.now() / 1000);
    intervalId = window.setInterval(() => {
      currentSecond = Math.floor(Date.now() / 1000);
      listeners.forEach((fn) => fn());
    }, 1000);
  }
  return () => {
    listeners.delete(cb);
    if (listeners.size === 0 && intervalId !== null) {
      window.clearInterval(intervalId);
      intervalId = null;
    }
  };
}

function getClientSecond(): number | null {
  return currentSecond || Math.floor(Date.now() / 1000);
}

function getServerSecond(): number | null {
  return null;
}

function pad2(n: number) {
  return String(n).padStart(2, "0");
}

/**
 * Compact, hydration-safe live countdown to the IST registration deadline.
 * Automatically switches to "Registration Closed" once the deadline passes.
 */
export function RegistrationCountdown() {
  const nowSec = useSyncExternalStore(subscribeSecond, getClientSecond, getServerSecond);

  if (nowSec === null) {
    return (
      <div
        aria-label="Registration countdown loading"
        className="flex items-center justify-between gap-3 border-t border-ivory/10 pt-2.5 text-[0.68rem] text-ivory/50"
      >
        <span className="uppercase tracking-[0.2em]">Closes in</span>
        <span className="font-heading font-semibold tabular-nums tracking-wider text-peach/70">
          --d : --h : --m : --s
        </span>
      </div>
    );
  }

  const remainingSec = Math.max(0, Math.floor(DEADLINE_MS / 1000) - nowSec);

  if (remainingSec <= 0) {
    return (
      <div className="flex items-center justify-between gap-3 border-t border-ivory/10 pt-2.5 text-xs">
        <span className="text-[0.62rem] uppercase tracking-[0.2em] text-ivory/50">Status</span>
        <span className="font-heading font-semibold tracking-wide text-gold">
          Registration Closed
        </span>
      </div>
    );
  }

  const days = Math.floor(remainingSec / 86400);
  const hours = Math.floor((remainingSec % 86400) / 3600);
  const minutes = Math.floor((remainingSec % 3600) / 60);
  const seconds = remainingSec % 60;

  const units = [
    { value: pad2(days), label: "d" },
    { value: pad2(hours), label: "h" },
    { value: pad2(minutes), label: "m" },
    { value: pad2(seconds), label: "s" },
  ];

  return (
    <div
      aria-label={`Registration closes in ${days} days, ${hours} hours, ${minutes} minutes, ${seconds} seconds`}
      className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 border-t border-ivory/10 pt-2.5"
    >
      <span className="flex items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-ivory/55">
        <span
          aria-hidden="true"
          className="size-1.5 rounded-full bg-peach shadow-[0_0_8px_1px_rgb(243_181_142/0.7)]"
        />
        Closes in
      </span>

      <div className="flex items-center gap-1.5 font-heading text-xs font-semibold tabular-nums sm:text-[0.8rem]">
        {units.map((u, idx) => (
          <span key={u.label} className="inline-flex items-baseline gap-0.5">
            {idx > 0 && (
              <span aria-hidden="true" className="mr-1 text-gold/50">
                :
              </span>
            )}
            <span className="text-peach">{u.value}</span>
            <span className="text-[0.62rem] font-normal text-ivory/50">{u.label}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
