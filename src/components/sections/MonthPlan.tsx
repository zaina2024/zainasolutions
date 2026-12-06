"use client";

import { useState } from "react";
import { PLANS, type PlanKey } from "@/lib/social-packages";
import { cn } from "@/lib/utils";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const WEEKS = [1, 2, 3, 4];

function Chip({ type }: { type: "p" | "r" }) {
  return type === "r" ? (
    <span className="rounded-md bg-gradient-to-r from-[#B82E2E] via-signal to-[#FF6B4A] px-1.5 py-1 font-mono text-[0.62rem] leading-none tracking-wide text-paper">
      Reel
    </span>
  ) : (
    <span className="rounded-md bg-paper/10 px-1.5 py-1 font-mono text-[0.62rem] leading-none tracking-wide text-paper">
      Poster
    </span>
  );
}

export function MonthPlan() {
  const [key, setKey] = useState<PlanKey>("growth");
  const plan = PLANS.find((p) => p.key === key) ?? PLANS[1];
  const posters = plan.week.flat().filter((t) => t === "p").length * 4;
  const reels = plan.week.flat().filter((t) => t === "r").length * 4;

  return (
    <div>
      <div
        role="group"
        aria-label="Choose a package"
        className="inline-flex flex-wrap gap-1 rounded-full border border-line bg-surface p-1"
      >
        {PLANS.map((p) => (
          <button
            key={p.key}
            type="button"
            aria-pressed={p.key === key}
            onClick={() => setKey(p.key)}
            className={cn(
              "rounded-full px-4 py-2 font-sans text-sm font-medium transition-colors",
              p.key === key ? "bg-paper text-void" : "text-muted hover:text-paper"
            )}
          >
            {p.name}
          </button>
        ))}
      </div>

      <div className="mt-6 overflow-x-auto pb-2">
        <div
          className="grid min-w-[36rem] grid-cols-[3.5rem_repeat(7,minmax(0,1fr))] gap-1.5"
          aria-live="polite"
        >
          <span />
          {DAYS.map((d) => (
            <span key={d} className="label-mono px-1 pb-1 text-[0.58rem]">
              {d}
            </span>
          ))}
          {WEEKS.map((w) => (
            <div key={w} className="contents">
              <span className="label-mono self-center text-[0.58rem]">Wk {w}</span>
              {plan.week.map((items, d) => (
                <div
                  key={d}
                  className="flex min-h-14 flex-col items-start gap-1 rounded-lg border border-line bg-surface/80 p-1.5"
                >
                  {items.map((t, i) => (
                    <Chip key={i} type={t} />
                  ))}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <p className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 font-sans text-sm text-muted">
        <span className="inline-flex items-center gap-2">
          <Chip type="p" /> Poster
        </span>
        <span className="inline-flex items-center gap-2">
          <Chip type="r" /> Reel
        </span>
        <span>
          {plan.name}:{" "}
          <b className="font-medium text-paper tabular-nums">{posters} posters</b> and{" "}
          <b className="font-medium text-paper tabular-nums">{reels} Reels</b> a month
        </span>
      </p>
    </div>
  );
}
