"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { AvatarImage } from "@/components/avatar-image";
import { AdminShell } from "@/components/admin-shell";
import { Button } from "@/components/ui/button";
import { getApprovalQueue, type ApprovalItem } from "@/lib/admin-data";
import { formatDate, formatRelative } from "@/lib/data";
import { fadeUp, stagger } from "@/lib/motion";

export default function AdminApprovalsPage() {
  const [queue, setQueue] = useState(getApprovalQueue());
  const [toast, setToast] = useState<string | null>(null);

  function decide(item: ApprovalItem, action: "approved" | "rejected") {
    setQueue((q) => q.filter((i) => i.id !== item.id));
    setToast(
      action === "approved"
        ? `${item.name} approved`
        : `${item.name} rejected`
    );
    window.setTimeout(() => setToast(null), 2000);
  }

  return (
    <AdminShell title="Vendor approval queue" subtitle="Pending verification">
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mb-6 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {queue.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-stone-200 bg-white px-6 py-16 text-center text-sm text-stone-500">
          Approval queue is empty. All vendors are reviewed.
        </div>
      ) : (
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="space-y-4"
        >
          {queue.map((item) => (
            <motion.div
              key={item.id}
              layout
              variants={fadeUp}
              className="rounded-2xl border border-stone-100 bg-white p-5 atelier-shadow sm:p-6"
            >
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div className="flex items-start gap-3">
                  <AvatarImage
                    src={item.avatarUrl}
                    alt={item.name}
                    fallback={item.avatar}
                    size={48}
                    className="rounded-2xl"
                  />
                  <div>
                    <h3 className="text-lg font-semibold text-stone-900">
                      {item.name}
                    </h3>
                    <p className="text-sm text-stone-500">
                      {item.location} · {item.yearsInBusiness} years in business
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {item.specialty.map((s) => (
                        <span
                          key={s}
                          className="rounded-full bg-stone-50 px-2.5 py-0.5 text-xs capitalize text-stone-600"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {item.documents.map((doc) => (
                        <span
                          key={doc}
                          className="rounded-lg border border-stone-200 px-2.5 py-1 text-xs text-stone-600"
                        >
                          {doc}
                        </span>
                      ))}
                    </div>
                    <p className="mt-3 text-xs text-stone-400">
                      Submitted {formatRelative(item.submittedAt)} ·{" "}
                      {formatDate(item.submittedAt)}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 gap-2">
                  <Button
                    size="sm"
                    className="rounded-full bg-emerald-700 hover:bg-emerald-800"
                    onClick={() => decide(item, "approved")}
                  >
                    <Check className="mr-1 h-3.5 w-3.5" />
                    Approve
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="rounded-full"
                    onClick={() => decide(item, "rejected")}
                  >
                    <X className="mr-1 h-3.5 w-3.5" />
                    Reject
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}
    </AdminShell>
  );
}
