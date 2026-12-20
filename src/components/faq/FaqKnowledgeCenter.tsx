"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { faqCategories, type FaqCategory, type FaqItem } from "@/lib/content";
import { FaqAnswerBody } from "./FaqAnswerBody";
import { FaqContactCard } from "./FaqContactCard";

type CategoryFilter = "all" | FaqCategory["id"];

const EASE = [0.16, 1, 0.3, 1] as const;

const TOTAL_COUNT = faqCategories.reduce((sum, cat) => sum + cat.items.length, 0);

const SIDEBAR_OPTIONS: { id: CategoryFilter; label: string; count: number }[] = [
  { id: "all", label: "All Questions", count: TOTAL_COUNT },
  ...faqCategories.map((c) => ({ id: c.id as CategoryFilter, label: c.label, count: c.items.length })),
];

function PlusMinusIcon({ isOpen, reduce }: { isOpen: boolean; reduce: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`relative grid size-7 shrink-0 place-items-center rounded-full border transition-colors duration-250 sm:size-8 ${
        isOpen
          ? "border-peach/65 bg-violet-deep/85 text-peach shadow-[0_0_16px_-4px_rgb(243_181_142/0.5)]"
          : "border-ivory/15 bg-ivory/[0.03] text-ivory/70 group-hover:border-gold/50 group-hover:text-peach"
      }`}
    >
      <span className="absolute h-[1.5px] w-2.5 rounded-full bg-current sm:w-3" />
      <motion.span
        className="absolute h-2.5 w-[1.5px] rounded-full bg-current sm:h-3"
        initial={false}
        animate={{
          rotate: isOpen ? 90 : 0,
          scaleY: isOpen ? 0 : 1,
          opacity: isOpen ? 0 : 1,
        }}
        transition={{ duration: reduce ? 0.05 : 0.22, ease: EASE }}
      />
    </span>
  );
}

function AccordionRow({
  item,
  number,
  isOpen,
  onToggle,
  reduce,
}: {
  item: FaqItem;
  number: string;
  isOpen: boolean;
  onToggle: () => void;
  reduce: boolean;
}) {
  const panelId = `faq-panel-${item.id}`;
  const buttonId = `faq-trigger-${item.id}`;

  return (
    <div
      className={`group relative transition-colors duration-250 ${
        isOpen
          ? "bg-gradient-to-r from-violet-deep/55 via-violet-deep/20 to-transparent"
          : "hover:bg-ivory/[0.02]"
      }`}
    >
      {/* Animated antique-gold left accent line on active question */}
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{ scaleY: isOpen ? 1 : 0, opacity: isOpen ? 1 : 0 }}
        transition={{ duration: reduce ? 0.06 : 0.28, ease: EASE }}
        className="pointer-events-none absolute inset-y-0 left-0 w-[2px] origin-top bg-gradient-to-b from-peach via-gold to-gold/40 shadow-[0_0_10px_1px_rgb(183_139_80/0.5)]"
      />

      <h4>
        <button
          id={buttonId}
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex min-h-[3.25rem] w-full cursor-pointer items-center justify-between gap-4 px-3.5 py-3.5 text-left transition-colors duration-200 focus-visible:outline-peach sm:px-4 sm:py-4"
        >
          <span className="flex items-baseline gap-3">
            <span
              className={`w-6 shrink-0 font-heading text-[0.7rem] font-semibold tabular-nums tracking-[0.16em] transition-colors duration-200 ${
                isOpen ? "text-peach" : "text-gold/70 group-hover:text-gold"
              }`}
            >
              {number}
            </span>
            <span
              className={`font-heading text-sm font-semibold leading-snug transition-colors duration-200 sm:text-[0.98rem] ${
                isOpen ? "text-ivory" : "text-ivory/85 group-hover:text-peach"
              }`}
            >
              {item.q}
            </span>
          </span>

          <PlusMinusIcon isOpen={isOpen} reduce={reduce} />
        </button>
      </h4>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            animate={reduce ? { opacity: 1 } : { height: "auto", opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: reduce ? 0.1 : 0.26, ease: EASE }}
            className="overflow-hidden"
          >
            <div className="pb-4 pl-[3.125rem] pr-4 sm:pb-5 sm:pl-[3.25rem] sm:pr-10">
              <FaqAnswerBody item={item} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FaqKnowledgeCenter() {
  const reduce = useReducedMotion() ?? false;
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("hackathon");
  const [openId, setOpenId] = useState<string | null>("hackathon-1");

  const handleSelectCategory = (id: CategoryFilter) => {
    setSelectedCategory(id);
    if (id === "all") return;
    const cat = faqCategories.find((c) => c.id === id);
    if (cat && cat.items.length > 0) {
      // Keep current open question if it belongs to the selected category; otherwise open the first
      const stillVisible = cat.items.some((i) => i.id === openId);
      if (!stillVisible) setOpenId(cat.items[0].id);
    }
  };

  const handleToggleQuestion = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const visibleGroups =
    selectedCategory === "all"
      ? faqCategories
      : faqCategories.filter((c) => c.id === selectedCategory);

  return (
    <div id="participate" className="scroll-mt-24 grid gap-6 lg:grid-cols-[17.5rem_1fr] lg:items-start lg:gap-10 xl:grid-cols-[18.5rem_1fr] xl:gap-12">
      {/* Mobile / tablet horizontally scrollable category selector */}
      <nav aria-label="FAQ categories" className="min-w-0 lg:hidden">
        <div className="flex gap-2 overflow-x-auto pb-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {SIDEBAR_OPTIONS.map((opt) => {
            const active = selectedCategory === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={active}
                onClick={() => handleSelectCategory(opt.id)}
                className={`inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-2 rounded-full border px-3.5 text-xs font-medium transition-colors duration-200 focus-visible:outline-peach sm:text-sm ${
                  active
                    ? "border-gold/65 bg-violet-deep/80 text-peach shadow-[0_0_18px_-6px_rgb(183_139_80/0.55)]"
                    : "border-ivory/12 bg-ivory/[0.03] text-ivory/70 hover:border-gold/35 hover:text-ivory"
                }`}
              >
                <span className="font-heading">{opt.label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[0.65rem] tabular-nums ${
                    active ? "bg-gold/25 text-peach" : "bg-ivory/10 text-ivory/55"
                  }`}
                >
                  {opt.count}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Desktop left sidebar: categories + compact contact panel */}
      <aside className="hidden lg:sticky lg:top-24 lg:flex lg:flex-col lg:gap-5">
        <nav aria-label="FAQ categories">
          <ul className="space-y-1.5">
            {SIDEBAR_OPTIONS.map((opt) => {
              const active = selectedCategory === opt.id;
              return (
                <li key={opt.id}>
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleSelectCategory(opt.id)}
                    className={`group flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-all duration-200 focus-visible:outline-peach ${
                      active
                        ? "border-gold/55 bg-violet-deep/70 text-ivory shadow-[0_0_24px_-10px_rgb(183_139_80/0.55)]"
                        : "border-transparent bg-transparent text-ivory/65 hover:border-ivory/10 hover:bg-ivory/[0.04] hover:text-ivory"
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className={`h-3.5 w-[2px] rounded-full transition-all duration-200 ${
                          active ? "bg-peach opacity-100" : "bg-gold/40 opacity-0 group-hover:opacity-60"
                        }`}
                      />
                      <span className="font-heading text-sm font-medium">{opt.label}</span>
                    </span>

                    <span
                      className={`min-w-6 rounded-full px-2 py-0.5 text-center font-heading text-[0.7rem] font-semibold tabular-nums transition-colors ${
                        active
                          ? "bg-gold/25 text-peach"
                          : "bg-ivory/[0.06] text-ivory/50 group-hover:text-ivory/80"
                      }`}
                    >
                      {opt.count}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <FaqContactCard id="contact" />
      </aside>

      {/* Right content area: numbered single-open accordion with smooth category switch */}
      <div className="min-w-0">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={selectedCategory}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: reduce ? 0.1 : 0.22, ease: EASE }}
            className="space-y-6"
          >
            {visibleGroups.map((group) => (
              <div key={group.id}>
                <div className="mb-2.5 flex items-center justify-between gap-3">
                  <h3 className="flex items-center gap-2.5 font-heading text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-gold">
                    <span>{group.label}</span>
                  </h3>
                  <span className="font-heading text-[0.7rem] tabular-nums text-ivory/45">
                    {group.items.length} {group.items.length === 1 ? "question" : "questions"}
                  </span>
                </div>

                <div className="divide-y divide-ivory/10 overflow-hidden rounded-2xl border border-ivory/10 bg-midnight/60">
                  {group.items.map((item, idx) => (
                    <AccordionRow
                      key={item.id}
                      item={item}
                      number={String(idx + 1).padStart(2, "0")}
                      isOpen={openId === item.id}
                      onToggle={() => handleToggleQuestion(item.id)}
                      reduce={reduce}
                    />
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Mobile / tablet contact card below accordion */}
      <FaqContactCard className="lg:hidden" />
    </div>
  );
}
