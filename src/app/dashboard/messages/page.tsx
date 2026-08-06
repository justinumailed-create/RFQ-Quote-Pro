"use client";

import { motion } from "framer-motion";
import { AvatarImage } from "@/components/avatar-image";
import { CustomerShell } from "@/components/customer-shell";
import { getCustomerMessages } from "@/lib/customer-data";
import { formatRelative } from "@/lib/data";
import { fadeUp, stagger } from "@/lib/motion";
import { cn } from "@/lib/utils";

export default function CustomerMessagesPage() {
  const messages = getCustomerMessages();

  return (
    <CustomerShell title="Messages">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={stagger}
        className="overflow-hidden rounded-2xl border border-stone-100 bg-white atelier-shadow"
      >
        {messages.length === 0 ? (
          <p className="px-5 py-10 text-center text-sm text-stone-500">
            No messages yet.
          </p>
        ) : (
          messages.map((msg, i) => (
            <motion.button
              key={msg.id}
              type="button"
              variants={fadeUp}
              className={cn(
                "flex w-full items-start gap-3 border-b border-stone-50 px-5 py-4 text-left transition-colors last:border-0 hover:bg-stone-50/80",
                msg.unread && "bg-amber-50/30"
              )}
            >
              <AvatarImage
                src={msg.avatarUrl}
                alt={msg.from}
                fallback={msg.avatar}
                size={40}
                className="shrink-0"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate font-medium text-stone-900">
                      {msg.from}
                      {msg.unread && (
                        <span className="ml-2 inline-block h-1.5 w-1.5 rounded-full bg-amber-500 align-middle" />
                      )}
                    </p>
                    <p className="text-xs text-stone-400">{msg.project}</p>
                  </div>
                  <p className="shrink-0 text-xs text-stone-400">
                    {formatRelative(msg.at)}
                  </p>
                </div>
                <p className="mt-1 truncate text-sm text-stone-600">
                  {msg.preview}
                </p>
              </div>
              <span className="sr-only">Message {i + 1}</span>
            </motion.button>
          ))
        )}
      </motion.div>
    </CustomerShell>
  );
}
