"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CustomerShell } from "@/components/customer-shell";
import { Button } from "@/components/ui/button";
import { getCustomerProjects } from "@/lib/customer-data";
import { formatCurrency } from "@/lib/data";
import { fadeUp, stagger } from "@/lib/motion";

export default function CustomerQuotesPage() {
  const projects = getCustomerProjects().filter((p) => p.vendorQuotes.length > 0);
  const allQuotes = projects.flatMap((p) =>
    p.vendorQuotes.map((q) => ({ ...q, project: p }))
  );

  return (
    <CustomerShell title="Quotes">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={stagger}
        className="space-y-4"
      >
        {allQuotes.map((quote) => (
          <motion.div
            key={quote.id}
            variants={fadeUp}
            className="flex flex-col gap-4 rounded-2xl border border-stone-100 bg-white p-5 atelier-shadow sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-stone-900 text-xs font-semibold text-white">
                {quote.logo}
              </div>
              <div>
                <p className="font-medium text-stone-900">{quote.vendorName}</p>
                <p className="text-sm text-stone-500">
                  {quote.project.title} · ★ {quote.rating} · {quote.completionWeeks}{" "}
                  wks · {quote.warranty}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <p className="text-lg font-semibold text-stone-900">
                {formatCurrency(quote.price)}
              </p>
              <Button asChild size="sm" className="rounded-full">
                <Link href={`/dashboard/projects/${quote.project.id}`}>
                  Open project
                </Link>
              </Button>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </CustomerShell>
  );
}
