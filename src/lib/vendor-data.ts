import {
  CURRENT_VENDOR_ID,
  formatCurrency,
  getCurrentVendor,
  getCustomer,
  getRfq,
  getVendorOpportunities,
  getVendorQuotes,
  statusColors,
  statusLabels,
} from "@/lib/data";
import type { Rfq } from "@/lib/types";

export type VendorLeadStatus = "new" | "viewed" | "quoted" | "expired";

export type VendorLead = {
  id: string;
  title: string;
  customer: string;
  customerAvatar: string;
  customerAvatarUrl?: string;
  distanceKm: number;
  budget: string;
  budgetMin: number;
  budgetMax: number;
  timeline: string;
  status: VendorLeadStatus;
  city: string;
  zip: string;
  postedAt: string;
  requirements: {
    summary: string;
    dimensions: {
      width: number;
      height: number;
      depth: number;
      unit: string;
    };
    material: string;
    finish: string;
    style: string;
    rooms: string[];
    notes: string;
  };
  images: { id: string; name: string; tone: string; url?: string }[];
  rfq: Rfq;
};

export type VendorSubmittedQuote = {
  id: string;
  leadId: string;
  title: string;
  customer: string;
  amount: number;
  timeline: string;
  warranty: string;
  status: "submitted" | "accepted" | "declined" | "pending" | "expired";
  submittedAt: string;
};

function rfqToLead(rfq: Rfq, index: number): VendorLead {
  const customer = getCustomer(rfq.customerId);
  return {
    id: rfq.id,
    title: rfq.title,
    customer: customer?.name ?? "Customer",
    customerAvatar: customer?.avatar ?? "C",
    customerAvatarUrl: customer?.avatarUrl,
    distanceKm: rfq.distanceKm ?? 8 + (index % 40),
    budget:
      rfq.budgetMin === rfq.budgetMax
        ? formatCurrency(rfq.budgetMin)
        : `${formatCurrency(rfq.budgetMin)} – ${formatCurrency(rfq.budgetMax)}`,
    budgetMin: rfq.budgetMin,
    budgetMax: rfq.budgetMax,
    timeline: rfq.timeline,
    status: index < 3 ? "new" : index % 5 === 0 ? "viewed" : "new",
    city: rfq.location,
    zip: rfq.zip ?? "94110",
    postedAt: rfq.createdAt,
    requirements: {
      summary: rfq.description,
      dimensions: {
        width: rfq.dimensions.width ?? rfq.dimensions.linearFeet * 12,
        height: rfq.dimensions.height ?? rfq.dimensions.wallHeight,
        depth: rfq.dimensions.depth ?? 24,
        unit: rfq.dimensions.unit ?? "in",
      },
      material: rfq.material,
      finish: rfq.finish.replaceAll("_", " "),
      style: rfq.style,
      rooms: rfq.rooms,
      notes: rfq.description,
    },
    images: (rfq.images ?? []).map((img) => ({
      id: img.id,
      name: img.name,
      tone: img.tone,
      url: img.url,
    })),
    rfq,
  };
}

export function getVendorLeads(vendorId = CURRENT_VENDOR_ID): VendorLead[] {
  return getVendorOpportunities(vendorId).map((rfq, i) => rfqToLead(rfq, i));
}

export function getVendorLead(
  id: string,
  vendorId = CURRENT_VENDOR_ID
): VendorLead | undefined {
  const fromOpps = getVendorLeads(vendorId).find((l) => l.id === id);
  if (fromOpps) return fromOpps;
  const rfq = getRfq(id);
  if (!rfq) return undefined;
  return rfqToLead(rfq, 0);
}

export function getVendorSubmittedQuotes(
  vendorId = CURRENT_VENDOR_ID
): VendorSubmittedQuote[] {
  return getVendorQuotes(vendorId).map((q) => {
    const rfq = getRfq(q.rfqId);
    const customer = rfq ? getCustomer(rfq.customerId) : undefined;
    return {
      id: q.id,
      leadId: q.rfqId,
      title: rfq?.title ?? "Project",
      customer: customer?.name ?? "Customer",
      amount: q.amount,
      timeline: `${q.leadTimeWeeks} weeks`,
      warranty: q.warranty,
      status: q.status,
      submittedAt: q.submittedAt,
    };
  });
}

export function getVendorDashboard(vendorId = CURRENT_VENDOR_ID) {
  const vendor = getCurrentVendor();
  const leads = getVendorLeads(vendorId);
  const myQuotes = getVendorSubmittedQuotes(vendorId);
  const accepted = myQuotes.filter((q) => q.status === "accepted");
  const submitted = myQuotes.filter(
    (q) => q.status === "submitted" || q.status === "pending"
  );
  const revenue = accepted.reduce((n, q) => n + q.amount, 0);

  return {
    vendor,
    stats: {
      newLeads: leads.length,
      submittedQuotes: submitted.length,
      acceptedJobs: accepted.length,
      revenue,
    },
    leads,
    submittedQuotes: myQuotes,
  };
}

export const leadStatusLabels = statusLabels;
export const leadStatusColors = statusColors;
