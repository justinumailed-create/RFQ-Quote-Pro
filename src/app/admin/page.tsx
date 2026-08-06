"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Building2,
  FileText,
  FolderKanban,
  Users,
} from "lucide-react";
import { AvatarImage } from "@/components/avatar-image";
import { AdminShell } from "@/components/admin-shell";
import { AreaChart, BarChart } from "@/components/admin-charts";
import { StatCard } from "@/components/stat-card";
import { Button } from "@/components/ui/button";
import {
  adminStatusColors,
  adminStatusLabels,
  getAdminStats,
  getApprovalQueue,
  getComplaints,
  getLatestRfqs,
  getLatestVendors,
  getProjectsPerMonth,
  getVendorGrowth,
} from "@/lib/admin-data";
import { formatRelative } from "@/lib/data";
import { fadeUp, stagger } from "@/lib/motion";
import { cn } from "@/lib/utils";

export default function AdminOverviewPage() {
  const stats = getAdminStats();
  const projects = getProjectsPerMonth();
  const growth = getVendorGrowth();
  const rfqs = getLatestRfqs();
  const vendors = getLatestVendors();
  const approvals = getApprovalQueue().slice(0, 3);
  const complaints = getComplaints().slice(0, 4);

  return (
    <AdminShell title="Overview">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={stagger}
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        <StatCard
          label="Projects Today"
          value={String(stats.projectsToday)}
          hint="New RFQs in last 24h"
          icon={FolderKanban}
        />
        <StatCard
          label="Active Vendors"
          value={String(stats.activeVendors)}
          hint="Verified & accepting leads"
          icon={Building2}
        />
        <StatCard
          label="Customers"
          value={stats.customers.toLocaleString()}
          hint="Registered homeowners"
          icon={Users}
        />
        <StatCard
          label="Quotes Submitted"
          value={String(stats.quotesSubmitted)}
          hint="This month"
          icon={FileText}
        />
      </motion.div>

      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        <BarChart data={projects} label="Projects per month" />
        <AreaChart data={growth} label="Vendor growth" />
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-2xl border border-stone-100 bg-white atelier-shadow"
        >
          <div className="flex items-center justify-between border-b border-stone-100 px-5 py-4">
            <h2 className="text-sm font-semibold text-stone-900">Latest RFQs</h2>
            <Button asChild size="sm" variant="ghost" className="rounded-full">
              <Link href="/admin/rfqs">View all</Link>
            </Button>
          </div>
          <ul className="divide-y divide-stone-50">
            {rfqs.map((rfq) => (
              <li
                key={rfq.id}
                className="flex items-start justify-between gap-3 px-5 py-3.5"
              >
                <div className="min-w-0">
                  <p className="font-medium text-stone-900">{rfq.title}</p>
                  <p className="truncate text-sm text-stone-500">
                    {rfq.customer} · {rfq.location}
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <span
                    className={cn(
                      "inline-flex rounded-full px-2 py-0.5 text-[10px] font-medium",
                      adminStatusColors[rfq.status]
                    )}
                  >
                    {adminStatusLabels[rfq.status]}
                  </span>
                  <p className="mt-1 text-xs text-stone-400">
                    {formatRelative(rfq.at)}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="rounded-2xl border border-stone-100 bg-white atelier-shadow"
        >
          <div className="flex items-center justify-between border-b border-stone-100 px-5 py-4">
            <h2 className="text-sm font-semibold text-stone-900">
              Latest Vendors
            </h2>
            <Button asChild size="sm" variant="ghost" className="rounded-full">
              <Link href="/admin/vendors">View all</Link>
            </Button>
          </div>
          <ul className="divide-y divide-stone-50">
            {vendors.map((v) => (
              <li key={v.id} className="flex items-center gap-3 px-5 py-3.5">
                <AvatarImage
                  src={v.avatarUrl}
                  alt={v.name}
                  fallback={v.avatar}
                  size={36}
                />
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-stone-900">{v.name}</p>
                  <p className="truncate text-sm text-stone-500">
                    {v.location} · {v.specialty}
                  </p>
                </div>
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[10px] font-medium",
                    adminStatusColors[v.status]
                  )}
                >
                  {adminStatusLabels[v.status]}
                </span>
              </li>
            ))}
          </ul>
        </motion.section>
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        <motion.section
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="rounded-2xl border border-stone-100 bg-white p-5 atelier-shadow sm:p-6"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-stone-900">
              Vendor approval queue
            </h2>
            <Button asChild size="sm" variant="outline" className="rounded-full">
              <Link href="/admin/approvals">Open queue</Link>
            </Button>
          </div>
          <div className="mt-4 space-y-3">
            {approvals.map((item) => (
              <motion.div
                key={item.id}
                variants={fadeUp}
                className="flex items-center justify-between gap-3 rounded-xl bg-stone-50 px-3 py-3"
              >
                <div className="flex items-center gap-3">
                  <AvatarImage
                    src={item.avatarUrl}
                    alt={item.name}
                    fallback={item.avatar}
                    size={36}
                  />
                  <div>
                    <p className="text-sm font-medium text-stone-900">
                      {item.name}
                    </p>
                    <p className="text-xs text-stone-500">
                      {item.yearsInBusiness} yrs · {item.location}
                    </p>
                  </div>
                </div>
                <span className="text-xs text-stone-400">
                  {formatRelative(item.submittedAt)}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="rounded-2xl border border-stone-100 bg-white p-5 atelier-shadow sm:p-6"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-stone-900">
              Customer complaints
            </h2>
            <Button asChild size="sm" variant="outline" className="rounded-full">
              <Link href="/admin/complaints">View all</Link>
            </Button>
          </div>
          <div className="mt-4 space-y-3">
            {complaints.map((c) => (
              <motion.div
                key={c.id}
                variants={fadeUp}
                className="rounded-xl border border-stone-100 px-3 py-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-medium text-stone-900">{c.subject}</p>
                  <span
                    className={cn(
                      "shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium",
                      adminStatusColors[c.severity]
                    )}
                  >
                    {adminStatusLabels[c.severity]}
                  </span>
                </div>
                <p className="mt-1 text-xs text-stone-500">
                  {c.customer} → {c.vendor} · {c.project}
                </p>
                <div className="mt-2 flex items-center justify-between">
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-[10px] font-medium",
                      adminStatusColors[c.status]
                    )}
                  >
                    {adminStatusLabels[c.status]}
                  </span>
                  <span className="text-xs text-stone-400">
                    {formatRelative(c.at)}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>
    </AdminShell>
  );
}
