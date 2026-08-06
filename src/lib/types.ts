export type RfqStatus =
  | "draft"
  | "submitted"
  | "quoting"
  | "quoted"
  | "awarded"
  | "in_production"
  | "completed"
  | "cancelled";

export type QuoteStatus =
  | "pending"
  | "submitted"
  | "accepted"
  | "declined"
  | "expired";

export type CabinetType =
  | "kitchen"
  | "bathroom"
  | "wardrobe"
  | "pantry"
  | "laundry"
  | "office"
  | "custom";

export type FinishType =
  | "matte_paint"
  | "satin_paint"
  | "wood_veneer"
  | "laminate"
  | "high_gloss"
  | "stained_wood";

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  location: string;
  zip?: string;
  city?: string;
  state?: string;
  avatar: string;
  avatarUrl: string;
  memberSince: string;
  projectsCount: number;
}

export interface Vendor {
  id: string;
  name: string;
  specialty: string[];
  rating: number;
  reviews: number;
  location: string;
  zip?: string;
  city?: string;
  state?: string;
  responseTime: string;
  capacity: "available" | "limited" | "full";
  avatar: string;
  avatarUrl: string;
  verified: boolean;
  completedJobs: number;
  avgLeadTime: string;
  yearsInBusiness: number;
  materials: string[];
  defaultWarranty: string;
  pendingApproval?: boolean;
}

export interface QuoteLineItem {
  description: string;
  quantity: number;
  unitPrice: number;
}

export interface Quote {
  id: string;
  rfqId: string;
  vendorId: string;
  status: QuoteStatus;
  amount: number;
  leadTimeWeeks: number;
  warranty: string;
  validUntil: string;
  submittedAt: string;
  notes: string;
  lineItems: QuoteLineItem[];
}

export interface RfqImage {
  id: string;
  name: string;
  url: string;
  tone: string;
}

export interface Rfq {
  id: string;
  title: string;
  customerId: string;
  status: RfqStatus;
  cabinetType: CabinetType;
  rooms: string[];
  finish: FinishType;
  material: string;
  style: string;
  budgetMin: number;
  budgetMax: number;
  timeline: string;
  description: string;
  dimensions: {
    width?: number;
    height?: number;
    depth?: number;
    unit?: string;
    linearFeet: number;
    wallHeight: number;
    island?: boolean;
  };
  createdAt: string;
  updatedAt: string;
  quotesReceived: number;
  awardedVendorId?: string;
  location: string;
  zip?: string;
  distanceKm?: number;
  images?: RfqImage[];
}

export interface ActivityItem {
  id: string;
  type:
    | "rfq_created"
    | "quote_received"
    | "quote_accepted"
    | "status_change"
    | "message"
    | "vendor_joined";
  title: string;
  description: string;
  timestamp: string;
  actor: string;
  rfqId?: string;
}

export interface PlatformStats {
  totalRfqs: number;
  activeQuotes: number;
  vendorsOnline: number;
  avgResponseHours: number;
  monthlyVolume: number;
  conversionRate: number;
  homeowners?: number;
  vendors?: number;
  quotes?: number;
}

export interface WizardOption {
  id: string;
  label: string;
  description: string;
  icon?: string;
}

export interface MessageItem {
  id: string;
  from: string;
  fromId?: string;
  avatar: string;
  avatarUrl?: string;
  preview: string;
  project: string;
  rfqId?: string;
  customerId?: string;
  at: string;
  unread: boolean;
}

export interface AppointmentItem {
  id: string;
  title: string;
  vendor: string;
  vendorId?: string;
  project?: string;
  rfqId?: string;
  customerId?: string;
  date: string;
  time: string;
  location: string;
  status: "confirmed" | "pending" | "cancelled";
}

export interface ComplaintItem {
  id: string;
  customer: string;
  customerId?: string;
  vendor: string;
  vendorId?: string;
  project: string;
  rfqId?: string;
  subject: string;
  severity: "low" | "medium" | "high";
  status: "open" | "investigating" | "resolved";
  at: string;
}
