"use client";

import { motion } from "framer-motion";
import { AdminShell } from "@/components/admin-shell";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  adminStatusColors,
  adminStatusLabels,
  getLatestRfqs,
} from "@/lib/admin-data";
import { formatRelative } from "@/lib/data";
import { fadeUp, stagger } from "@/lib/motion";
import { cn } from "@/lib/utils";

export default function AdminRfqsPage() {
  const rfqs = getLatestRfqs();

  return (
    <AdminShell title="All RFQs" subtitle="Platform projects">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={stagger}
        className="overflow-hidden rounded-2xl border border-stone-100 bg-white atelier-shadow"
      >
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead>Project</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Budget</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Submitted</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rfqs.map((rfq) => (
              <motion.tr
                key={rfq.id}
                variants={fadeUp}
                className="border-b hover:bg-stone-50/80"
              >
                <TableCell>
                  <p className="font-medium text-stone-900">{rfq.title}</p>
                  <p className="text-xs text-stone-500">{rfq.location}</p>
                </TableCell>
                <TableCell className="text-sm">{rfq.customer}</TableCell>
                <TableCell className="text-sm text-stone-600">
                  {rfq.budget}
                </TableCell>
                <TableCell>
                  <span
                    className={cn(
                      "rounded-full px-2.5 py-0.5 text-xs font-medium",
                      adminStatusColors[rfq.status]
                    )}
                  >
                    {adminStatusLabels[rfq.status]}
                  </span>
                </TableCell>
                <TableCell className="text-sm text-stone-500">
                  {formatRelative(rfq.at)}
                </TableCell>
              </motion.tr>
            ))}
          </TableBody>
        </Table>
      </motion.div>
    </AdminShell>
  );
}
