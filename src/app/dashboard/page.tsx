"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  FileText,
  FolderKanban,
  MessageSquare,
  Store,
} from "lucide-react";
import { CustomerShell } from "@/components/customer-shell";
import { StatCard } from "@/components/stat-card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  getCustomerDashboard,
  getCustomerProjects,
  projectStatusColors,
  projectStatusLabels,
} from "@/lib/customer-data";
import { formatDate } from "@/lib/data";
import { fadeUp, stagger } from "@/lib/motion";
import { cn } from "@/lib/utils";

export default function CustomerDashboardPage() {
  const { stats } = getCustomerDashboard();
  const projects = getCustomerProjects();

  return (
    <CustomerShell
      title="Projects"
      actions={
        <Button asChild size="sm" className="rounded-full">
          <Link href="/request-quote">New RFQ</Link>
        </Button>
      }
    >
      <motion.div
        initial="hidden"
        animate="visible"
        variants={stagger}
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        <StatCard
          label="Projects"
          value={String(stats.projects)}
          hint="Active & completed"
          icon={FolderKanban}
        />
        <StatCard
          label="Pending Quotes"
          value={String(stats.pendingQuotes)}
          hint="Awaiting your review"
          icon={FileText}
        />
        <StatCard
          label="Selected Vendor"
          value={stats.selectedVendor.split(" ")[0]}
          hint={stats.selectedVendor}
          icon={Store}
        />
        <StatCard
          label="Messages"
          value={String(stats.messages)}
          hint="Unread conversations"
          icon={MessageSquare}
        />
      </motion.div>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={stagger}
        className="mt-8 overflow-hidden rounded-2xl border border-stone-100 bg-white atelier-shadow"
      >
        <div className="flex items-center justify-between border-b border-stone-100 px-5 py-4">
          <h2 className="text-sm font-semibold text-stone-900">Your projects</h2>
          <p className="text-xs text-stone-400">{projects.length} total</p>
        </div>
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead>Project</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Quotes Received</TableHead>
              <TableHead>Updated</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {projects.map((project) => (
              <motion.tr
                key={project.id}
                variants={fadeUp}
                className="border-b transition-colors duration-200 hover:bg-stone-50/80"
              >
                <TableCell>
                  <p className="font-medium text-stone-900">{project.title}</p>
                  <p className="text-xs text-stone-500">
                    {project.type} · {project.location}
                  </p>
                </TableCell>
                <TableCell>
                  <span
                    className={cn(
                      "inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium",
                      projectStatusColors[project.status]
                    )}
                  >
                    {projectStatusLabels[project.status]}
                  </span>
                </TableCell>
                <TableCell className="font-medium text-stone-900">
                  {project.quotesReceived}
                </TableCell>
                <TableCell className="text-sm text-stone-500">
                  {formatDate(project.updatedAt)}
                </TableCell>
                <TableCell className="text-right">
                  <Button asChild size="sm" variant="outline" className="rounded-full">
                    <Link href={`/dashboard/projects/${project.id}`}>
                      Open
                      <ArrowUpRight className="ml-1 h-3.5 w-3.5" />
                    </Link>
                  </Button>
                </TableCell>
              </motion.tr>
            ))}
          </TableBody>
        </Table>
      </motion.div>
    </CustomerShell>
  );
}
