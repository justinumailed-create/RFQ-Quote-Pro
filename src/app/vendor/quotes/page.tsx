"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { VendorShell } from "@/components/vendor-shell";
import { Button } from "@/components/ui/button";
import {
  getVendorSubmittedQuotes,
  leadStatusColors,
  leadStatusLabels,
} from "@/lib/vendor-data";
import { formatCurrency, formatDate } from "@/lib/data";
import { fadeUp, stagger } from "@/lib/motion";
import { cn } from "@/lib/utils";

export default function VendorQuotesPage() {
  const quotes = getVendorSubmittedQuotes();

  return (
    <VendorShell title="Quotes" subtitle="Submitted & accepted">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={stagger}
        className="space-y-3"
      >
        {quotes.map((quote) => (
          <motion.div
            key={quote.id}
            variants={fadeUp}
            className="flex flex-col gap-4 rounded-2xl border border-stone-100 bg-white p-5 atelier-shadow sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-semibold text-stone-900">{quote.title}</h3>
                <span
                  className={cn(
                    "rounded-full px-2.5 py-0.5 text-xs font-medium",
                    leadStatusColors[quote.status]
                  )}
                >
                  {leadStatusLabels[quote.status]}
                </span>
              </div>
              <p className="mt-1 text-sm text-stone-500">
                {quote.customer} · {quote.timeline} · submitted{" "}
                {formatDate(quote.submittedAt)}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <p className="text-lg font-semibold text-stone-900">
                {formatCurrency(quote.amount)}
              </p>
              {quote.leadId.startsWith("lead_") && (
                <Button asChild size="sm" variant="outline" className="rounded-full">
                  <Link href={`/vendor/leads/${quote.leadId}`}>Open RFQ</Link>
                </Button>
              )}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </VendorShell>
  );
}
