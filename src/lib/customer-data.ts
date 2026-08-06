import {
  CURRENT_CUSTOMER_ID,
  formatCurrency,
  getCurrentCustomer,
  getCustomerAppointments as getCustomerAppointmentsFromData,
  getCustomerMessages as getCustomerMessagesFromData,
  getCustomerRfqs,
  getQuotesForRfq,
  getVendor,
  statusColors,
  statusLabels,
} from "@/lib/data";
import type { Quote, Rfq, Vendor } from "@/lib/types";

export type CustomerProjectStatus =
  | "waiting"
  | "quoted"
  | "awarded"
  | "submitted"
  | "in_production"
  | "completed"
  | "draft"
  | "quoting"
  | "cancelled";

export type TimelineStep = {
  id: string;
  label: string;
  description: string;
  at: string | null;
  done: boolean;
  current?: boolean;
};

export type VendorQuoteCard = {
  id: string;
  vendorId: string;
  vendorName: string;
  logo: string;
  avatarUrl: string;
  rating: number;
  reviews: number;
  price: number;
  completionWeeks: number;
  warranty: string;
  location: string;
  verified: boolean;
  yearsInBusiness: number;
  materials: string[];
  notes: string;
};

export type CustomerProject = {
  id: string;
  title: string;
  type: string;
  status: CustomerProjectStatus;
  quotesReceived: number;
  location: string;
  budget: string;
  submittedAt: string;
  updatedAt: string;
  selectedVendorId: string | null;
  timeline: TimelineStep[];
  vendorQuotes: VendorQuoteCard[];
  rfq: Rfq;
};

function mapStatus(status: string): CustomerProjectStatus {
  if (status === "quoting") return "waiting";
  return status as CustomerProjectStatus;
}

function buildTimeline(rfq: Rfq, quotes: Quote[]): TimelineStep[] {
  const hasQuotes = quotes.length > 0;
  const awarded = !!rfq.awardedVendorId;
  const inProd = rfq.status === "in_production" || rfq.status === "completed";
  return [
    {
      id: "t1",
      label: "Submitted",
      description: "RFQ sent with dimensions and inspiration",
      at: rfq.createdAt,
      done: true,
    },
    {
      id: "t2",
      label: "Vendors notified",
      description: "Local shops matched to your project",
      at: rfq.createdAt,
      done: rfq.status !== "draft",
    },
    {
      id: "t3",
      label: "Quotes arriving",
      description: hasQuotes
        ? `${quotes.length} quotes received`
        : "Waiting for vendor responses",
      at: hasQuotes ? quotes[0]?.submittedAt ?? null : null,
      done: hasQuotes,
      current: hasQuotes && !awarded,
    },
    {
      id: "t4",
      label: "Vendor selected",
      description: awarded
        ? `Awarded to ${getVendor(rfq.awardedVendorId!)?.name ?? "vendor"}`
        : "Choose your preferred shop",
      at: awarded ? rfq.updatedAt : null,
      done: awarded,
      current: awarded && !inProd,
    },
    {
      id: "t5",
      label: "Production",
      description: "Fabrication and install scheduling",
      at: inProd ? rfq.updatedAt : null,
      done: inProd,
      current: rfq.status === "in_production",
    },
  ];
}

function toVendorCard(quote: Quote, vendor: Vendor): VendorQuoteCard {
  return {
    id: quote.id,
    vendorId: vendor.id,
    vendorName: vendor.name,
    logo: vendor.avatar,
    avatarUrl: vendor.avatarUrl,
    rating: vendor.rating,
    reviews: vendor.reviews,
    price: quote.amount,
    completionWeeks: quote.leadTimeWeeks,
    warranty: quote.warranty,
    location: vendor.location,
    verified: vendor.verified,
    yearsInBusiness: vendor.yearsInBusiness,
    materials: vendor.materials,
    notes: quote.notes,
  };
}

export function getCustomerProjects(
  customerId = CURRENT_CUSTOMER_ID
): CustomerProject[] {
  return getCustomerRfqs(customerId).map((rfq) => {
    const quotes = getQuotesForRfq(rfq.id);
    const vendorQuotes = quotes
      .map((q) => {
        const vendor = getVendor(q.vendorId);
        return vendor ? toVendorCard(q, vendor) : null;
      })
      .filter(Boolean) as VendorQuoteCard[];

    return {
      id: rfq.id,
      title: rfq.title,
      type: rfq.cabinetType,
      status: mapStatus(rfq.status),
      quotesReceived: quotes.length || rfq.quotesReceived,
      location: rfq.location,
      budget: `${formatCurrency(rfq.budgetMin)} – ${formatCurrency(rfq.budgetMax)}`,
      submittedAt: rfq.createdAt,
      updatedAt: rfq.updatedAt,
      selectedVendorId: rfq.awardedVendorId ?? null,
      timeline: buildTimeline(rfq, quotes),
      vendorQuotes,
      rfq,
    };
  });
}

export function getCustomerProject(id: string): CustomerProject | undefined {
  return getCustomerProjects().find((p) => p.id === id);
}

export function getCustomerDashboard(customerId = CURRENT_CUSTOMER_ID) {
  const customer = getCurrentCustomer();
  const projects = getCustomerProjects(customerId);
  const messages = getCustomerMessagesFromData(customerId);
  const pendingQuotes = projects.reduce(
    (n, p) => n + p.vendorQuotes.length,
    0
  );
  const selected =
    projects.find((p) => p.selectedVendorId)?.selectedVendorId ??
    projects.flatMap((p) => p.vendorQuotes)[0]?.vendorId;
  const selectedVendor = selected ? getVendor(selected) : undefined;

  return {
    customer,
    stats: {
      projects: projects.length,
      pendingQuotes,
      selectedVendor: selectedVendor?.name ?? "None yet",
      messages: messages.filter((m) => m.unread).length || messages.length,
    },
    projects,
    messages,
    appointments: getCustomerAppointmentsFromData(customerId),
  };
}

export function getComparisonVendors(rfqId?: string) {
  const projects = getCustomerProjects();
  const project =
    (rfqId ? projects.find((p) => p.id === rfqId) : null) ??
    projects.find((p) => p.vendorQuotes.length >= 3) ??
    projects[0];

  if (!project) return [];

  return project.vendorQuotes.slice(0, 6).map((q, i) => ({
    id: q.id,
    vendorId: q.vendorId,
    name: q.vendorName,
    logo: q.logo,
    avatarUrl: q.avatarUrl,
    location: q.location,
    verified: q.verified,
    price: q.price,
    timeline: `${q.completionWeeks} weeks`,
    timelineWeeks: q.completionWeeks,
    warranty: q.warranty,
    rating: q.rating,
    reviews: q.reviews,
    yearsInBusiness: q.yearsInBusiness,
    materials: q.materials,
    highlight:
      i === 0
        ? "Best value"
        : q.completionWeeks <= 5
          ? "Fastest"
          : q.rating >= 4.95
            ? "Top rated"
            : null,
    summary: q.notes,
  }));
}

export const projectStatusLabels = statusLabels;
export const projectStatusColors = statusColors;

export function getCustomerMessages(customerId = CURRENT_CUSTOMER_ID) {
  return getCustomerMessagesFromData(customerId);
}

export function getCustomerAppointments(customerId = CURRENT_CUSTOMER_ID) {
  return getCustomerAppointmentsFromData(customerId);
}
