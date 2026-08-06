import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-stone-100 bg-stone-50/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-12 sm:flex-row sm:items-end sm:justify-between sm:px-8">
        <div>
          <p className="font-[family-name:var(--font-display)] text-2xl text-stone-900">
            Atelier
          </p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-stone-500">
            The RFQ platform for custom cabinetry — connecting homeowners,
            designers, and millwork shops with clarity.
          </p>
        </div>
        <div className="flex flex-wrap gap-5 text-sm text-stone-500">
          <Link href="/estimate" className="hover:text-stone-900">
            AI Estimator
          </Link>
          <Link href="/request-quote" className="hover:text-stone-900">
            Request Quote
          </Link>
          <Link href="/dashboard" className="hover:text-stone-900">
            Customer
          </Link>
          <Link href="/vendor" className="hover:text-stone-900">
            Vendor
          </Link>
          <Link href="/admin" className="hover:text-stone-900">
            Admin
          </Link>
        </div>
      </div>
      <div className="border-t border-stone-100">
        <p className="mx-auto max-w-6xl px-5 py-4 text-xs text-stone-400 sm:px-8">
          Prototype · Mock data only · © 2026 Atelier RFQ
        </p>
      </div>
    </footer>
  );
}
