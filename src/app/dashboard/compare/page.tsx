"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  BadgeCheck,
  Check,
  Clock3,
  GitCompareArrows,
  MessageSquare,
  Shield,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import { AvatarImage } from "@/components/avatar-image";
import { CustomerShell } from "@/components/customer-shell";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { getComparisonVendors } from "@/lib/customer-data";
import { formatCurrency } from "@/lib/data";
import { cn } from "@/lib/utils";

type ComparisonVendor = ReturnType<typeof getComparisonVendors>[number];

const metrics = [
  { key: "price", label: "Price" },
  { key: "timeline", label: "Timeline" },
  { key: "warranty", label: "Warranty" },
  { key: "rating", label: "Rating" },
  { key: "yearsInBusiness", label: "Years in business" },
  { key: "materials", label: "Materials" },
] as const;

function metricValue(
  vendor: ComparisonVendor,
  key: (typeof metrics)[number]["key"]
) {
  switch (key) {
    case "price":
      return formatCurrency(vendor.price);
    case "timeline":
      return vendor.timeline;
    case "warranty":
      return vendor.warranty;
    case "rating":
      return `${vendor.rating} ★`;
    case "yearsInBusiness":
      return `${vendor.yearsInBusiness} yrs`;
    case "materials":
      return vendor.materials.join(" · ");
  }
}

export default function CompareVendorsPage() {
  const reduce = useReducedMotion();
  const vendors = useMemo(() => getComparisonVendors(), []);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [detailsVendor, setDetailsVendor] = useState<ComparisonVendor | null>(
    null
  );
  const [chatVendor, setChatVendor] = useState<ComparisonVendor | null>(null);
  const [justSelected, setJustSelected] = useState(false);

  const selected = useMemo(
    () => vendors.find((v) => v.id === selectedId) ?? null,
    [vendors, selectedId]
  );

  const bestPriceId = vendors.length
    ? vendors.reduce((best, v) => (v.price < best.price ? v : best)).id
    : null;
  const fastestId = vendors.length
    ? vendors.reduce((best, v) =>
        v.timelineWeeks < best.timelineWeeks ? v : best
      ).id
    : null;
  const topRatedId = vendors.length
    ? vendors.reduce((best, v) => (v.rating > best.rating ? v : best)).id
    : null;

  function selectVendor(vendor: ComparisonVendor) {
    setSelectedId(vendor.id);
    setJustSelected(true);
    window.setTimeout(() => setJustSelected(false), 1800);
  }

  return (
    <CustomerShell
      title="Compare vendors"
      subtitle={`${vendors.length} quotes · live mock data`}
      actions={
        <Button asChild size="sm" variant="outline" className="rounded-full">
          <Link href="/dashboard">Back to projects</Link>
        </Button>
      }
    >
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <div className="inline-flex items-center gap-2 rounded-full bg-stone-900 px-3 py-1.5 text-xs font-medium text-white">
          <GitCompareArrows className="h-3.5 w-3.5" />
          Side-by-side comparison
        </div>
        <p className="text-sm text-stone-500">
          Data from the shared mock dataset — select a vendor to highlight.
        </p>
      </div>

      <AnimatePresence>
        {selected && justSelected && (
          <motion.div
            initial={{ opacity: 0, y: -10, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -8, height: 0 }}
            className="mb-6 overflow-hidden"
          >
            <div className="flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
              <Check className="h-4 w-4 shrink-0" />
              <span>
                <strong>{selected.name}</strong> selected as your preferred
                vendor.
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: {
            transition: { staggerChildren: 0.07, delayChildren: 0.05 },
          },
        }}
        className="grid gap-4 md:grid-cols-2 xl:grid-cols-3"
      >
        {vendors.map((vendor, index) => {
          const isSelected = selectedId === vendor.id;
          const isBestPrice = vendor.id === bestPriceId;
          const isFastest = vendor.id === fastestId;
          const isTopRated = vendor.id === topRatedId;

          return (
            <motion.article
              key={vendor.id}
              layout
              variants={{
                hidden: { opacity: 0, y: 28, scale: 0.97 },
                visible: {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
                },
              }}
              whileHover={
                reduce
                  ? undefined
                  : {
                      y: -6,
                      transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
                    }
              }
              animate={
                isSelected
                  ? {
                      scale: 1.02,
                      transition: {
                        type: "spring",
                        stiffness: 320,
                        damping: 22,
                      },
                    }
                  : { scale: 1 }
              }
              className={cn(
                "relative flex flex-col overflow-hidden rounded-[1.75rem] border bg-white p-5 transition-shadow duration-300 sm:p-6",
                isSelected
                  ? "border-stone-900 shadow-[0_0_0_1px_#1c1917,0_16px_48px_rgba(28,25,23,0.18)]"
                  : "border-stone-100 atelier-shadow"
              )}
            >
              {isSelected && (
                <motion.div
                  layoutId="selected-glow"
                  className="pointer-events-none absolute inset-0 rounded-[1.75rem] ring-4 ring-stone-900/10"
                  transition={{ type: "spring", stiffness: 280, damping: 28 }}
                />
              )}

              <div className="relative flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <AvatarImage
                    src={vendor.avatarUrl}
                    alt={vendor.name}
                    fallback={vendor.logo}
                    size={48}
                    className="rounded-2xl"
                  />
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <h3 className="font-semibold text-stone-900">
                        {vendor.name}
                      </h3>
                      {vendor.verified && (
                        <BadgeCheck className="h-4 w-4 text-emerald-600" />
                      )}
                    </div>
                    <p className="text-xs text-stone-500">{vendor.location}</p>
                  </div>
                </div>
                {isSelected ? (
                  <motion.span
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="inline-flex items-center gap-1 rounded-full bg-stone-900 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-white"
                  >
                    <Sparkles className="h-3 w-3" />
                    Selected
                  </motion.span>
                ) : vendor.highlight ? (
                  <span className="rounded-full bg-stone-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-stone-600">
                    {vendor.highlight}
                  </span>
                ) : null}
              </div>

              <div className="relative mt-5">
                <p className="text-3xl font-semibold tracking-tight text-stone-900">
                  {formatCurrency(vendor.price)}
                </p>
                <p className="mt-1 text-xs text-stone-400">all-in estimate</p>
              </div>

              <dl className="relative mt-5 space-y-3 border-t border-stone-100 pt-5">
                <div className="flex items-center justify-between gap-3 text-sm">
                  <dt className="inline-flex items-center gap-1.5 text-stone-400">
                    <Clock3 className="h-3.5 w-3.5" />
                    Timeline
                  </dt>
                  <dd
                    className={cn(
                      "font-medium text-stone-900",
                      isFastest && "text-emerald-700"
                    )}
                  >
                    {vendor.timeline}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3 text-sm">
                  <dt className="inline-flex items-center gap-1.5 text-stone-400">
                    <Shield className="h-3.5 w-3.5" />
                    Warranty
                  </dt>
                  <dd className="max-w-[55%] text-right font-medium text-stone-900">
                    {vendor.warranty}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3 text-sm">
                  <dt className="inline-flex items-center gap-1.5 text-stone-400">
                    <Star className="h-3.5 w-3.5" />
                    Rating
                  </dt>
                  <dd
                    className={cn(
                      "font-medium text-stone-900",
                      isTopRated && "text-amber-700"
                    )}
                  >
                    {vendor.rating} ★
                    <span className="ml-1 text-xs font-normal text-stone-400">
                      ({vendor.reviews})
                    </span>
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3 text-sm">
                  <dt className="text-stone-400">Years in business</dt>
                  <dd className="font-medium text-stone-900">
                    {vendor.yearsInBusiness} yrs
                  </dd>
                </div>
                <div className="text-sm">
                  <dt className="text-stone-400">Materials</dt>
                  <dd className="mt-2 flex flex-wrap gap-1.5">
                    {vendor.materials.map((m) => (
                      <span
                        key={m}
                        className="rounded-full bg-stone-50 px-2.5 py-1 text-xs text-stone-600"
                      >
                        {m}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>

              {isBestPrice && (
                <p className="relative mt-4 text-xs font-medium text-emerald-700">
                  Lowest price in this comparison
                </p>
              )}

              <div className="relative mt-auto flex flex-wrap gap-2 border-t border-stone-100 pt-5">
                <Button
                  size="sm"
                  variant="outline"
                  className="rounded-full"
                  onClick={() => setDetailsVendor(vendor)}
                >
                  View Details
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="rounded-full"
                  onClick={() => setChatVendor(vendor)}
                >
                  <MessageSquare className="mr-1 h-3.5 w-3.5" />
                  Chat
                </Button>
                <Button
                  size="sm"
                  className={cn(
                    "rounded-full",
                    isSelected && "bg-emerald-700 hover:bg-emerald-800"
                  )}
                  onClick={() => selectVendor(vendor)}
                >
                  {isSelected ? (
                    <>
                      <Check className="mr-1 h-3.5 w-3.5" />
                      Selected
                    </>
                  ) : (
                    "Select Vendor"
                  )}
                </Button>
              </div>
            </motion.article>
          );
        })}
      </motion.div>

      {vendors.length > 0 && (
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 overflow-hidden rounded-2xl border border-stone-100 bg-white atelier-shadow"
        >
          <div className="border-b border-stone-100 px-5 py-4">
            <h2 className="text-sm font-semibold text-stone-900">
              Quick comparison table
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead>
                <tr className="border-b border-stone-100 text-xs uppercase tracking-wide text-stone-400">
                  <th className="px-5 py-3 font-medium">Metric</th>
                  {vendors.map((v) => (
                    <th
                      key={v.id}
                      className={cn(
                        "px-4 py-3 font-medium",
                        selectedId === v.id && "bg-stone-900 text-white"
                      )}
                    >
                      {v.logo}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {metrics.map((metric) => (
                  <tr key={metric.key} className="border-b border-stone-50">
                    <td className="px-5 py-3 font-medium text-stone-500">
                      {metric.label}
                    </td>
                    {vendors.map((v) => (
                      <td
                        key={v.id}
                        className={cn(
                          "max-w-[140px] px-4 py-3 text-stone-900",
                          selectedId === v.id && "bg-stone-50 font-semibold"
                        )}
                      >
                        <span className="line-clamp-2">
                          {metricValue(v, metric.key)}
                        </span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.section>
      )}

      <Dialog
        open={!!detailsVendor}
        onOpenChange={(open) => !open && setDetailsVendor(null)}
      >
        <DialogContent className="max-w-md rounded-3xl">
          {detailsVendor && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <AvatarImage
                    src={detailsVendor.avatarUrl}
                    alt={detailsVendor.name}
                    fallback={detailsVendor.logo}
                    size={36}
                    className="rounded-xl"
                  />
                  {detailsVendor.name}
                </DialogTitle>
                <DialogDescription>{detailsVendor.summary}</DialogDescription>
              </DialogHeader>
              <dl className="mt-2 space-y-3 text-sm">
                {metrics.map((m) => (
                  <div
                    key={m.key}
                    className="flex justify-between gap-4 border-b border-stone-100 pb-2"
                  >
                    <dt className="text-stone-400">{m.label}</dt>
                    <dd className="max-w-[60%] text-right font-medium text-stone-900">
                      {metricValue(detailsVendor, m.key)}
                    </dd>
                  </div>
                ))}
              </dl>
            </>
          )}
        </DialogContent>
      </Dialog>

      <AnimatePresence>
        {chatVendor && (
          <>
            <motion.button
              type="button"
              aria-label="Close chat"
              className="fixed inset-0 z-40 bg-stone-900/30 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setChatVendor(null)}
            />
            <motion.aside
              initial={{ x: 420, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 420, opacity: 0 }}
              transition={{ type: "spring", stiffness: 280, damping: 28 }}
              className="fixed bottom-0 right-0 top-0 z-50 flex w-full max-w-md flex-col border-l border-stone-200 bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-stone-100 px-5 py-4">
                <div className="flex items-center gap-3">
                  <AvatarImage
                    src={chatVendor.avatarUrl}
                    alt={chatVendor.name}
                    fallback={chatVendor.logo}
                    size={40}
                    className="rounded-xl"
                  />
                  <div>
                    <p className="font-semibold text-stone-900">
                      {chatVendor.name}
                    </p>
                    <p className="text-xs text-stone-500">Mock chat</p>
                  </div>
                </div>
                <button
                  type="button"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-stone-200"
                  onClick={() => setChatVendor(null)}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="flex-1 space-y-3 overflow-y-auto px-5 py-5">
                <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-stone-100 px-4 py-3 text-sm text-stone-700">
                  Thanks for reviewing our quote. Happy to clarify scope or
                  materials.
                </div>
                <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-stone-900 px-4 py-3 text-sm text-white">
                  Could you confirm soft-close and the warranty start date?
                </div>
              </div>
              <div className="border-t border-stone-100 p-4">
                <div className="flex gap-2">
                  <input
                    className="h-11 flex-1 rounded-full border border-stone-200 px-4 text-sm outline-none focus:border-stone-400"
                    placeholder="Write a message…"
                  />
                  <Button className="rounded-full" type="button">
                    Send
                  </Button>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </CustomerShell>
  );
}
