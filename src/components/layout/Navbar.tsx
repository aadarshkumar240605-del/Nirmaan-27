"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { brand, navLinks, registrationUrl } from "@/lib/content";
import { Button } from "@/components/ui/Button";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-gold/20 bg-[#05030B]/85 shadow-[0_6px_28px_-12px_rgb(0_0_0/0.8)] backdrop-blur-xl"
          : "border-b border-ivory/[0.06] bg-[#05030B]/45 backdrop-blur-md"
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link href="/" aria-label="SPARC × SheBuilds — home" className="flex items-center gap-2.5 font-heading">
          <span className="text-base font-bold tracking-[0.18em] text-ivory sm:text-lg">{brand.organiser}</span>
          <span aria-hidden className="h-4 w-px bg-gold/60" />
          <span className="text-base font-semibold text-peach sm:text-lg">{brand.initiative}</span>
        </Link>

        <ul className="hidden items-center gap-5 lg:flex xl:gap-6">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={`/${l.href}`}
                className="group relative py-1 text-sm text-ivory/72 transition-colors duration-200 hover:text-peach"
              >
                <span>{l.label}</span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-gold to-peach transition-transform duration-300 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
                />
              </a>
            </li>
          ))}
          <li>
            <Link
              href="/problem-statements"
              className="inline-flex items-center rounded-full border border-gold/45 bg-gold/[0.08] px-3 py-1 font-heading text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-peach transition-all duration-200 hover:border-peach/70 hover:bg-gold/[0.16] hover:text-ivory focus-visible:outline-peach"
            >
              Problem Statements
            </Link>
          </li>
        </ul>

        <div className="flex items-center gap-2">
          <Button href={registrationUrl} className="hidden !min-h-10 !px-5 shadow-[0_0_24px_-6px_#B78B50] ring-1 ring-gold/60 sm:inline-flex">
            Register Now
          </Button>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-12 items-center justify-center rounded-full text-ivory hover:bg-ivory/10 lg:hidden"
          >
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 h-[calc(100dvh-4rem)] overflow-y-auto bg-midnight/95 px-5 pb-10 pt-6 backdrop-blur-xl lg:hidden"
          >
            <ul className="flex flex-col">
              {navLinks.map((l) => (
                <li key={l.href} className="border-b border-ivory/10">
                  <a
                    href={`/${l.href}`}
                    onClick={() => setOpen(false)}
                    className="flex min-h-14 items-center font-heading text-xl text-ivory"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="border-b border-gold/25">
                <Link
                  href="/problem-statements"
                  onClick={() => setOpen(false)}
                  className="flex min-h-14 items-center justify-between font-heading text-lg font-semibold uppercase tracking-[0.14em] text-peach"
                >
                  <span>Problem Statements</span>
                  <span aria-hidden className="size-1.5 rotate-45 bg-gold" />
                </Link>
              </li>
            </ul>
            <Button href={registrationUrl} onClick={() => setOpen(false)} className="mt-8 w-full">
              Register Now
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
