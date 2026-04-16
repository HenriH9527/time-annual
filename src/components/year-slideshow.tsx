"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Timeline } from "@/components/timeline";
import { useTimelineStore } from "@/lib/store";

type CategoryKey = "events" | "animation" | "music" | "film";

interface ContentItem {
  id: string;
  title: string;
  summary: string;
  detail: string;
  meta: string;
  accent: string;
  tone: string;
  imageUrl?: string | null;
}

interface YearSeed {
  headline: string;
  atmosphere: string;
  categories: Record<CategoryKey, ContentItem[]>;
}


function getYearData(year: number, seededYears: Record<number, YearSeed>): YearSeed {
  if (seededYears[year]) return seededYears[year];
  const years = Object.keys(seededYears).map(Number).sort((a, b) => a - b);
  let closest = years[0];
  for (const candidate of years) {
    if (Math.abs(candidate - year) < Math.abs(closest - year)) {
      closest = candidate;
    }
  }
  return seededYears[closest];
}

function toneBackground(tone: string) {
  switch (tone) {
    case "stellar":
      return "radial-gradient(circle at 30% 25%, rgba(79,214,200,0.22), transparent 22%), radial-gradient(circle at 72% 38%, rgba(232,160,69,0.22), transparent 26%), linear-gradient(145deg, rgba(7,10,18,0.98), rgba(19,26,42,0.94))";
    case "city":
      return "linear-gradient(145deg, rgba(16,18,24,0.96), rgba(38,28,22,0.92)), radial-gradient(circle at 82% 18%, rgba(232,160,69,0.18), transparent 24%)";
    case "sunrise":
      return "linear-gradient(145deg, rgba(54,30,22,0.95), rgba(147,91,38,0.72)), radial-gradient(circle at 75% 18%, rgba(255,237,196,0.28), transparent 20%)";
    case "aurora":
      return "linear-gradient(145deg, rgba(14,28,33,0.96), rgba(14,48,59,0.9)), radial-gradient(circle at 65% 22%, rgba(79,214,200,0.24), transparent 24%)";
    case "neon":
      return "linear-gradient(145deg, rgba(28,10,34,0.96), rgba(42,20,58,0.92)), radial-gradient(circle at 76% 24%, rgba(232,160,69,0.22), transparent 20%)";
    case "sunset":
      return "linear-gradient(145deg, rgba(48,26,22,0.95), rgba(102,56,34,0.84)), radial-gradient(circle at 80% 20%, rgba(255,224,182,0.18), transparent 18%)";
    case "velvet":
      return "linear-gradient(145deg, rgba(18,14,20,0.96), rgba(52,30,36,0.9)), radial-gradient(circle at 18% 24%, rgba(232,160,69,0.14), transparent 22%)";
    default:
      return "linear-gradient(145deg, rgba(14,16,20,0.96), rgba(26,22,18,0.92))";
  }
}

function MediaShowcase({ item, year }: { item: ContentItem; year: number }) {
  console.log('itemitem', item)
  return (
    <div
      className="relative h-[320px] overflow-hidden rounded-[30px] sm:h-[420px] lg:h-[520px]"
      style={{
        background: toneBackground(item.tone),
        boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.05), 0 30px 80px rgba(0,0,0,0.22)",
      }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.06),transparent_48%)]" />

      {item.imageUrl && (
        <div className="absolute inset-0 z-0">
          <img 
            src={item.imageUrl} 
            alt={item.title} 
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        </div>
      )}

      <motion.div
        className="absolute -left-10 top-10 h-40 w-40 rounded-full blur-3xl z-0"
        style={{ background: item.accent, opacity: 0.2 }}
        animate={{ x: [0, 20, 0], y: [0, 16, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-8 right-10 h-48 w-48 rounded-full blur-3xl z-0"
        style={{ background: "var(--ice)", opacity: 0.14 }}
        animate={{ x: [0, -18, 0], y: [0, -12, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.45),transparent)] z-0" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:56px_56px] opacity-25 z-0" />

      <div className="absolute left-6 top-6 right-6 flex items-start justify-between z-10">
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 10,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.78)",
          }}
        >
          {year} · {item.meta}
        </div>
        <div
          className="rounded-full px-3 py-1.5"
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 9,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.82)",
            border: "1px solid rgba(255,255,255,0.18)",
            background: "rgba(255,255,255,0.06)",
            backdropFilter: "blur(10px)",
            WebkitBackdropFilter: "blur(10px)",
          }}
        >
          immersive frame
        </div>
      </div>

      <div className="absolute inset-x-6 bottom-6 z-10">
        <div className="max-w-[420px] rounded-[26px] border border-white/12 bg-black/18 p-5 backdrop-blur-xl">
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 10,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.68)",
            }}
          >
            spotlight
          </div>
          <div
            className="mt-3"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.6rem, 3vw, 3rem)",
              lineHeight: 0.95,
              letterSpacing: "-0.05em",
              color: "#f8f4ee",
            }}
          >
            {item.title}
          </div>
        </div>
      </div>
    </div>
  );
}

function YearContent({
  activeYear,
  exhibit,
  category,
  selectedItem,
  categoryConfig,
}: {
  activeYear: number;
  exhibit: YearSeed;
  category: CategoryKey;
  selectedItem: ContentItem;
  categoryConfig: Record<CategoryKey, any>;
}) {
  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div
          key={`${activeYear}-${selectedItem.id}`}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="grid overflow-hidden rounded-[34px] border border-[var(--glass-border)] glass lg:grid-cols-[1.08fr_0.92fr]"
        >
          <div className="p-3 sm:p-4">
            <MediaShowcase item={selectedItem} year={activeYear} />
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10" id="showcase">
            <div>
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 10,
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  color: "var(--gold)",
                }}
              >
                {categoryConfig[category].label} · {activeYear}
              </div>
              <h2
                className="mt-4"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(2rem, 4vw, 4rem)",
                  lineHeight: 0.94,
                  letterSpacing: "-0.06em",
                  color: "var(--bone)",
                }}
              >
                {selectedItem.title}
              </h2>
              <p
                className="mt-4"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: 20,
                  lineHeight: 1.2,
                  letterSpacing: "-0.03em",
                  color: "var(--gold)",
                }}
              >
                {selectedItem.summary}
              </p>
              <p
                className="mt-6"
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: 14,
                  lineHeight: 1.9,
                  color: "var(--smoke)",
                }}
              >
                {selectedItem.detail}
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[24px] border border-[var(--ember)] bg-[var(--gold-trace)]/30 px-4 py-4">
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 9,
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: "var(--fog)",
                  }}
                >
                  年度氛围
                </div>
                <p
                  className="mt-3"
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: 13,
                    lineHeight: 1.75,
                    color: "var(--smoke)",
                  }}
                >
                  {exhibit.atmosphere}
                </p>
              </div>

              <div className="rounded-[24px] border border-[var(--ember)] px-4 py-4">
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 9,
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: "var(--fog)",
                  }}
                >
                  年度总题
                </div>
                <p
                  className="mt-3"
                  style={{
                    fontFamily: "var(--font-playfair)",
                    fontSize: 20,
                    lineHeight: 1.55,
                    color: "var(--bone)",
                  }}
                >
                  {exhibit.headline}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </>
  );
}

function CategoryCollections({
  category,
  cards,
  selectedItemId,
  onSelectCategory,
  onSelectItem,
  categoryConfig,
}: {
  category: CategoryKey;
  cards: ContentItem[];
  selectedItemId: string;
  onSelectCategory: (category: CategoryKey) => void;
  onSelectItem: (itemId: string) => void;
  categoryConfig: Record<CategoryKey, any>;
}) {
  console.log('card', cards)
  return (
    <div className="glass overflow-hidden rounded-[34px] border border-[var(--glass-border)]">
      <div className="border-b border-[var(--ember)] px-4 py-4 sm:px-6">
        <div className="flex flex-wrap gap-2">
          {(Object.keys(categoryConfig) as CategoryKey[]).map((key) => {
            const active = key === category;
            return (
              <button
                key={key}
                type="button"
                onClick={() => onSelectCategory(key)}
                className="rounded-full px-4 py-2 transition-all duration-300"
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 10,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: active ? "var(--primary-foreground)" : "var(--fog)",
                  background: active
                    ? "linear-gradient(135deg, var(--gold-bright), var(--gold))"
                    : "linear-gradient(135deg, var(--glass-bg-start), var(--glass-bg-end))",
                  boxShadow: active ? "var(--gold-glow)" : "none",
                  border: active
                    ? "1px solid transparent"
                    : "1px solid var(--glass-border)",
                }}
              >
                {categoryConfig[key].label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="px-4 py-6 sm:px-6 sm:py-7">
        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 10,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "var(--gold)",
              }}
            >
              {categoryConfig[category].shortLabel}
            </div>
            <div
              className="mt-2"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.8rem, 3vw, 2.8rem)",
                lineHeight: 0.98,
                letterSpacing: "-0.05em",
                color: "var(--bone)",
              }}
            >
              {categoryConfig[category].lead}
            </div>
          </div>
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 10,
              letterSpacing: "0.16em",
              color: "var(--mist)",
            }}
          >
            点击卡片切换精彩内容
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {cards.map((item, index) => {
            const active = item.id === selectedItemId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectItem(item.id)}
                className="text-left"
              >
                <motion.div
                  whileHover={{ y: -3 }}
                  className="rounded-[26px] border p-5 sm:p-6"
                  style={{
                    borderColor: active ? item.accent : "var(--ember)",
                    background: active
                      ? "linear-gradient(135deg, var(--gold-trace), rgba(255,255,255,0.01))"
                      : "linear-gradient(135deg, var(--glass-bg-start), var(--glass-bg-end))",
                    boxShadow: active ? "0 18px 50px rgba(0,0,0,0.10)" : "none",
                  }}
                >
                  <div className="mb-4 flex items-center gap-3">
                    <span
                      className="flex h-8 w-8 items-center justify-center rounded-full"
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: 10,
                        letterSpacing: "0.08em",
                        color: active ? "var(--primary-foreground)" : item.accent,
                        background: active ? item.accent : "var(--gold-trace)",
                      }}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="h-px flex-1" style={{ background: "var(--ember)" }} />
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: 9,
                        letterSpacing: "0.16em",
                        textTransform: "uppercase",
                        color: "var(--fog)",
                      }}
                    >
                      {item.meta}
                    </span>
                  </div>

                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: 24,
                      lineHeight: 1.02,
                      letterSpacing: "-0.04em",
                      color: "var(--bone)",
                    }}
                  >
                    {item.title}
                  </div>

                  <p
                    className="mt-3"
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: 13,
                      lineHeight: 1.75,
                      color: "var(--smoke)",
                    }}
                  >
                    {item.detail}
                  </p>
                </motion.div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function YearSlideshow({
  initialYearsData,
  categoryConfig,
}: {
  initialYearsData: Record<number, YearSeed>;
  categoryConfig: Record<CategoryKey, any>;
}) {
  const { activeYear } = useTimelineStore();
  const exhibit = useMemo(() => getYearData(activeYear, initialYearsData), [activeYear, initialYearsData]);
  const [category, setCategory] = useState<CategoryKey>("events");
  const [selectedIds, setSelectedIds] = useState<Record<number, Record<CategoryKey, string>>>({});

  const categoryCards = exhibit.categories[category];
  console.log('categoryCards', categoryCards)
  const selectedIdForYear = selectedIds[activeYear]?.[category] ?? exhibit.categories[category][0].id;
  const selectedItem =
    categoryCards.find((item) => item.id === selectedIdForYear) ?? categoryCards[0];

  const handleSelectCategory = (nextCategory: CategoryKey) => {
    setCategory(nextCategory);
  };

  const handleSelectItem = (itemId: string) => {
    setSelectedIds((current) => ({
      ...current,
      [activeYear]: {
        ...current[activeYear],
        [category]: itemId,
      },
    }));
  };

  return (
    <section className="w-full">
      <div className="mx-auto max-w-7xl flex flex-col">
        {/* On mobile: Place rich media content below selectors. On desktop: Display at top. */}
        <div className="order-3 lg:order-1 mt-8 lg:mt-0">
          <YearContent
            activeYear={activeYear}
            exhibit={exhibit}
            category={category}
            selectedItem={selectedItem}
            categoryConfig={categoryConfig}
          />
        </div>

        {/* Timeline: Place at the very top on mobile (order-1) with a sticky header effect. On desktop: Middle (order-2). */}
        <div className="order-1 lg:order-2 sticky top-[60px] z-30 bg-[var(--navbar-mobile-bg)] backdrop-blur-xl border-b border-[var(--ember)] pb-4 pt-4 lg:static lg:bg-transparent lg:backdrop-blur-none lg:border-none lg:pt-8 lg:pb-0" id="chronicle">
          <Timeline />
        </div>

        {/* Collections (Tabs + Cards): Place below timeline on mobile (order-2). On desktop: Bottom (order-3). */}
        <div className="order-2 lg:order-3 pt-4 pb-6 lg:pt-8 lg:pb-0 relative z-20" id="collections">
          <CategoryCollections
            category={category}
            cards={categoryCards}
            selectedItemId={selectedItem.id}
            onSelectCategory={handleSelectCategory}
            onSelectItem={handleSelectItem}
            categoryConfig={categoryConfig}
          />
        </div>
      </div>
    </section>
  );
}
