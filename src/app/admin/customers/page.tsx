"use client";

import { motion } from "framer-motion";
import { AvatarImage } from "@/components/avatar-image";
import { AdminShell } from "@/components/admin-shell";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatDate, getCustomers, getRfqs } from "@/lib/data";
import { fadeUp, stagger } from "@/lib/motion";

export default function AdminCustomersPage() {
  const customers = getCustomers();
  const rfqs = getRfqs();

  return (
    <AdminShell title="Customers" subtitle={`${customers.length} homeowners`}>
      <motion.div
        initial="hidden"
        animate="visible"
        variants={stagger}
        className="overflow-hidden rounded-2xl border border-stone-100 bg-white atelier-shadow"
      >
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead>Customer</TableHead>
              <TableHead>Company</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>RFQs</TableHead>
              <TableHead>Projects</TableHead>
              <TableHead>Member since</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {customers.map((customer) => {
              const count = rfqs.filter(
                (r) => r.customerId === customer.id
              ).length;
              return (
                <motion.tr
                  key={customer.id}
                  variants={fadeUp}
                  className="border-b hover:bg-stone-50/80"
                >
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <AvatarImage
                        src={customer.avatarUrl}
                        alt={customer.name}
                        fallback={customer.avatar}
                        size={36}
                      />
                      <div>
                        <p className="font-medium text-stone-900">
                          {customer.name}
                        </p>
                        <p className="text-xs text-stone-500">
                          {customer.email}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-stone-600">
                    {customer.company ?? "—"}
                  </TableCell>
                  <TableCell className="text-sm text-stone-600">
                    {customer.location}
                  </TableCell>
                  <TableCell>{count}</TableCell>
                  <TableCell>{customer.projectsCount}</TableCell>
                  <TableCell className="text-sm text-stone-500">
                    {formatDate(customer.memberSince)}
                  </TableCell>
                </motion.tr>
              );
            })}
          </TableBody>
        </Table>
      </motion.div>
    </AdminShell>
  );
}
