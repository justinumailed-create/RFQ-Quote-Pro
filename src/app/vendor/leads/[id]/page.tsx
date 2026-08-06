"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  Check,
  MapPin,
  Ruler,
  Send,
  Zap,
} from "lucide-react";
import { AvatarImage } from "@/components/avatar-image";
import { VendorShell } from "@/components/vendor-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { getVendorLead } from "@/lib/vendor-data";
import { cn } from "@/lib/utils";

export default function VendorLeadDetailPage() {
  const params = useParams<{ id: string }>();
  const reduce = useReducedMotion();
  const lead = getVendorLead(params.id);

  const [price, setPrice] = useState("");
  const [timeline, setTimeline] = useState("");
  const [warranty, setWarranty] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [quoteId, setQuoteId] = useState("");

  const canSubmit = useMemo(
    () =>
      !!price &&
      Number(price) > 0 &&
      !!timeline.trim() &&
      !!warranty.trim(),
    [price, timeline, warranty]
  );

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit || submitting) return;
    setSubmitting(true);
    window.setTimeout(() => {
      setQuoteId(`Q-${Math.floor(100000 + Math.random() * 900000)}`);
      setSubmitting(false);
      setSubmitted(true);
    }, 700);
  }

  if (!lead) {
    return (
      <VendorShell title="RFQ not found">
        <div className="rounded-2xl border border-stone-100 bg-white p-10 text-center atelier-shadow">
          <p className="text-stone-500">This lead isn’t in the mock data.</p>
          <Button asChild className="mt-6 rounded-full">
            <Link href="/vendor/leads">Back to leads</Link>
          </Button>
        </div>
      </VendorShell>
    );
  }

  if (submitted) {
    return (
      <VendorShell title="Quote submitted" subtitle="Success">
        <div className="mx-auto flex max-w-lg flex-col items-center py-16 text-center sm:py-24">
          <div className="relative flex h-24 w-24 items-center justify-center">
            {!reduce && (
              <motion.span
                className="absolute inset-0 rounded-full bg-emerald-100"
                initial={{ scale: 0.6, opacity: 0.85 }}
                animate={{ scale: 1.6, opacity: 0 }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              />
            )}
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
              className="relative flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 shadow-[0_8px_30px_rgba(16,185,129,0.2)]"
            >
              <Check className="h-9 w-9" strokeWidth={2.25} />
            </motion.div>
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mt-10 font-[family-name:var(--font-display)] text-4xl tracking-tight text-stone-900 sm:text-5xl"
          >
            Quote Submitted Successfully
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="mt-4 text-stone-500"
          >
            Your quote for <span className="font-medium text-stone-800">{lead.title}</span>{" "}
            was sent to {lead.customer}.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-8 w-full rounded-2xl border border-stone-100 bg-white p-5 text-left atelier-shadow"
          >
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-stone-400">Quote ID</dt>
                <dd className="font-mono font-semibold text-stone-900">{quoteId}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-stone-400">Price</dt>
                <dd className="font-medium text-stone-900">
                  ${Number(price).toLocaleString()}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-stone-400">Timeline</dt>
                <dd className="font-medium text-stone-900">{timeline}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-stone-400">Warranty</dt>
                <dd className="font-medium text-stone-900">{warranty}</dd>
              </div>
            </dl>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.65 }}
            className="mt-8 flex flex-wrap justify-center gap-3"
          >
            <Button asChild className="rounded-full">
              <Link href="/vendor/quotes">View my quotes</Link>
            </Button>
            <Button asChild variant="outline" className="rounded-full">
              <Link href="/vendor/leads">Back to leads</Link>
            </Button>
          </motion.div>
        </div>
      </VendorShell>
    );
  }

  const dim = lead.requirements.dimensions;

  return (
    <VendorShell
      title={lead.title}
      subtitle="RFQ detail"
      actions={
        <Button asChild size="sm" variant="outline" className="rounded-full">
          <Link href="/vendor/leads">
            <ArrowLeft className="mr-1 h-3.5 w-3.5" />
            Leads
          </Link>
        </Button>
      }
    >
      <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Customer requirements */}
        <div className="space-y-6">
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-stone-100 bg-white p-6 atelier-shadow"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <AvatarImage
                  src={lead.customerAvatarUrl}
                  alt={lead.customer}
                  fallback={lead.customerAvatar}
                  size={44}
                />
                <div>
                  <p className="font-semibold text-stone-900">{lead.customer}</p>
                  <p className="inline-flex items-center gap-1 text-sm text-stone-500">
                    <MapPin className="h-3.5 w-3.5" />
                    {lead.city} · {lead.distanceKm} km
                  </p>
                </div>
              </div>
              {lead.timeline === "Urgent" && (
                <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-1 text-xs font-medium text-rose-700">
                  <Zap className="h-3 w-3" />
                  Urgent
                </span>
              )}
            </div>

            <h2 className="mt-6 text-lg font-semibold text-stone-900">
              Customer requirements
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">
              {lead.requirements.summary}
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl bg-stone-50 px-3 py-3">
                <p className="text-[10px] uppercase tracking-wide text-stone-400">
                  Budget
                </p>
                <p className="mt-1 font-semibold text-stone-900">{lead.budget}</p>
              </div>
              <div className="rounded-xl bg-stone-50 px-3 py-3">
                <p className="text-[10px] uppercase tracking-wide text-stone-400">
                  Timeline
                </p>
                <p className="mt-1 font-semibold text-stone-900">{lead.timeline}</p>
              </div>
              <div className="rounded-xl bg-stone-50 px-3 py-3">
                <p className="text-[10px] uppercase tracking-wide text-stone-400">
                  Style
                </p>
                <p className="mt-1 font-semibold text-stone-900">
                  {lead.requirements.style}
                </p>
              </div>
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="rounded-2xl border border-stone-100 bg-white p-6 atelier-shadow"
          >
            <h2 className="text-lg font-semibold text-stone-900">Images</h2>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {lead.images.map((img) => (
                <div
                  key={img.id}
                  className="group relative aspect-square overflow-hidden rounded-2xl"
                >
                  {img.url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={img.url}
                      alt={img.name}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  ) : (
                    <div
                      className={cn("absolute inset-0 bg-gradient-to-br", img.tone)}
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />
                  <p className="absolute bottom-2 left-2 right-2 truncate text-[11px] text-white/90">
                    {img.name}
                  </p>
                </div>
              ))}
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="rounded-2xl border border-stone-100 bg-white p-6 atelier-shadow"
          >
            <div className="flex items-center gap-2">
              <Ruler className="h-4 w-4 text-stone-500" />
              <h2 className="text-lg font-semibold text-stone-900">Dimensions</h2>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {(
                [
                  ["Width", dim.width],
                  ["Height", dim.height],
                  ["Depth", dim.depth],
                ] as const
              ).map(([label, value]) => (
                <div
                  key={label}
                  className="rounded-xl border border-stone-100 px-3 py-3 text-center"
                >
                  <p className="text-[10px] uppercase tracking-wide text-stone-400">
                    {label}
                  </p>
                  <p className="mt-1 text-xl font-semibold text-stone-900">
                    {value}
                    <span className="ml-0.5 text-sm font-normal text-stone-400">
                      {dim.unit}
                    </span>
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 border-t border-stone-100 pt-5">
              <h3 className="text-sm font-semibold text-stone-900">Material</h3>
              <p className="mt-2 text-sm text-stone-700">
                {lead.requirements.material}
                <span className="text-stone-400"> · </span>
                {lead.requirements.finish}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-stone-500">
                {lead.requirements.notes}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {lead.requirements.rooms.map((room) => (
                  <span
                    key={room}
                    className="rounded-full bg-stone-50 px-2.5 py-0.5 text-xs text-stone-600"
                  >
                    {room}
                  </span>
                ))}
              </div>
            </div>
          </motion.section>
        </div>

        {/* Quote form */}
        <motion.aside
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12 }}
          className="lg:sticky lg:top-20 lg:self-start"
        >
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-stone-100 bg-white p-6 atelier-shadow"
          >
            <h2 className="text-lg font-semibold text-stone-900">Quote form</h2>
            <p className="mt-1 text-sm text-stone-500">
              Submit a private quote for this RFQ.
            </p>

            <div className="mt-6 space-y-5">
              <div>
                <Label htmlFor="price">Price</Label>
                <div className="relative mt-2">
                  <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-stone-400">
                    $
                  </span>
                  <Input
                    id="price"
                    inputMode="decimal"
                    className="h-11 rounded-xl pl-7"
                    placeholder="6000"
                    value={price}
                    onChange={(e) =>
                      setPrice(e.target.value.replace(/[^\d.]/g, ""))
                    }
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="timeline">Timeline</Label>
                <Input
                  id="timeline"
                  className="mt-2 h-11 rounded-xl"
                  placeholder="e.g. 5–6 weeks"
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="warranty">Warranty</Label>
                <Input
                  id="warranty"
                  className="mt-2 h-11 rounded-xl"
                  placeholder="e.g. 5-year craftsmanship"
                  value={warranty}
                  onChange={(e) => setWarranty(e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="notes">Notes</Label>
                <Textarea
                  id="notes"
                  className="mt-2 min-h-28 rounded-xl"
                  placeholder="Scope inclusions, exclusions, hardware…"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>
            </div>

            <Button
              type="submit"
              className="mt-6 w-full rounded-full"
              disabled={!canSubmit || submitting}
            >
              {submitting ? (
                <motion.span
                  className="inline-flex items-center gap-2"
                  initial={{ opacity: 0.7 }}
                  animate={{ opacity: 1 }}
                >
                  <span className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                  Submitting…
                </motion.span>
              ) : (
                <>
                  <Send className="mr-1.5 h-4 w-4" />
                  Submit Quote
                </>
              )}
            </Button>
          </form>
        </motion.aside>
      </div>
    </VendorShell>
  );
}
