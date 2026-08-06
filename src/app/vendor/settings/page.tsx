"use client";

import { motion } from "framer-motion";
import { VendorShell } from "@/components/vendor-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { getVendorDashboard } from "@/lib/vendor-data";
import { fadeUp } from "@/lib/motion";

export default function VendorSettingsPage() {
  const { vendor } = getVendorDashboard();

  return (
    <VendorShell title="Settings">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="mx-auto max-w-xl space-y-6"
      >
        <div className="rounded-2xl border border-stone-100 bg-white p-6 atelier-shadow">
          <h2 className="text-sm font-semibold text-stone-900">Shop profile</h2>
          <div className="mt-5 space-y-4">
            <div>
              <Label htmlFor="name">Business name</Label>
              <Input
                id="name"
                className="mt-2 h-11 rounded-xl"
                defaultValue={vendor.name}
              />
            </div>
            <div>
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                className="mt-2 h-11 rounded-xl"
                defaultValue={vendor.location}
              />
            </div>
            <div>
              <Label htmlFor="specialty">Specialties</Label>
              <Input
                id="specialty"
                className="mt-2 h-11 rounded-xl"
                defaultValue={vendor.specialty.join(", ")}
              />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-stone-100 bg-white p-6 atelier-shadow">
          <h2 className="text-sm font-semibold text-stone-900">Lead alerts</h2>
          <div className="mt-5 space-y-4">
            {[
              ["New leads in my radius", true],
              ["Urgent timeline RFQs", true],
              ["Quote accepted notifications", true],
              ["Weekly digest", false],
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
    </VendorShell>
  );
}
