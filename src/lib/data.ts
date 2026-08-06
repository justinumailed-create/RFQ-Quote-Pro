import customers from "@/data/customers.json";
import vendors from "@/data/vendors.json";
import rfqs from "@/data/rfqs.json";
import quotes from "@/data/quotes.json";
import activity from "@/data/activity.json";
import messages from "@/data/messages.json";
import appointments from "@/data/appointments.json";
import complaints from "@/data/complaints.json";
import catalog from "@/data/catalog.json";
import meta from "@/data/meta.json";
import type {
  ActivityItem,
  AppointmentItem,
  ComplaintItem,
  Customer,
  MessageItem,
  Quote,
  Rfq,
  Vendor,
} from "@/lib/types";

export const CURRENT_CUSTOMER_ID = meta.currentCustomerId as string;
export const CURRENT_VENDOR_ID = meta.currentVendorId as string;

export function getCustomers(): Customer[] {
  return customers as Customer[];
}

export function getCustomer(id: string): Customer | undefined {
  return getCustomers().find((c) => c.id === id);
}

export function getCurrentCustomer(): Customer {
  return getCustomer(CURRENT_CUSTOMER_ID)!;
}

export function getVendors(): Vendor[] {
  return vendors as Vendor[];
}

export function getVendor(id: string): Vendor | undefined {
  return getVendors().find((v) => v.id === id);
}

export function getCurrentVendor(): Vendor {
  return getVendor(CURRENT_VENDOR_ID)!;
}

export function getRfqs(): Rfq[] {
  return rfqs as Rfq[];
}

export function getRfq(id: string): Rfq | undefined {
  return getRfqs().find((r) => r.id === id);
}

export function getCustomerRfqs(customerId = CURRENT_CUSTOMER_ID): Rfq[] {
  return getRfqs()
    .filter((r) => r.customerId === customerId)
    .sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt));
}

export function getQuotes(): Quote[] {
  return quotes as Quote[];
}

export function getQuotesForRfq(rfqId: string): Quote[] {
  return getQuotes()
    .filter((q) => q.rfqId === rfqId)
    .sort((a, b) => a.amount - b.amount);
}

export function getVendorQuotes(vendorId = CURRENT_VENDOR_ID): Quote[] {
  return getQuotes()
    .filter((q) => q.vendorId === vendorId)
    .sort((a, b) => Date.parse(b.submittedAt) - Date.parse(a.submittedAt));
}

export function getVendorOpportunities(vendorId = CURRENT_VENDOR_ID): Rfq[] {
  const vendor = getVendor(vendorId);
  if (!vendor) return [];
  const quotedIds = new Set(
    getVendorQuotes(vendorId).map((q) => q.rfqId)
  );
  return getRfqs()
    .filter(
      (r) =>
        ["submitted", "quoting"].includes(r.status) &&
        vendor.specialty.includes(r.cabinetType) &&
        !quotedIds.has(r.id)
    )
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
}

export function getActivity(): ActivityItem[] {
  return activity as ActivityItem[];
}

export function getMessages(): MessageItem[] {
  return messages as MessageItem[];
}

export function getCustomerMessages(
  customerId = CURRENT_CUSTOMER_ID
): MessageItem[] {
  return getMessages()
    .filter((m) => m.customerId === customerId)
    .sort((a, b) => Date.parse(b.at) - Date.parse(a.at));
}

export function getAppointments(): AppointmentItem[] {
  return appointments as AppointmentItem[];
}

export function getCustomerAppointments(
  customerId = CURRENT_CUSTOMER_ID
): AppointmentItem[] {
  return getAppointments().filter((a) => a.customerId === customerId);
}

export function getComplaints(): ComplaintItem[] {
  return complaints as ComplaintItem[];
}

export function getCatalog() {
  return catalog;
}

export function getMeta() {
  return meta;
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(iso));
}

export function formatRelative(iso: string): string {
  const date = new Date(iso);
  const now = new Date("2026-08-06T12:00:00Z");
  const diffMs = now.getTime() - date.getTime();
  const hours = Math.floor(diffMs / (1000 * 60 * 60));
  if (hours < 1) return "Just now";
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return formatDate(iso);
}

export const statusLabels: Record<string, string> = {
  draft: "Draft",
  submitted: "Submitted",
  quoting: "Quoting",
  quoted: "Quoted",
  awarded: "Awarded",
  in_production: "In production",
  completed: "Completed",
  cancelled: "Cancelled",
  pending: "Pending",
  accepted: "Accepted",
  declined: "Declined",
  expired: "Expired",
  available: "Available",
  limited: "Limited",
  full: "At capacity",
  waiting: "Waiting",
  confirmed: "Confirmed",
  open: "Open",
  investigating: "Investigating",
  resolved: "Resolved",
};

export const statusColors: Record<string, string> = {
  draft: "bg-zinc-100 text-zinc-600",
  submitted: "bg-sky-50 text-sky-700",
  quoting: "bg-amber-50 text-amber-700",
  quoted: "bg-violet-50 text-violet-700",
  awarded: "bg-emerald-50 text-emerald-700",
  in_production: "bg-blue-50 text-blue-700",
  completed: "bg-stone-100 text-stone-600",
  cancelled: "bg-rose-50 text-rose-700",
  pending: "bg-zinc-100 text-zinc-600",
  accepted: "bg-emerald-50 text-emerald-700",
  declined: "bg-rose-50 text-rose-700",
  expired: "bg-stone-100 text-stone-500",
  available: "bg-emerald-50 text-emerald-700",
  limited: "bg-amber-50 text-amber-700",
  full: "bg-rose-50 text-rose-700",
  waiting: "bg-amber-50 text-amber-700",
  confirmed: "bg-emerald-50 text-emerald-700",
  open: "bg-rose-50 text-rose-700",
  investigating: "bg-amber-50 text-amber-700",
  resolved: "bg-emerald-50 text-emerald-700",
};
