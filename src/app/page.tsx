"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Check,
  GitCompareArrows,
  Handshake,
  MapPin,
  Ruler,
  Star,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Button } from "@/components/ui/button";
import { fadeUp, stagger } from "@/lib/motion";
import { cn } from "@/lib/utils";

const steps = [
  {
    n: "01",
    title: "Submit dimensions",
    body: "Share rooms, measurements, materials, and finish preferences in a guided brief.",
    icon: Ruler,
  },
  {
    n: "02",
    title: "Local vendors receive request",
    body: "Verified cabinet shops near you get a private RFQ matched to their specialty.",
    icon: MapPin,
  },
  {
    n: "03",
    title: "Compare quotes",
    body: "Review pricing, lead times, and scope side by side — no sales pressure.",
    icon: GitCompareArrows,
  },
  {
    n: "04",
    title: "Choose your preferred vendor",
    body: "Award the shop that fits your budget, timeline, and craftsmanship standards.",
    icon: Handshake,
  },
];

const testimonials = [
  {
    quote:
      "I submitted once and had three solid kitchen quotes by the weekend. Comparing lead times made the decision obvious.",
    name: "Elena Vasquez",
    role: "Homeowner · San Francisco",
    avatar: "EV",
  },
  {
    quote:
      "As a designer, Atelier saves me days of vendor chasing. Private quotes, clear scopes, no endless email threads.",
    name: "Sofia Alvarez",
    role: "Interior designer · Palo Alto",
    avatar: "SA",
  },
  {
    quote:
      "We joined as a millwork shop and now quote only projects that match our capacity. The RFQs are actually buildable.",
    name: "Northwood Millworks",
    role: "Verified vendor · Petaluma",
    avatar: "NM",
  },
];

const stats = [
  {
    value: "12k+",
    label: "Thousands of homeowners",
    hint: "who found trusted cabinet quotes",
  },
  {
    value: "500+",
    label: "Verified vendors",
    hint: "local shops ready to quote",
  },
  {
    value: "48h",
    label: "Typical first quote",
    hint: "from nearby professionals",
  },
  {
    value: "4.9★",
    label: "Average vendor rating",
    hint: "across completed projects",
  },
];

function AnimatedStepCard({
  step,
  index,
}: {
  step: (typeof steps)[number];
  index: number;
}) {
  const reduce = useReducedMotion();
  const Icon = step.icon;

  return (
    <motion.div
      variants={fadeUp}
      whileHover={
        reduce
          ? undefined
          : { y: -8, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } }
      }
      className="group relative overflow-hidden rounded-[1.75rem] border border-stone-100 bg-white p-7 atelier-shadow"
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-stone-50"
        animate={
          reduce
            ? undefined
            : {
                scale: [1, 1.08, 1],
                opacity: [0.7, 1, 0.7],
              }
        }
        transition={{
          duration: 4.5,
          repeat: Infinity,
          delay: index * 0.4,
          ease: "easeInOut",
        }}
      />
      <div className="relative">
        <div className="flex items-center justify-between">
          <span className="font-[family-name:var(--font-display)] text-3xl text-stone-300">
            {step.n}
          </span>
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-stone-900 text-white transition-transform duration-500 group-hover:scale-105">
            <Icon className="h-5 w-5" strokeWidth={1.5} />
          </div>
        </div>
        <h3 className="mt-6 text-lg font-semibold tracking-tight text-stone-900">
          {step.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-stone-500">{step.body}</p>
      </div>
    </motion.div>
  );
}

export default function LandingPage() {
  const reduce = useReducedMotion();

  return (
    <div className="min-h-screen bg-white">
      <SiteHeader transparent />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 atelier-grain" />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[48%] lg:block"
        >
          <div className="atelier-wood absolute inset-0" />
          <div
            className="absolute inset-0 opacity-35 mix-blend-overlay"
            style={{
              backgroundImage:
                "repeating-linear-gradient(90deg, transparent, transparent 3px, rgba(0,0,0,0.07) 3px, rgba(0,0,0,0.07) 4px)",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
        </div>

        <div className="relative mx-auto max-w-6xl px-5 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24 lg:min-h-[calc(100vh-4rem)] lg:pb-32">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="max-w-2xl"
          >
            <motion.p
              variants={fadeUp}
              className="font-[family-name:var(--font-display)] text-4xl tracking-tight text-stone-900 sm:text-5xl"
            >
              Atelier
            </motion.p>

            <motion.h1
              variants={fadeUp}
              className="mt-6 text-4xl font-semibold leading-[1.08] tracking-tight text-stone-900 sm:text-5xl lg:text-[3.25rem]"
            >
              Get Multiple Cabinet Quotes From Trusted Local Vendors
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-5 max-w-xl text-lg leading-relaxed text-stone-500"
            >
              Submit your project once. Receive private quotes from verified
              cabinet professionals near you.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-9 flex flex-wrap gap-3">
              <Button asChild size="lg" className="rounded-full px-7">
                <Link href="/request-quote">
                  Request Free Quote
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="rounded-full border-stone-200 bg-white/90 px-7"
              >
                <Link href="/estimate">AI Quote Estimator</Link>
              </Button>
            </motion.div>

            <motion.ul
              variants={fadeUp}
              className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-stone-500"
            >
              {["Free for homeowners", "Private quotes", "Local verified shops"].map(
                (item) => (
                  <li key={item} className="inline-flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-stone-900" strokeWidth={2.5} />
                    {item}
                  </li>
                )
              )}
            </motion.ul>
          </motion.div>

          {/* Mobile / tablet visual plane */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative mt-14 overflow-hidden rounded-[2rem] shadow-[0_24px_60px_rgba(60,40,20,0.22)] lg:hidden"
          >
            <div className="atelier-wood aspect-[16/10]" />
            <div
              className="absolute inset-0 opacity-30 mix-blend-overlay"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(90deg, transparent, transparent 3px, rgba(0,0,0,0.08) 3px, rgba(0,0,0,0.08) 4px)",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-white/70">
                Local millwork
              </p>
              <p className="mt-1 font-[family-name:var(--font-display)] text-2xl text-white">
                Quotes from shops near you
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How it Works */}
      <section className="border-t border-stone-100 bg-[#fafaf9]">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
          >
            <motion.p
              variants={fadeUp}
              className="text-xs font-medium uppercase tracking-[0.18em] text-stone-400"
            >
              How it works
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="mt-3 max-w-xl font-[family-name:var(--font-display)] text-4xl tracking-tight text-stone-900 sm:text-5xl"
            >
              Four steps from brief to preferred vendor.
            </motion.h2>

            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step, index) => (
                <AnimatedStepCard key={step.n} step={step} index={index} />
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Statistics */}
      <section className="border-y border-stone-100 bg-white">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-5 py-16 sm:px-8 lg:grid-cols-4 lg:py-20"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={fadeUp}
              className="text-center lg:text-left"
            >
              <p className="font-[family-name:var(--font-display)] text-4xl tracking-tight text-stone-900 sm:text-5xl">
                {stat.value}
              </p>
              <p className="mt-3 text-sm font-medium text-stone-900">{stat.label}</p>
              <p className="mt-1 text-sm text-stone-500">{stat.hint}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={stagger}
        >
          <motion.p
            variants={fadeUp}
            className="text-xs font-medium uppercase tracking-[0.18em] text-stone-400"
          >
            Testimonials
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="mt-3 max-w-lg font-[family-name:var(--font-display)] text-4xl tracking-tight text-stone-900 sm:text-5xl"
          >
            Trusted by homeowners, designers, and shops.
          </motion.h2>

          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <motion.blockquote
                key={t.name}
                variants={fadeUp}
                whileHover={
                  reduce
                    ? undefined
                    : {
                        y: -6,
                        transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
                      }
                }
                className={cn(
                  "flex flex-col justify-between rounded-[1.75rem] border border-stone-100 bg-white p-7 atelier-shadow",
                  i === 1 && "lg:translate-y-4"
                )}
              >
                <div>
                  <div className="flex gap-0.5 text-amber-500">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-3.5 w-3.5 fill-current"
                        strokeWidth={0}
                      />
                    ))}
                  </div>
                  <p className="mt-5 text-[15px] leading-relaxed text-stone-600">
                    “{t.quote}”
                  </p>
                </div>
                <footer className="mt-8 flex items-center gap-3 border-t border-stone-100 pt-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-stone-100 text-xs font-semibold text-stone-700">
                    {t.avatar}
                  </div>
                  <div>
                    <cite className="not-italic text-sm font-medium text-stone-900">
                      {t.name}
                    </cite>
                    <p className="text-xs text-stone-500">{t.role}</p>
                  </div>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Closing CTA */}
      <section className="px-5 pb-20 sm:px-8 sm:pb-28">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-stone-900 px-8 py-16 text-center text-white sm:px-16 sm:py-20"
        >
          <motion.div
            aria-hidden
            className="pointer-events-none absolute -left-20 top-0 h-64 w-64 rounded-full bg-white/5 blur-2xl"
            animate={
              reduce
                ? undefined
                : { x: [0, 40, 0], y: [0, 20, 0] }
            }
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />
          <p className="relative font-[family-name:var(--font-display)] text-4xl tracking-tight sm:text-5xl">
            Ready for private cabinet quotes?
          </p>
          <p className="relative mx-auto mt-4 max-w-md text-stone-400">
            Submit your project once and hear from verified local vendors — free
            for homeowners.
          </p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-3">
            <Button
              asChild
              size="lg"
              className="rounded-full bg-white px-8 text-stone-900 hover:bg-stone-100"
            >
              <Link href="/request-quote">
                Request Free Quote
                <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full border-white/20 bg-transparent px-8 text-white hover:bg-white/10 hover:text-white"
            >
              <Link href="/vendor">Become a Vendor</Link>
            </Button>
          </div>
        </motion.div>
      </section>

      <SiteFooter />
    </div>
  );
}
