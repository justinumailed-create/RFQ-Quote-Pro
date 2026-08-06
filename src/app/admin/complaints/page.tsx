"use client";

import { motion } from "framer-motion";
import { AdminShell } from "@/components/admin-shell";
import {
  adminStatusColors,
  adminStatusLabels,
  getComplaints,
} from "@/lib/admin-data";
import { formatRelative } from "@/lib/data";
import { fadeUp, stagger } from "@/lib/motion";
import { cn } from "@/lib/utils";

export default function AdminComplaintsPage() {
  const complaints = getComplaints();

  return (
    <AdminShell title="Customer complaints" subtitle="Support & disputes">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={stagger}
        className="space-y-3"
      >
        {complaints.map((c) => (
          <motion.div
            key={c.id}
            variants={fadeUp}
            className="rounded-2xl border border-stone-100 bg-white p-5 atelier-shadow"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-semibold text-stone-900">{c.subject}</h3>
                  <span
                    className={cn(
                      "rounded-full px-2.5 py-0.5 text-xs font-medium",
                      adminStatusColors[c.severity]
                    )}
                  >
                    {adminStatusLabels[c.severity]} severity
                  </span>
                  <span
                    className={cn(
                      "rounded-full px-2.5 py-0.5 text-xs font-medium",
                      adminStatusColors[c.status]
                    )}
                  >
                    {adminStatusLabels[c.status]}
                  </span>
                </div>
                <p className="mt-2 text-sm text-stone-500">
                  {c.customer} reported {c.vendor} on {c.project}
                </p>
              </div>
              <p className="text-xs text-stone-400">{formatRelative(c.at)}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </AdminShell>
  );
}
