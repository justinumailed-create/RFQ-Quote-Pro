"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Zap } from "lucide-react";
import { AvatarImage } from "@/components/avatar-image";
import { VendorShell } from "@/components/vendor-shell";
import { Button } from "@/components/ui/button";
import {
  getVendorLeads,
  leadStatusColors,
  leadStatusLabels,
} from "@/lib/vendor-data";
import { formatRelative } from "@/lib/data";
import { fadeUp, stagger } from "@/lib/motion";
import { cn } from "@/lib/utils";

export default function VendorLeadsPage() {
  const leads = getVendorLeads();

  return (
    <VendorShell title="Leads" subtitle={`${leads.length} open RFQs near you`}>
      <motion.div
        initial="hidden"
        animate="visible"
        variants={stagger}
        className="space-y-3"
      >
        {leads.map((lead) => (
          <motion.div
            key={lead.id}
            variants={fadeUp}
            className="rounded-2xl border border-stone-100 bg-white p-5 atelier-shadow"
          >
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <AvatarImage
                    src={lead.customerAvatarUrl}
                    alt={lead.customer}
                    fallback={lead.customerAvatar}
                    size={36}
                  />
                  <h3 className="text-lg font-semibold text-stone-900">
                    {lead.title}
                  </h3>
                  <span
                    className={cn(
                      "rounded-full px-2.5 py-0.5 text-xs font-medium",
                      leadStatusColors[lead.status]
                    )}
                  >
                    {leadStatusLabels[lead.status]}
                  </span>
                  {lead.timeline === "Urgent" && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-0.5 text-xs font-medium text-rose-700">
                      <Zap className="h-3 w-3" />
                      Urgent
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm text-stone-500">
                  {lead.customer} · {lead.city} · posted{" "}
                  {formatRelative(lead.postedAt)}
                </p>
                <div className="mt-4 grid grid-cols-3 gap-3 sm:max-w-md">
                  <div className="rounded-xl bg-stone-50 px-3 py-2.5">
                    <p className="text-[10px] uppercase tracking-wide text-stone-400">
                      Distance
                    </p>
                    <p className="mt-0.5 font-semibold text-stone-900">
                      {lead.distanceKm} km
                    </p>
                  </div>
                  <div className="rounded-xl bg-stone-50 px-3 py-2.5">
                    <p className="text-[10px] uppercase tracking-wide text-stone-400">
                      Budget
                    </p>
                    <p className="mt-0.5 font-semibold text-stone-900">
                      {lead.budget}
                    </p>
                  </div>
                  <div className="rounded-xl bg-stone-50 px-3 py-2.5">
                    <p className="text-[10px] uppercase tracking-wide text-stone-400">
                      Timeline
                    </p>
                    <p className="mt-0.5 font-semibold text-stone-900">
                      {lead.timeline}
                    </p>
                  </div>
                </div>
              </div>
              <Button asChild className="rounded-full">
                <Link href={`/vendor/leads/${lead.id}`}>
                  Open RFQ
                  <ArrowUpRight className="ml-1 h-3.5 w-3.5" />
                </Link>
              </Button>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </VendorShell>
  );
}
