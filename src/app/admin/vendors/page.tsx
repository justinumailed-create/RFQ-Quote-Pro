"use client";

import { motion } from "framer-motion";
import { AvatarImage } from "@/components/avatar-image";
import { AdminShell } from "@/components/admin-shell";
import {
  adminStatusColors,
  adminStatusLabels,
  getLatestVendors,
} from "@/lib/admin-data";
import {
  formatCurrency,
  formatRelative,
  getQuotes,
  getVendors,
} from "@/lib/data";
import { fadeUp, stagger } from "@/lib/motion";
import { cn } from "@/lib/utils";

export default function AdminVendorsPage() {
  const latest = getLatestVendors();
  const vendors = getVendors();
  const quotes = getQuotes();

  return (
    <AdminShell title="Vendors" subtitle={`${vendors.length} in network`}>
      <motion.div
        initial="hidden"
        animate="visible"
        variants={stagger}
        className="mb-8 grid gap-4 md:grid-cols-2"
      >
        {latest.map((v) => (
          <motion.div
            key={v.id}
            variants={fadeUp}
            className="flex items-center gap-3 rounded-2xl border border-stone-100 bg-white p-4 atelier-shadow"
          >
            <AvatarImage
              src={v.avatarUrl}
              alt={v.name}
              fallback={v.avatar}
              size={44}
            />
            <div className="min-w-0 flex-1">
              <p className="font-medium text-stone-900">{v.name}</p>
              <p className="truncate text-sm text-stone-500">
                {v.location} · joined {formatRelative(v.joinedAt)}
              </p>
            </div>
            <span
              className={cn(
                "rounded-full px-2.5 py-0.5 text-xs font-medium",
                adminStatusColors[v.status]
              )}
            >
              {adminStatusLabels[v.status]}
            </span>
          </motion.div>
        ))}
      </motion.div>

      <h2 className="mb-4 text-sm font-semibold text-stone-900">
        Verified network
      </h2>
      <motion.div
        initial="hidden"
        animate="visible"
        variants={stagger}
        className="grid gap-4 md:grid-cols-2 xl:grid-cols-3"
      >
        {vendors.map((vendor) => {
          const volume = quotes
            .filter((q) => q.vendorId === vendor.id)
            .reduce((n, q) => n + q.amount, 0);
          return (
            <motion.div
              key={vendor.id}
              variants={fadeUp}
              className="rounded-2xl border border-stone-100 bg-white p-5 atelier-shadow"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <AvatarImage
                    src={vendor.avatarUrl}
                    alt={vendor.name}
                    fallback={vendor.avatar}
                    size={44}
                  />
                  <div>
                    <p className="font-medium text-stone-900">{vendor.name}</p>
                    <p className="text-sm text-stone-500">{vendor.location}</p>
                  </div>
                </div>
                <p className="text-sm font-semibold text-stone-900">
                  ★ {vendor.rating}
                </p>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {vendor.specialty.map((s) => (
                  <span
                    key={s}
                    className="rounded-full bg-stone-50 px-2.5 py-0.5 text-xs capitalize text-stone-600"
                  >
                    {s}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-sm text-stone-500">
                {vendor.yearsInBusiness} yrs · {vendor.completedJobs} jobs ·{" "}
                {formatCurrency(volume)} quoted
              </p>
              <p className="mt-1 text-xs text-stone-400">
                {vendor.defaultWarranty}
              </p>
            </motion.div>
          );
        })}
      </motion.div>
    </AdminShell>
  );
}
