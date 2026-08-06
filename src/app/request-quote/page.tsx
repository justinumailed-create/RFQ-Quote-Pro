"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Bath,
  Briefcase,
  Check,
  ChefHat,
  Copy,
  ImagePlus,
  Shirt,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { formatCurrency } from "@/lib/data";
import { slideIn } from "@/lib/motion";
import { cn } from "@/lib/utils";

const STEP_LABELS = [
  "Project",
  "Dimensions",
  "Material",
  "Inspiration",
  "Location",
  "Budget",
  "Review",
] as const;

const PROJECTS = [
  {
    id: "kitchen",
    label: "Kitchen",
    description: "Perimeter, islands, and pantry towers",
    icon: ChefHat,
  },
  {
    id: "wardrobe",
    label: "Wardrobe",
    description: "Closets, dressing rooms, and storage",
    icon: Shirt,
  },
  {
    id: "bathroom",
    label: "Bathroom",
    description: "Vanities, linen, and medicine cabinets",
    icon: Bath,
  },
  {
    id: "office",
    label: "Office",
    description: "Desks, shelving, and media walls",
    icon: Briefcase,
  },
  {
    id: "custom",
    label: "Custom",
    description: "Anything bespoke beyond standard rooms",
    icon: Sparkles,
  },
] as const;

const MATERIALS = [
  {
    id: "plywood",
    label: "Plywood",
    description: "Strong, stable sheet stock for painted or veneered work",
    swatch: "bg-gradient-to-br from-amber-100 to-amber-300",
  },
  {
    id: "mdf",
    label: "MDF",
    description: "Smooth paint-grade substrate for crisp profiles",
    swatch: "bg-gradient-to-br from-stone-100 to-stone-300",
  },
  {
    id: "oak",
    label: "Oak",
    description: "Classic grain — white or red oak, solid or veneer",
    swatch: "bg-gradient-to-br from-[#d4a574] to-[#8b5a2b]",
  },
  {
    id: "walnut",
    label: "Walnut",
    description: "Rich dark hardwood for premium face work",
    swatch: "bg-gradient-to-br from-[#6b4423] to-[#3d2314]",
  },
  {
    id: "other",
    label: "Other",
    description: "Maple, birch, laminate, or specify your preference",
    swatch: "bg-gradient-to-br from-zinc-200 to-zinc-400",
  },
] as const;

const TIMELINES = [
  "ASAP (rush)",
  "3–4 weeks",
  "5–6 weeks",
  "7–8 weeks",
  "9–12 weeks",
  "Flexible",
] as const;

const SAMPLE_IMAGES = [
  {
    id: "img_1",
    name: "walnut-kitchen.jpg",
    tone: "from-[#8b6340] via-[#6b4a32] to-[#4a3424]",
  },
  {
    id: "img_2",
    name: "shaker-vanity.jpg",
    tone: "from-stone-200 via-stone-100 to-stone-300",
  },
  {
    id: "img_3",
    name: "wardrobe-white.jpg",
    tone: "from-neutral-100 via-white to-neutral-200",
  },
  {
    id: "img_4",
    name: "oak-office.jpg",
    tone: "from-[#c4a484] via-[#a67c52] to-[#8b6340]",
  },
] as const;

type Unit = "in" | "cm" | "ft";
type InspirationImage = (typeof SAMPLE_IMAGES)[number] & { previewId: string };

type FormState = {
  project: string;
  width: string;
  height: string;
  depth: string;
  unit: Unit;
  material: string;
  materialOther: string;
  images: InspirationImage[];
  zip: string;
  city: string;
  radius: number;
  budgetEnabled: boolean;
  budgetMin: number;
  budgetMax: number;
  timeline: string;
  installDate: string;
};

const initial: FormState = {
  project: "",
  width: "",
  height: "",
  depth: "",
  unit: "in",
  material: "",
  materialOther: "",
  images: [],
  zip: "",
  city: "",
  radius: 25,
  budgetEnabled: false,
  budgetMin: 8000,
  budgetMax: 25000,
  timeline: "",
  installDate: "",
};

function generateRequestId() {
  const n = Math.floor(100000 + Math.random() * 900000);
  return `ATEL-${n}`;
}

function OptionCard({
  selected,
  onClick,
  children,
  className,
}: {
  selected: boolean;
  onClick: () => void;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-2xl border p-4 text-left transition-all duration-300",
        selected
          ? "border-stone-900 bg-stone-900 text-white shadow-lg shadow-stone-900/15"
          : "border-stone-200 bg-white hover:border-stone-400 hover:shadow-md",
        className
      )}
    >
      {children}
    </button>
  );
}

export default function RequestQuotePage() {
  const reduce = useReducedMotion();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormState>(initial);
  const [submitted, setSubmitted] = useState(false);
  const [requestId, setRequestId] = useState("");
  const [copied, setCopied] = useState(false);
  const [uploading, setUploading] = useState(false);

  const progress = ((step + 1) / STEP_LABELS.length) * 100;
  const projectLabel =
    PROJECTS.find((p) => p.id === form.project)?.label ?? form.project;
  const materialLabel =
    form.material === "other" && form.materialOther
      ? form.materialOther
      : MATERIALS.find((m) => m.id === form.material)?.label ?? form.material;

  const canNext = useMemo(() => {
    switch (step) {
      case 0:
        return !!form.project;
      case 1:
        return !!form.width && !!form.height && !!form.depth;
      case 2:
        return (
          !!form.material &&
          (form.material !== "other" || form.materialOther.trim().length > 0)
        );
      case 3:
        return true;
      case 4:
        return form.zip.trim().length >= 5 && form.city.trim().length > 0;
      case 5:
        return !!form.timeline;
      default:
        return true;
    }
  }, [form, step]);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function next() {
    if (step < STEP_LABELS.length - 1) {
      setStep((s) => s + 1);
      return;
    }
    setRequestId(generateRequestId());
    setSubmitted(true);
  }

  function fakeUpload() {
    if (form.images.length >= 6) return;
    setUploading(true);
    window.setTimeout(() => {
      const remaining = SAMPLE_IMAGES.filter(
        (s) => !form.images.some((img) => img.id === s.id)
      );
      const pick =
        remaining[Math.floor(Math.random() * remaining.length)] ??
        SAMPLE_IMAGES[form.images.length % SAMPLE_IMAGES.length];
      update("images", [
        ...form.images,
        { ...pick, previewId: `${pick.id}_${Date.now()}` },
      ]);
      setUploading(false);
    }, 650);
  }

  function removeImage(previewId: string) {
    update(
      "images",
      form.images.filter((img) => img.previewId !== previewId)
    );
  }

  async function copyId() {
    try {
      await navigator.clipboard.writeText(requestId);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* ignore */
    }
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#fafaf9]">
        <SiteHeader />
        <div className="mx-auto flex max-w-lg flex-col items-center px-5 py-20 text-center sm:px-8 sm:py-28">
          <div className="relative flex h-24 w-24 items-center justify-center">
            {!reduce && (
              <motion.span
                className="absolute inset-0 rounded-full bg-emerald-100"
                initial={{ scale: 0.6, opacity: 0.8 }}
                animate={{ scale: 1.55, opacity: 0 }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              />
            )}
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 18,
                delay: 0.05,
              }}
              className="relative flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 shadow-[0_8px_30px_rgba(16,185,129,0.2)]"
            >
              <motion.div
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <Check className="h-9 w-9" strokeWidth={2.25} />
              </motion.div>
            </motion.div>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.55 }}
            className="mt-10 font-[family-name:var(--font-display)] text-4xl tracking-tight text-stone-900 sm:text-5xl"
          >
            Request submitted
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="mt-4 text-lg leading-relaxed text-stone-600"
          >
            Project successfully shared with{" "}
            <span className="font-semibold text-stone-900">12 vendors</span>{" "}
            near you.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.5 }}
            className="mt-8 w-full rounded-2xl border border-stone-100 bg-white p-5 atelier-shadow"
          >
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-stone-400">
              Request ID
            </p>
            <div className="mt-2 flex items-center justify-between gap-3">
              <p className="font-mono text-xl font-semibold tracking-wide text-stone-900">
                {requestId}
              </p>
              <Button
                type="button"
                size="sm"
                variant="outline"
                className="rounded-full"
                onClick={copyId}
              >
                {copied ? (
                  <>
                    <Check className="mr-1 h-3.5 w-3.5" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="mr-1 h-3.5 w-3.5" />
                    Copy
                  </>
                )}
              </Button>
            </div>
            <p className="mt-3 text-left text-sm text-stone-500">
              {projectLabel} · {form.city} {form.zip} · within {form.radius} mi
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-8 flex flex-wrap justify-center gap-3"
          >
            <Button asChild className="rounded-full px-6">
              <Link href="/dashboard">View dashboard</Link>
            </Button>
            <Button
              variant="outline"
              className="rounded-full px-6"
              onClick={() => {
                setSubmitted(false);
                setStep(0);
                setForm(initial);
                setRequestId("");
              }}
            >
              Submit another
            </Button>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fafaf9]">
      <SiteHeader />
      <div className="mx-auto max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
        <div className="mb-8">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-stone-400">
            Request free quote · Step {step + 1} of {STEP_LABELS.length}
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-display)] text-4xl tracking-tight text-stone-900 sm:text-5xl">
            {STEP_LABELS[step]}
          </h1>
          <Progress value={progress} className="mt-6 h-1.5" />
          <div className="mt-4 hidden gap-1.5 sm:flex">
            {STEP_LABELS.map((label, i) => (
              <button
                key={label}
                type="button"
                onClick={() => i < step && setStep(i)}
                disabled={i > step}
                className={cn(
                  "rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors",
                  i === step
                    ? "bg-stone-900 text-white"
                    : i < step
                      ? "bg-stone-200 text-stone-700 hover:bg-stone-300"
                      : "bg-stone-100 text-stone-400"
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-[1.75rem] border border-stone-100 bg-white p-6 atelier-shadow sm:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              variants={slideIn}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              {/* Step 1 — Project */}
              {step === 0 && (
                <div className="grid gap-3 sm:grid-cols-2">
                  {PROJECTS.map((project) => {
                    const Icon = project.icon;
                    const selected = form.project === project.id;
                    return (
                      <OptionCard
                        key={project.id}
                        selected={selected}
                        onClick={() => update("project", project.id)}
                        className={cn(
                          project.id === "custom" && "sm:col-span-2"
                        )}
                      >
                        <div className="flex items-start gap-3">
                          <Icon
                            className={cn(
                              "mt-0.5 h-5 w-5 shrink-0",
                              selected ? "text-white" : "text-stone-500"
                            )}
                            strokeWidth={1.5}
                          />
                          <div>
                            <p className="font-medium">{project.label}</p>
                            <p
                              className={cn(
                                "mt-0.5 text-sm",
                                selected ? "text-stone-300" : "text-stone-500"
                              )}
                            >
                              {project.description}
                            </p>
                          </div>
                        </div>
                      </OptionCard>
                    );
                  })}
                </div>
              )}

              {/* Step 2 — Dimensions */}
              {step === 1 && (
                <div className="space-y-7">
                  <div>
                    <Label className="mb-3 block">Unit</Label>
                    <div className="inline-flex rounded-full border border-stone-200 bg-stone-50 p-1">
                      {(["in", "cm", "ft"] as Unit[]).map((unit) => (
                        <button
                          key={unit}
                          type="button"
                          onClick={() => update("unit", unit)}
                          className={cn(
                            "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                            form.unit === unit
                              ? "bg-stone-900 text-white shadow-sm"
                              : "text-stone-500 hover:text-stone-900"
                          )}
                        >
                          {unit}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-3">
                    {(
                      [
                        ["width", "Width", form.width],
                        ["height", "Height", form.height],
                        ["depth", "Depth", form.depth],
                      ] as const
                    ).map(([key, label, value]) => (
                      <div key={key}>
                        <Label htmlFor={key}>{label}</Label>
                        <div className="relative mt-2">
                          <Input
                            id={key}
                            inputMode="decimal"
                            className="h-12 rounded-xl pr-12"
                            placeholder="0"
                            value={value}
                            onChange={(e) =>
                              update(
                                key,
                                e.target.value.replace(/[^\d.]/g, "")
                              )
                            }
                          />
                          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-stone-400">
                            {form.unit}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-2xl bg-stone-50 px-4 py-3 text-sm text-stone-500">
                    Tip: For kitchens, width is often total linear run. Depth is
                    typically 24&quot; for base cabinets.
                  </div>
                </div>
              )}

              {/* Step 3 — Material */}
              {step === 2 && (
                <div className="space-y-5">
                  <div className="grid gap-3 sm:grid-cols-2">
                    {MATERIALS.map((material) => {
                      const selected = form.material === material.id;
                      return (
                        <OptionCard
                          key={material.id}
                          selected={selected}
                          onClick={() => update("material", material.id)}
                          className={cn(
                            material.id === "other" && "sm:col-span-2"
                          )}
                        >
                          <div className="flex items-start gap-3">
                            <div
                              className={cn(
                                "mt-0.5 h-10 w-10 shrink-0 rounded-xl shadow-inner",
                                material.swatch
                              )}
                            />
                            <div>
                              <p className="font-medium">{material.label}</p>
                              <p
                                className={cn(
                                  "mt-0.5 text-sm",
                                  selected ? "text-stone-300" : "text-stone-500"
                                )}
                              >
                                {material.description}
                              </p>
                            </div>
                          </div>
                        </OptionCard>
                      );
                    })}
                  </div>
                  {form.material === "other" && (
                    <div>
                      <Label htmlFor="materialOther">Specify material</Label>
                      <Input
                        id="materialOther"
                        className="mt-2 h-11 rounded-xl"
                        placeholder="e.g. White oak veneer, laminate…"
                        value={form.materialOther}
                        onChange={(e) =>
                          update("materialOther", e.target.value)
                        }
                      />
                    </div>
                  )}
                </div>
              )}

              {/* Step 4 — Inspiration upload */}
              {step === 3 && (
                <div className="space-y-5">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    className="hidden"
                    onChange={() => fakeUpload()}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      fakeUpload();
                    }}
                    disabled={uploading || form.images.length >= 6}
                    className={cn(
                      "flex w-full flex-col items-center justify-center rounded-[1.5rem] border-2 border-dashed px-6 py-12 transition-all",
                      uploading
                        ? "border-stone-300 bg-stone-50"
                        : "border-stone-200 bg-stone-50/50 hover:border-stone-400 hover:bg-stone-50"
                    )}
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-sm">
                      {uploading ? (
                        <motion.div
                          className="h-5 w-5 rounded-full border-2 border-stone-300 border-t-stone-900"
                          animate={{ rotate: 360 }}
                          transition={{
                            duration: 0.8,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                        />
                      ) : (
                        <ImagePlus className="h-5 w-5 text-stone-600" />
                      )}
                    </div>
                    <p className="mt-4 text-sm font-medium text-stone-900">
                      {uploading
                        ? "Uploading…"
                        : "Click to add inspiration images"}
                    </p>
                    <p className="mt-1 text-xs text-stone-500">
                      Fake uploader · JPG or PNG · up to 6 images
                    </p>
                  </button>

                  {form.images.length > 0 && (
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                      <AnimatePresence initial={false}>
                        {form.images.map((img) => (
                          <motion.div
                            key={img.previewId}
                            initial={{ opacity: 0, scale: 0.92 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="group relative aspect-square overflow-hidden rounded-2xl"
                          >
                            <div
                              className={cn(
                                "absolute inset-0 bg-gradient-to-br",
                                img.tone
                              )}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                            <p className="absolute bottom-2 left-2 right-8 truncate text-[11px] text-white/90">
                              {img.name}
                            </p>
                            <button
                              type="button"
                              onClick={() => removeImage(img.previewId)}
                              className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-stone-700 opacity-0 shadow transition-opacity group-hover:opacity-100"
                              aria-label={`Remove ${img.name}`}
                            >
                              <X className="h-3.5 w-3.5" />
                            </button>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    </div>
                  )}

                  {form.images.length > 0 && (
                    <button
                      type="button"
                      onClick={() => update("images", [])}
                      className="inline-flex items-center gap-1.5 text-sm text-stone-500 hover:text-stone-900"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Clear all
                    </button>
                  )}
                </div>
              )}

              {/* Step 5 — Location */}
              {step === 4 && (
                <div className="space-y-6">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <Label htmlFor="zip">ZIP Code</Label>
                      <Input
                        id="zip"
                        className="mt-2 h-11 rounded-xl"
                        placeholder="94110"
                        maxLength={10}
                        value={form.zip}
                        onChange={(e) =>
                          update("zip", e.target.value.replace(/[^\d-]/g, ""))
                        }
                      />
                    </div>
                    <div>
                      <Label htmlFor="city">City</Label>
                      <Input
                        id="city"
                        className="mt-2 h-11 rounded-xl"
                        placeholder="San Francisco"
                        value={form.city}
                        onChange={(e) => update("city", e.target.value)}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between">
                      <Label>Search radius</Label>
                      <span className="text-sm font-medium text-stone-900">
                        {form.radius} miles
                      </span>
                    </div>
                    <Slider
                      className="mt-5"
                      value={[form.radius]}
                      min={5}
                      max={100}
                      step={5}
                      onValueChange={(v) => update("radius", v[0] ?? 25)}
                    />
                    <div className="mt-2 flex justify-between text-xs text-stone-400">
                      <span>5 mi</span>
                      <span>100 mi</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 6 — Budget & timeline */}
              {step === 5 && (
                <div className="space-y-8">
                  <div className="flex items-center justify-between rounded-2xl border border-stone-100 bg-stone-50/80 px-4 py-3">
                    <div>
                      <p className="text-sm font-medium text-stone-900">
                        Set a budget
                      </p>
                      <p className="text-xs text-stone-500">Optional</p>
                    </div>
                    <Switch
                      checked={form.budgetEnabled}
                      onCheckedChange={(v) => update("budgetEnabled", v)}
                    />
                  </div>

                  {form.budgetEnabled && (
                    <div>
                      <Label>
                        Budget range · {formatCurrency(form.budgetMin)} –{" "}
                        {formatCurrency(form.budgetMax)}
                      </Label>
                      <div className="mt-6 space-y-6">
                        <div>
                          <p className="mb-3 text-xs text-stone-400">Minimum</p>
                          <Slider
                            value={[form.budgetMin]}
                            min={2000}
                            max={80000}
                            step={500}
                            onValueChange={(v) => {
                              const min = v[0] ?? 8000;
                              update("budgetMin", min);
                              if (min >= form.budgetMax) {
                                update("budgetMax", min + 2000);
                              }
                            }}
                          />
                        </div>
                        <div>
                          <p className="mb-3 text-xs text-stone-400">Maximum</p>
                          <Slider
                            value={[form.budgetMax]}
                            min={3000}
                            max={100000}
                            step={500}
                            onValueChange={(v) => {
                              const max = v[0] ?? 25000;
                              update(
                                "budgetMax",
                                Math.max(max, form.budgetMin + 1000)
                              );
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  <div>
                    <Label>Timeline</Label>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {TIMELINES.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => update("timeline", t)}
                          className={cn(
                            "rounded-full border px-3.5 py-1.5 text-sm transition-colors",
                            form.timeline === t
                              ? "border-stone-900 bg-stone-900 text-white"
                              : "border-stone-200 text-stone-600 hover:border-stone-400"
                          )}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="installDate">Preferred install date</Label>
                    <Input
                      id="installDate"
                      type="date"
                      className="mt-2 h-11 rounded-xl"
                      value={form.installDate}
                      onChange={(e) => update("installDate", e.target.value)}
                    />
                    <p className="mt-1.5 text-xs text-stone-400">Optional</p>
                  </div>
                </div>
              )}

              {/* Step 7 — Review */}
              {step === 6 && (
                <div className="space-y-5">
                  <dl className="space-y-0 overflow-hidden rounded-2xl border border-stone-100">
                    {(
                      [
                        ["Project", projectLabel],
                        [
                          "Dimensions",
                          `${form.width} × ${form.height} × ${form.depth} ${form.unit}`,
                        ],
                        ["Material", materialLabel],
                        [
                          "Inspiration",
                          form.images.length
                            ? `${form.images.length} image${form.images.length === 1 ? "" : "s"}`
                            : "None added",
                        ],
                        [
                          "Location",
                          `${form.city}, ${form.zip} · ${form.radius} mi`,
                        ],
                        [
                          "Budget",
                          form.budgetEnabled
                            ? `${formatCurrency(form.budgetMin)} – ${formatCurrency(form.budgetMax)}`
                            : "Not specified",
                        ],
                        ["Timeline", form.timeline],
                        [
                          "Install date",
                          form.installDate || "Flexible / not set",
                        ],
                      ] as const
                    ).map(([k, v]) => (
                      <div
                        key={k}
                        className="flex justify-between gap-4 border-b border-stone-100 px-4 py-3.5 last:border-0"
                      >
                        <dt className="text-sm text-stone-400">{k}</dt>
                        <dd className="text-right text-sm font-medium text-stone-900">
                          {v}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  {form.images.length > 0 && (
                    <div className="flex gap-2 overflow-x-auto pb-1">
                      {form.images.map((img) => (
                        <div
                          key={img.previewId}
                          className={cn(
                            "h-16 w-16 shrink-0 rounded-xl bg-gradient-to-br",
                            img.tone
                          )}
                        />
                      ))}
                    </div>
                  )}

                  <p className="rounded-2xl bg-stone-50 px-4 py-3 text-sm text-stone-500">
                    Submitting shares a private RFQ with matched local vendors.
                    You can track responses in your dashboard.
                  </p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex items-center justify-between gap-3 border-t border-stone-100 pt-6">
            <Button
              type="button"
              variant="ghost"
              className="rounded-full"
              disabled={step === 0}
              onClick={() => setStep((s) => Math.max(0, s - 1))}
            >
              <ArrowLeft className="mr-1 h-4 w-4" />
              Back
            </Button>
            <Button
              type="button"
              className="rounded-full px-6"
              disabled={!canNext}
              onClick={next}
            >
              {step === STEP_LABELS.length - 1 ? "Submit" : "Continue"}
              <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
