"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  ClipboardList,
  DollarSign,
  Zap,
} from "lucide-react";
import { VendorShell } from "@/components/vendor-shell";
import { StatCard } from "@/components/stat-card";
import { Button } from "@/components/ui/button";
import {
  getVendorDashboard,
  getVendorLeads,
  leadStatusColors,
  leadStatusLabels,
} from "@/lib/vendor-data";
import { formatCurrency, formatRelative } from "@/lib/data";
import { fadeUp, stagger } from "@/lib/motion";
import { cn } from "@/lib/utils";

export default function VendorOverviewPage() {
  const { stats } = getVendorDashboard();
  const leads = getVendorLeads();

  return (
    <VendorShell title="Overview">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={stagger}
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        <StatCard
          label="New Leads"
          value={String(stats.newLeads)}
          hint="Matched to your specialty"
          icon={Briefcase}
        />
        <StatCard
          label="Submitted Quotes"
          value={String(stats.submittedQuotes)}
          hint="Awaiting customer decision"
          icon={ClipboardList}
        />
        <StatCard
          label="Accepted Jobs"
          value={String(stats.acceptedJobs)}
          hint="In your pipeline"
          icon={CheckCircle2}
        />
        <StatCard
          label="Revenue"
          value={formatCurrency(stats.revenue)}
          hint="YTD accepted volume"
          icon={DollarSign}
        />
      </motion.div>

      <div className="mt-8 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-stone-900">Lead list</h2>
        <Button asChild variant="outline" size="sm" className="rounded-full">
          <Link href="/vendor/leads">View all</Link>
        </Button>
      </div>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={stagger}
        className="mt-4 space-y-3"
      >
        {leads.map((lead) => (
          <motion.div
            key={lead.id}
            variants={fadeUp}
            className="rounded-2xl border border-stone-100 bg-white p-5 atelier-shadow transition-shadow hover:shadow-[0_8px_30px_rgba(0,0,0,0.07)]"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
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
                <p className="mt-1 text-sm text-stone-500">
                  {lead.customer} · {lead.city} · {formatRelative(lead.postedAt)}
                </p>
                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                  <div>
                    <p className="text-[10px] uppercase tracking-wide text-stone-400">
                      Distance
                    </p>
                    <p className="font-medium text-stone-900">
                      {lead.distanceKm} km
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-wide text-stone-400">
                      Budget
                    </p>
                    <p className="font-medium text-stone-900">{lead.budget}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-wide text-stone-400">
                      Timeline
                    </p>
                    <p className="font-medium text-stone-900">{lead.timeline}</p>
                  </div>
                </div>
              </div>
              <Button asChild className="shrink-0 rounded-full">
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
