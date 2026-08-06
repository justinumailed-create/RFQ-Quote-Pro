"use client";

import { motion } from "framer-motion";
import { CalendarDays, MapPin } from "lucide-react";
import { CustomerShell } from "@/components/customer-shell";
import {
  getCustomerAppointments,
  projectStatusColors,
  projectStatusLabels,
} from "@/lib/customer-data";
import { formatDate } from "@/lib/data";
import { fadeUp, stagger } from "@/lib/motion";
import { cn } from "@/lib/utils";

export default function CustomerAppointmentsPage() {
  const appointments = getCustomerAppointments();

  return (
    <CustomerShell title="Appointments">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={stagger}
        className="grid gap-4 md:grid-cols-2 xl:grid-cols-3"
      >
        {appointments.map((apt) => (
          <motion.div
            key={apt.id}
            variants={fadeUp}
            className="rounded-2xl border border-stone-100 bg-white p-5 atelier-shadow"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-stone-50 text-stone-700">
                <CalendarDays className="h-4 w-4" />
              </div>
              <span
                className={cn(
                  "rounded-full px-2.5 py-0.5 text-xs font-medium",
                  projectStatusColors[apt.status]
                )}
              >
                {projectStatusLabels[apt.status]}
              </span>
            </div>
            <h3 className="mt-4 font-semibold text-stone-900">{apt.title}</h3>
            <p className="mt-1 text-sm text-stone-500">{apt.vendor}</p>
            <p className="mt-4 text-sm font-medium text-stone-900">
              {formatDate(apt.date)} · {apt.time}
            </p>
            <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-stone-500">
              <MapPin className="h-3 w-3" />
              {apt.location}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </CustomerShell>
  );
}
