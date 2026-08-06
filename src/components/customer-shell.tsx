"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CalendarDays,
  FileText,
  FolderKanban,
  GitCompareArrows,
  Menu,
  MessageSquare,
  Plus,
  Settings,
  Sparkles,
  X,
} from "lucide-react";
import { AvatarImage } from "@/components/avatar-image";
import { Button } from "@/components/ui/button";
import { getCustomerDashboard } from "@/lib/customer-data";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/dashboard", label: "Projects", icon: FolderKanban },
  { href: "/estimate", label: "AI Estimator", icon: Sparkles },
  { href: "/dashboard/compare", label: "Compare", icon: GitCompareArrows },
  { href: "/dashboard/quotes", label: "Quotes", icon: FileText },
  { href: "/dashboard/messages", label: "Messages", icon: MessageSquare },
  { href: "/dashboard/appointments", label: "Appointments", icon: CalendarDays },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

export function CustomerShell({
  title,
  subtitle,
  actions,
  children,
}: {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { customer, stats } = getCustomerDashboard();
  const unread = stats.messages;

  function isActive(href: string) {
    if (href === "/dashboard") {
      return (
        pathname === "/dashboard" || pathname.startsWith("/dashboard/projects")
      );
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="border-b border-stone-100 px-5 py-5">
        <Link href="/" className="font-[family-name:var(--font-display)] text-2xl text-stone-900">
          Atelier
        </Link>
        <p className="mt-1 text-xs uppercase tracking-[0.14em] text-stone-400">
          Customer
        </p>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-4">
        {nav.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={cn(
                "atelier-press flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-[color,background-color,transform,box-shadow] duration-200",
                active
                  ? "bg-stone-900 text-white shadow-sm"
                  : "text-stone-600 hover:bg-stone-100 hover:text-stone-900"
              )}
            >
              <Icon className="h-4 w-4" strokeWidth={1.75} />
              <span className="flex-1">{item.label}</span>
              {item.label === "Messages" && unread > 0 && (
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 text-[10px] font-semibold",
                    active ? "bg-white/20 text-white" : "bg-stone-900 text-white"
                  )}
                >
                  {unread}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-stone-100 p-4">
        <div className="flex items-center gap-3 rounded-2xl bg-stone-50 p-3">
          <AvatarImage
            src={customer.avatarUrl}
            alt={customer.name}
            fallback={customer.avatar}
            size={40}
          />
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-stone-900">
              {customer.name}
            </p>
            <p className="truncate text-xs text-stone-500">{customer.location}</p>
          </div>
        </div>
        <Button asChild className="mt-3 w-full rounded-full" size="sm">
          <Link href="/request-quote">
            <Plus className="mr-1 h-3.5 w-3.5" />
            New RFQ
          </Link>
        </Button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f7f6f4]">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-stone-200/80 bg-white lg:block">
        {sidebar}
      </aside>

      <AnimatePresence>
        {open && (
          <>
            <motion.button
              type="button"
              aria-label="Close menu"
              className="fixed inset-0 z-40 bg-stone-900/30 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 left-0 z-50 w-72 border-r border-stone-200 bg-white lg:hidden"
            >
              <button
                type="button"
                className="absolute right-3 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-stone-200"
                onClick={() => setOpen(false)}
                aria-label="Close sidebar"
              >
                <X className="h-4 w-4" />
              </button>
              {sidebar}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-stone-200/70 bg-[#f7f6f4]/90 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 bg-white lg:hidden"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-stone-400">
                {subtitle ?? "Customer dashboard"}
              </p>
              <h1 className="text-base font-semibold text-stone-900 sm:text-lg">
                {title}
              </h1>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {actions}
            <Link
              href="/"
              className="hidden text-sm text-stone-500 hover:text-stone-900 sm:inline"
            >
              Home
            </Link>
          </div>
        </header>

        <main className="px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
}
