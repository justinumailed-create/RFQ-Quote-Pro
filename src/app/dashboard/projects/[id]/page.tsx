"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  BadgeCheck,
  Check,
  MessageSquare,
  Shield,
  Star,
} from "lucide-react";
import { AvatarImage } from "@/components/avatar-image";
import { CustomerShell } from "@/components/customer-shell";
import { Button } from "@/components/ui/button";
import {
  getCustomerProject,
  projectStatusColors,
  projectStatusLabels,
} from "@/lib/customer-data";
import { formatCurrency, formatDate } from "@/lib/data";
import { fadeUp, stagger } from "@/lib/motion";
import { cn } from "@/lib/utils";

export default function CustomerProjectDetailPage() {
  const params = useParams<{ id: string }>();
  const project = getCustomerProject(params.id);

  if (!project) {
    return (
      <CustomerShell title="Project not found">
        <div className="rounded-2xl border border-stone-100 bg-white p-10 text-center atelier-shadow">
          <p className="text-stone-500">This project doesn’t exist in the mock data.</p>
          <Button asChild className="mt-6 rounded-full">
            <Link href="/dashboard">Back to projects</Link>
          </Button>
        </div>
      </CustomerShell>
    );
  }

  const quotes = project.vendorQuotes;
  const timeline =
    project.timeline.length > 0
      ? project.timeline
      : [
          {
            id: "fallback",
            label: "Submitted",
            description: "Project brief shared with local vendors",
            at: project.submittedAt,
            done: true,
            current: true,
          },
        ];

  return (
    <CustomerShell
      title={project.title}
      subtitle="Project detail"
      actions={
        <Button asChild size="sm" variant="outline" className="rounded-full">
          <Link href="/dashboard">
            <ArrowLeft className="mr-1 h-3.5 w-3.5" />
            Projects
          </Link>
        </Button>
      }
    >
      <motion.div
        initial="hidden"
        animate="visible"
        variants={stagger}
        className="space-y-8"
      >
        <motion.div
          variants={fadeUp}
          className="flex flex-wrap items-center gap-3 rounded-2xl border border-stone-100 bg-white px-5 py-4 atelier-shadow"
        >
          <span
            className={cn(
              "inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium",
              projectStatusColors[project.status]
            )}
          >
            {projectStatusLabels[project.status]}
          </span>
          <span className="text-sm text-stone-500">
            {project.quotesReceived} quotes received
          </span>
          <span className="text-stone-300">·</span>
          <span className="text-sm text-stone-500">{project.budget}</span>
          <span className="text-stone-300">·</span>
          <span className="text-sm text-stone-500">{project.location}</span>
        </motion.div>

        {/* Timeline */}
        <motion.section
          variants={fadeUp}
          className="rounded-2xl border border-stone-100 bg-white p-6 atelier-shadow sm:p-8"
        >
          <h2 className="text-lg font-semibold text-stone-900">Timeline</h2>
          <ol className="mt-8 space-y-0">
            {timeline.map((step, index) => {
              const isLast = index === timeline.length - 1;
              return (
                <li key={step.id} className="relative flex gap-4 pb-8 last:pb-0">
                  {!isLast && (
                    <span
                      className={cn(
                        "absolute left-[15px] top-8 h-[calc(100%-16px)] w-px",
                        step.done ? "bg-stone-900" : "bg-stone-200"
                      )}
                    />
                  )}
                  <div
                    className={cn(
                      "relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2",
                      step.done
                        ? "border-stone-900 bg-stone-900 text-white"
                        : "border-stone-200 bg-white text-stone-300",
                      step.current && "ring-4 ring-stone-900/10"
                    )}
                  >
                    {step.done ? (
                      <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                    ) : (
                      <span className="h-2 w-2 rounded-full bg-stone-300" />
                    )}
                  </div>
                  <div className="min-w-0 pt-0.5">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <p
                        className={cn(
                          "font-medium",
                          step.done || step.current
                            ? "text-stone-900"
                            : "text-stone-400"
                        )}
                      >
                        {step.label}
                      </p>
                      {step.current && (
                        <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-700">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm text-stone-500">{step.description}</p>
                    {step.at && (
                      <p className="mt-1 text-xs text-stone-400">
                        {formatDate(step.at)}
                      </p>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </motion.section>

        {/* Vendor cards */}
        <section>
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-stone-900">Vendor quotes</h2>
              <p className="mt-1 text-sm text-stone-500">
                Compare price, lead time, and warranty — then accept or message.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <p className="text-sm text-stone-400">{quotes.length} vendors</p>
              {quotes.length > 0 && (
                <Button asChild size="sm" variant="outline" className="rounded-full">
                  <Link href="/dashboard/compare">Compare all</Link>
                </Button>
              )}
            </div>
          </div>

          {quotes.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-stone-200 bg-white px-6 py-14 text-center text-sm text-stone-500">
              Quotes will appear here once vendors respond.
            </div>
          ) : (
            <div className="grid gap-4 lg:grid-cols-2">
              {quotes.map((quote, i) => (
                <motion.article
                  key={quote.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -4, transition: { duration: 0.25 } }}
                  className="rounded-2xl border border-stone-100 bg-white p-5 atelier-shadow sm:p-6"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <AvatarImage
                        src={quote.avatarUrl}
                        alt={quote.vendorName}
                        fallback={quote.logo}
                        size={48}
                        className="rounded-2xl"
                      />
                      <div>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <h3 className="font-semibold text-stone-900">
                            {quote.vendorName}
                          </h3>
                          {quote.verified && (
                            <BadgeCheck className="h-4 w-4 text-emerald-600" />
                          )}
                        </div>
                        <p className="text-xs text-stone-500">{quote.location}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-semibold tracking-tight text-stone-900">
                        {formatCurrency(quote.price)}
                      </p>
                      <p className="text-xs text-stone-400">all-in estimate</p>
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-3 gap-2">
                    <div className="rounded-xl bg-stone-50 px-3 py-2.5">
                      <div className="flex items-center gap-1 text-amber-500">
                        <Star className="h-3 w-3 fill-current" strokeWidth={0} />
                        <span className="text-sm font-semibold text-stone-900">
                          {quote.rating}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[10px] uppercase tracking-wide text-stone-400">
                        Rating
                      </p>
                    </div>
                    <div className="rounded-xl bg-stone-50 px-3 py-2.5">
                      <p className="text-sm font-semibold text-stone-900">
                        {quote.completionWeeks} wks
                      </p>
                      <p className="mt-0.5 text-[10px] uppercase tracking-wide text-stone-400">
                        Completion
                      </p>
                    </div>
                    <div className="rounded-xl bg-stone-50 px-3 py-2.5">
                      <div className="flex items-center gap-1">
                        <Shield className="h-3 w-3 text-stone-500" />
                        <p className="truncate text-xs font-semibold text-stone-900">
                          {quote.warranty.split(" ")[0]}
                        </p>
                      </div>
                      <p className="mt-0.5 truncate text-[10px] uppercase tracking-wide text-stone-400">
                        Warranty
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-stone-500">
                    {quote.notes}
                  </p>
                  <p className="mt-1 text-xs text-stone-400">{quote.warranty}</p>

                  <div className="mt-5 flex flex-wrap gap-2 border-t border-stone-100 pt-4">
                    <Button size="sm" variant="outline" className="rounded-full">
                      View Quote
                    </Button>
                    <Button size="sm" className="rounded-full">
                      Accept Vendor
                    </Button>
                    <Button size="sm" variant="ghost" className="rounded-full">
                      <MessageSquare className="mr-1 h-3.5 w-3.5" />
                      Message Vendor
                    </Button>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </section>
      </motion.div>
    </CustomerShell>
  );
}
