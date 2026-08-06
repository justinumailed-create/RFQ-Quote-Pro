"use client";

import { motion } from "framer-motion";
import { CustomerShell } from "@/components/customer-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { getCustomerDashboard } from "@/lib/customer-data";
import { fadeUp } from "@/lib/motion";

export default function CustomerSettingsPage() {
  const { customer } = getCustomerDashboard();

  return (
    <CustomerShell title="Settings">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="mx-auto max-w-xl space-y-6"
      >
        <div className="rounded-2xl border border-stone-100 bg-white p-6 atelier-shadow">
          <h2 className="text-sm font-semibold text-stone-900">Profile</h2>
          <div className="mt-5 space-y-4">
            <div>
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                className="mt-2 h-11 rounded-xl"
                defaultValue={customer.name}
              />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                className="mt-2 h-11 rounded-xl"
                defaultValue={customer.email}
              />
            </div>
            <div>
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                className="mt-2 h-11 rounded-xl"
                defaultValue={customer.location}
              />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-stone-100 bg-white p-6 atelier-shadow">
          <h2 className="text-sm font-semibold text-stone-900">Notifications</h2>
          <div className="mt-5 space-y-4">
            {[
              ["New vendor quotes", true],
              ["Message replies", true],
              ["Appointment reminders", true],
              ["Marketing updates", false],
            ].map(([label, on]) => (
              <div
                key={String(label)}
                className="flex items-center justify-between gap-3"
              >
                <p className="text-sm text-stone-700">{label}</p>
                <Switch defaultChecked={Boolean(on)} />
              </div>
            ))}
          </div>
        </div>

        <Button className="rounded-full">Save changes</Button>
        <p className="text-xs text-stone-400">Mock settings — nothing is persisted.</p>
      </motion.div>
    </CustomerShell>
  );
}
