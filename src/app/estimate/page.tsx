"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Gauge,
  Info,
  Sparkles,
  Timer,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AnimatedCurrency,
  AnimatedPercent,
  Skeleton,
} from "@/components/motion";
import { getCatalog } from "@/lib/data";
import {
  calculateEstimate,
  ESTIMATE_LOCATIONS,
  type EstimateInput,
  type EstimateResult,
} from "@/lib/estimate";
import { cn } from "@/lib/utils";

type Unit = EstimateInput["unit"];

function ConfidenceRing({
  score,
  reduce,
}: {
  score: number;
  reduce: boolean | null;
}) {
  const r = 54;
  const c = 2 * Math.PI * r;
  const offset = c - (score / 100) * c;

  return (
    <div className="relative mx-auto h-36 w-36">
      <svg viewBox="0 0 128 128" className="-rotate-90">
        <circle
          cx="64"
          cy="64"
          r={r}
          fill="none"
          stroke="#f5f5f4"
          strokeWidth="10"
        />
        <motion.circle
          cx="64"
          cy="64"
          r={r}
          fill="none"
          stroke="#1c1917"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={c}
          initial={reduce ? false : { strokeDashoffset: c }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <p className="text-3xl font-semibold tracking-tight text-stone-900">
          <AnimatedPercent value={score} />
        </p>
        <p className="text-[10px] uppercase tracking-wide text-stone-400">
          Confidence
        </p>
      </div>
    </div>
  );
}

function PriceBars({
  result,
  reduce,
}: {
  result: EstimateResult;
  reduce: boolean | null;
}) {
  const max = result.premium;

  return (
    <div className="space-y-4">
      {result.priceBands.map((band, i) => {
        const pct = (band.value / max) * 100;
        return (
          <div key={band.label}>
            <div className="mb-1.5 flex items-baseline justify-between gap-3">
              <p className="text-sm font-medium text-stone-600">{band.label}</p>
              <p className="text-lg font-semibold tracking-tight text-stone-900">
                <AnimatedCurrency value={band.value} />
              </p>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-stone-100">
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: band.color }}
                initial={reduce ? false : { width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{
                  duration: 0.85,
                  delay: 0.08 * i,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

function BreakdownChart({
  result,
  reduce,
}: {
  result: EstimateResult;
  reduce: boolean | null;
}) {
  let cumulative = 0;
  const segments = result.breakdown.map((b, i) => {
    const start = cumulative;
    cumulative += b.share;
    return { ...b, start, end: cumulative, hue: 20 + i * 18 };
  });
  const r = 40;
  const c = 2 * Math.PI * r;

  return (
    <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-start">
      <svg viewBox="0 0 120 120" className="h-36 w-36 shrink-0 -rotate-90">
        {segments.map((seg, i) => {
          const len = seg.share * c;
          const gap = c - len;
          const offset = c * (1 - seg.start);
          return (
            <motion.circle
              key={seg.label}
              cx="60"
              cy="60"
              r={r}
              fill="none"
              stroke={`oklch(0.35 0.02 ${seg.hue})`}
              strokeWidth="16"
              strokeDasharray={`${len} ${gap}`}
              strokeDashoffset={offset}
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.15 * i, duration: 0.5 }}
            />
          );
        })}
      </svg>
      <ul className="w-full space-y-2.5">
        {result.breakdown.map((b, i) => (
          <motion.li
            key={b.label}
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.12 * i }}
            className="flex items-center justify-between text-sm"
          >
            <span className="text-stone-500">{b.label}</span>
            <span className="font-medium text-stone-900">
              {Math.round(b.share * 100)}%
            </span>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

export default function EstimatePage() {
  const catalog = getCatalog();
  const reduce = useReducedMotion();
  const [pending, startTransition] = useTransition();

  const [width, setWidth] = useState("120");
  const [height, setHeight] = useState("96");
  const [depth, setDepth] = useState("24");
  const [unit, setUnit] = useState<Unit>("in");
  const [material, setMaterial] = useState(catalog.materials[2] ?? "Walnut veneer on plywood");
  const [finish, setFinish] = useState("wood_veneer");
  const [location, setLocation] = useState(ESTIMATE_LOCATIONS[0]);
  const [result, setResult] = useState<EstimateResult | null>(null);
  const [animKey, setAnimKey] = useState(0);
  const [loading, setLoading] = useState(true);

  const canEstimate = useMemo(() => {
    const w = Number(width);
    const h = Number(height);
    const d = Number(depth);
    return w > 0 && h > 0 && d > 0 && !!material && !!finish && !!location;
  }, [width, height, depth, material, finish, location]);

  function runEstimate(opts?: { instant?: boolean }) {
    if (!canEstimate) return;
    const instant = opts?.instant ?? false;
    if (!instant) setLoading(true);

    const apply = () => {
      startTransition(() => {
        const next = calculateEstimate({
          width: Number(width),
          height: Number(height),
          depth: Number(depth),
          unit,
          material,
          finish,
          location,
        });
        setResult(next);
        setAnimKey((k) => k + 1);
        setLoading(false);
      });
    };

    if (instant) {
      apply();
      return;
    }
    // Brief skeleton for Apple-like “thinking” feel (mocked)
    window.setTimeout(apply, 520);
  }

  // Instant default estimate on first paint
  useEffect(() => {
    runEstimate({ instant: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen bg-[#fafaf9]">
      <SiteHeader />

      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-stone-400">
            <Sparkles className="h-3.5 w-3.5" />
            AI Quote Estimator
          </p>
          <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl tracking-tight text-stone-900 sm:text-5xl">
            Instant cabinet price range
          </h1>
          <p className="mt-4 text-base leading-relaxed text-stone-500">
            Enter dimensions, material, finish, and location for a mocked
            estimate — before you request real vendor quotes.
          </p>
        </div>

        {/* Clear disclaimer label */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 flex gap-3 rounded-2xl border border-amber-200/80 bg-amber-50 px-4 py-3.5 text-sm text-amber-950 sm:px-5"
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
          <div>
            <p className="font-semibold">
              Estimated price before requesting vendor quotes.
            </p>
            <p className="mt-0.5 text-amber-900/80">
              This is a simulated AI estimate for planning only. Actual quotes
              from verified shops may differ based on site conditions, hardware,
              and craftsmanship.
            </p>
          </div>
        </motion.div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          {/* Form */}
          <div className="rounded-[1.75rem] border border-stone-100 bg-white p-6 atelier-shadow transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-0.5 hover:shadow-[0_1px_2px_rgba(0,0,0,0.04),0_18px_48px_rgba(0,0,0,0.09)] sm:p-8">
            <h2 className="text-lg font-semibold text-stone-900">Project inputs</h2>
            <p className="mt-1 text-sm text-stone-500">
              Mock calculation updates instantly — no API calls.
            </p>

            <div className="mt-6 space-y-6">
              <div>
                <Label className="mb-3 block">Unit</Label>
                <div className="inline-flex rounded-full border border-stone-200 bg-stone-50 p-1">
                  {(["in", "cm", "ft"] as Unit[]).map((u) => (
                    <button
                      key={u}
                      type="button"
                      onClick={() => setUnit(u)}
                      className={cn(
                        "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                        unit === u
                          ? "bg-stone-900 text-white"
                          : "text-stone-500 hover:text-stone-900"
                      )}
                    >
                      {u}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <Label className="mb-3 block">Dimensions</Label>
                <div className="grid grid-cols-3 gap-3">
                  {(
                    [
                      ["width", "Width", width, setWidth],
                      ["height", "Height", height, setHeight],
                      ["depth", "Depth", depth, setDepth],
                    ] as const
                  ).map(([key, label, value, setter]) => (
                    <div key={key}>
                      <Label htmlFor={key} className="text-xs text-stone-400">
                        {label}
                      </Label>
                      <div className="relative mt-1.5">
                        <Input
                          id={key}
                          inputMode="decimal"
                          className="h-11 rounded-xl pr-10"
                          value={value}
                          onChange={(e) =>
                            setter(e.target.value.replace(/[^\d.]/g, ""))
                          }
                        />
                        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-stone-400">
                          {unit}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <Label>Material</Label>
                <Select value={material} onValueChange={setMaterial}>
                  <SelectTrigger className="mt-2 h-11 rounded-xl">
                    <SelectValue placeholder="Select material" />
                  </SelectTrigger>
                  <SelectContent>
                    {catalog.materials.map((m) => (
                      <SelectItem key={m} value={m}>
                        {m}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Finish</Label>
                <Select value={finish} onValueChange={setFinish}>
                  <SelectTrigger className="mt-2 h-11 rounded-xl">
                    <SelectValue placeholder="Select finish" />
                  </SelectTrigger>
                  <SelectContent>
                    {catalog.finishes.map((f) => (
                      <SelectItem key={f.id} value={f.id}>
                        {f.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Location</Label>
                <Select value={location} onValueChange={setLocation}>
                  <SelectTrigger className="mt-2 h-11 rounded-xl">
                    <SelectValue placeholder="Select location" />
                  </SelectTrigger>
                  <SelectContent>
                    {ESTIMATE_LOCATIONS.map((loc) => (
                      <SelectItem key={loc} value={loc}>
                        {loc}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button
                type="button"
                className="w-full rounded-full"
                size="lg"
                disabled={!canEstimate || loading || pending}
                onClick={() => runEstimate()}
              >
                <Sparkles className="mr-1.5 h-4 w-4" />
                {loading || pending ? "Estimating…" : "Generate estimate"}
              </Button>
            </div>
          </div>

          {/* Results */}
          <div className="space-y-5">
            <AnimatePresence mode="wait">
              {loading ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-5"
                >
                  <div className="rounded-[1.75rem] border border-stone-100 bg-white p-6 atelier-shadow sm:p-7">
                    <Skeleton className="h-3 w-56" />
                    <div className="mt-5 grid gap-4 sm:grid-cols-3">
                      {[0, 1, 2].map((i) => (
                        <div key={i} className="rounded-2xl bg-stone-50 px-4 py-4">
                          <Skeleton className="h-2.5 w-24" />
                          <Skeleton className="mt-3 h-7 w-28" />
                        </div>
                      ))}
                    </div>
                    <Skeleton className="mt-5 h-14 w-full rounded-2xl" />
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="rounded-[1.75rem] border border-stone-100 bg-white p-6 atelier-shadow">
                      <Skeleton className="h-4 w-24" />
                      <div className="mt-5 space-y-4">
                        <Skeleton className="h-3 w-full rounded-full" />
                        <Skeleton className="h-3 w-[85%] rounded-full" />
                        <Skeleton className="h-3 w-[70%] rounded-full" />
                      </div>
                    </div>
                    <div className="flex flex-col items-center rounded-[1.75rem] border border-stone-100 bg-white p-6 atelier-shadow">
                      <Skeleton className="h-4 w-28 self-start" />
                      <Skeleton className="mt-6 h-36 w-36 rounded-full" />
                    </div>
                  </div>
                </motion.div>
              ) : !result ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex min-h-[420px] flex-col items-center justify-center rounded-[1.75rem] border border-dashed border-stone-200 bg-white px-8 text-center"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-stone-50 text-stone-500">
                    <Gauge className="h-6 w-6" />
                  </div>
                  <p className="mt-5 text-lg font-medium text-stone-900">
                    Your estimate will appear here
                  </p>
                  <p className="mt-2 max-w-sm text-sm text-stone-500">
                    Fill in dimensions, material, finish, and location, then
                    generate a mocked price range.
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key={animKey}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.45, ease: [0.32, 0.72, 0, 1] }}
                  className="space-y-5"
                >
                  <div className="rounded-[1.75rem] border border-stone-100 bg-white p-6 atelier-shadow transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-0.5 hover:shadow-[0_1px_2px_rgba(0,0,0,0.04),0_18px_48px_rgba(0,0,0,0.09)] sm:p-7">
                    <p className="text-xs font-medium uppercase tracking-[0.14em] text-stone-400">
                      Estimated price before requesting vendor quotes
                    </p>
                    <div className="mt-5 grid gap-4 sm:grid-cols-3">
                      {[
                        { label: "Estimated Low Price", value: result.low },
                        { label: "Average Price", value: result.average },
                        { label: "Premium Price", value: result.premium },
                      ].map((card, i) => (
                        <motion.div
                          key={card.label}
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.08 * i, ease: [0.32, 0.72, 0, 1] }}
                          whileHover={{ y: -2 }}
                          className={cn(
                            "rounded-2xl px-4 py-4",
                            i === 1
                              ? "bg-stone-900 text-white"
                              : "bg-stone-50 text-stone-900"
                          )}
                        >
                          <p className="text-[10px] font-medium uppercase tracking-wide text-stone-400">
                            {card.label}
                          </p>
                          <p className="mt-2 text-2xl font-semibold tracking-tight">
                            <AnimatedCurrency value={card.value} />
                          </p>
                        </motion.div>
                      ))}
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-4 rounded-2xl bg-stone-50 px-4 py-3">
                      <Timer className="h-4 w-4 text-stone-500" />
                      <div>
                        <p className="text-xs uppercase tracking-wide text-stone-400">
                          Estimated completion
                        </p>
                        <p className="font-semibold text-stone-900">
                          {result.completionWeeksMin}–{result.completionWeeksMax}{" "}
                          weeks
                        </p>
                      </div>
                      <div className="ml-auto text-right text-xs text-stone-400">
                        {result.linearFeet} LF · {result.volumeCuFt} cu ft
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="rounded-[1.75rem] border border-stone-100 bg-white p-6 atelier-shadow transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-0.5 hover:shadow-[0_1px_2px_rgba(0,0,0,0.04),0_18px_48px_rgba(0,0,0,0.09)]">
                      <h3 className="text-sm font-semibold text-stone-900">
                        Price range
                      </h3>
                      <div className="mt-5">
                        <PriceBars result={result} reduce={reduce} />
                      </div>
                    </div>
                    <div className="rounded-[1.75rem] border border-stone-100 bg-white p-6 atelier-shadow transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-0.5 hover:shadow-[0_1px_2px_rgba(0,0,0,0.04),0_18px_48px_rgba(0,0,0,0.09)]">
                      <h3 className="text-sm font-semibold text-stone-900">
                        Confidence score
                      </h3>
                      <div className="mt-4">
                        <ConfidenceRing
                          score={result.confidence}
                          reduce={reduce}
                        />
                      </div>
                      <p className="mt-2 text-center text-xs text-stone-500">
                        Based on input completeness & local market factors
                        (mocked).
                      </p>
                    </div>
                  </div>

                  <div className="rounded-[1.75rem] border border-stone-100 bg-white p-6 atelier-shadow transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-0.5 hover:shadow-[0_1px_2px_rgba(0,0,0,0.04),0_18px_48px_rgba(0,0,0,0.09)]">
                    <h3 className="text-sm font-semibold text-stone-900">
                      Cost breakdown
                    </h3>
                    <div className="mt-5">
                      <BreakdownChart result={result} reduce={reduce} />
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <Button asChild className="rounded-full">
                      <Link href="/request-quote">
                        Request free vendor quotes
                        <ArrowRight className="ml-1 h-4 w-4" />
                      </Link>
                    </Button>
                    <Button asChild variant="outline" className="rounded-full">
                      <Link href="/dashboard">Go to dashboard</Link>
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <SiteFooter />
    </div>
  );
}
