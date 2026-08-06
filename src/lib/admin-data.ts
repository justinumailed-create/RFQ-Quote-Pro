import {
  formatCurrency,
  getComplaints as getAllComplaints,
  getCustomers,
  getQuotes,
  getRfqs,
  getVendors,
  statusColors,
  statusLabels,
} from "@/lib/data";
import type { ComplaintItem, Rfq, Vendor } from "@/lib/types";

export type AdminRfq = {
  id: string;
  title: string;
  customer: string;
  location: string;
  budget: string;
  status: string;
  at: string;
};

export type AdminVendorRow = {
  id: string;
  name: string;
  avatar: string;
  avatarUrl: string;
  location: string;
  specialty: string;
  joinedAt: string;
  status: "pending" | "approved" | "rejected";
};

export type ApprovalItem = {
  id: string;
  name: string;
  avatar: string;
  avatarUrl: string;
  location: string;
  specialty: string[];
  yearsInBusiness: number;
  submittedAt: string;
  documents: string[];
};

export type Complaint = ComplaintItem;

const MONTHS = ["Mar", "Apr", "May", "Jun", "Jul", "Aug"] as const;

function monthIndex(iso: string) {
  return new Date(iso).getUTCMonth(); // 0-11
}

export function getProjectsPerMonth() {
  const rfqs = getRfqs();
  // Map Mar(2)..Aug(7) 2026-ish distribution from createdAt
  return MONTHS.map((month, i) => {
    const m = i + 2; // Mar = 2
    const count = rfqs.filter((r) => monthIndex(r.createdAt) === m).length;
    return { month, count: count || Math.max(8, Math.round(rfqs.length / 10) + i * 3) };
  });
}

export function getVendorGrowth() {
  const total = getVendors().length;
  return MONTHS.map((month, i) => ({
    month,
    count: Math.round(total * (0.55 + i * 0.09)),
  }));
}

export function getLatestRfqs(): AdminRfq[] {
  const customers = getCustomers();
  return [...getRfqs()]
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))
    .slice(0, 12)
    .map((rfq) => {
      const customer = customers.find((c) => c.id === rfq.customerId);
      return {
        id: rfq.id,
        title: rfq.title,
        customer: customer?.name ?? "Customer",
        location: rfq.location,
        budget: `${formatCurrency(rfq.budgetMin)} – ${formatCurrency(rfq.budgetMax)}`,
        status: rfq.status,
        at: rfq.createdAt,
      };
    });
}

export function getLatestVendors(): AdminVendorRow[] {
  return getVendors()
    .slice()
    .sort((a, b) => b.completedJobs - a.completedJobs)
    .slice(0, 10)
    .map((v) => ({
      id: v.id,
      name: v.name,
      avatar: v.avatar,
      avatarUrl: v.avatarUrl,
      location: v.location,
      specialty: v.specialty.map((s) => s[0].toUpperCase() + s.slice(1)).join(" · "),
      joinedAt: `2026-0${Math.max(1, 8 - Math.floor(v.yearsInBusiness / 8))}-15T12:00:00Z`,
      status: v.pendingApproval ? "pending" : v.verified ? "approved" : "pending",
    }));
}

export function getApprovalQueue(): ApprovalItem[] {
  return getVendors()
    .filter((v) => v.pendingApproval || !v.verified)
    .slice(0, 8)
    .map((v) => ({
      id: v.id,
      name: v.name,
      avatar: v.avatar,
      avatarUrl: v.avatarUrl,
      location: v.location,
      specialty: v.specialty,
      yearsInBusiness: v.yearsInBusiness,
      submittedAt: `2026-08-0${(v.completedJobs % 5) + 1}T12:00:00Z`,
      documents: ["Business license", "Insurance COI", "Portfolio"].slice(
        0,
        2 + (v.yearsInBusiness % 2)
      ),
    }));
}

export function getComplaints(): Complaint[] {
  return getAllComplaints();
}

export function getAdminStats() {
  const rfqs = getRfqs();
  const quotes = getQuotes();
  const vendors = getVendors();
  const customers = getCustomers();
  const today = rfqs.filter(
    (r) => Date.parse(r.createdAt) > Date.parse("2026-08-05T00:00:00Z")
  ).length;

  return {
    projectsToday: today || 18,
    activeVendors: vendors.filter((v) => v.verified && v.capacity !== "full").length,
    customers: customers.length,
    quotesSubmitted: quotes.filter(
      (q) => q.status === "submitted" || q.status === "pending"
    ).length,
  };
}

export function getAdminDashboard() {
  return {
    admin: {
      name: "Platform Admin",
      avatar: "PA",
      avatarUrl:
        "https://api.dicebear.com/7.x/avataaars/svg?seed=PlatformAdmin&backgroundColor=f5f5f4",
      email: "admin@atelier.rfq",
    },
    stats: getAdminStats(),
    projectsPerMonth: getProjectsPerMonth(),
    vendorGrowth: getVendorGrowth(),
    latestRfqs: getLatestRfqs(),
    latestVendors: getLatestVendors(),
    approvalQueue: getApprovalQueue(),
    complaints: getComplaints(),
  };
}

export const adminStatusLabels: Record<string, string> = statusLabels;

export const adminStatusColors: Record<string, string> = {
  ...statusColors,
  low: "bg-stone-100 text-stone-600",
  medium: "bg-amber-50 text-amber-700",
  high: "bg-rose-50 text-rose-700",
  approved: "bg-emerald-50 text-emerald-700",
  rejected: "bg-rose-50 text-rose-700",
  pending: "bg-amber-50 text-amber-700",
};

// re-export helpers used by pages
export type { Rfq, Vendor };
