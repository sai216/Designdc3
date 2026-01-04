
export enum TrackType {
  Commerce = 'commerce',
  Learning = 'learning'
}

export enum Discipline {
  Web3Dev = 'web3_developer',
  FullstackDev = 'fullstack_developer',
  UiUx = 'ui_ux_designer',
  Architect = 'credentialed_architect'
}

// RBAC & Session Context (OpenAPI v1.1)
export type Role = 'user' | 'admin' | 'ops' | 'finance';

export enum AuthStage {
  Anonymous = 0,
  Verified = 1,
  Qualified = 2,
  QuoteAccepted = 3
}

export interface UserProfile {
  userId: string;
  email: string;
  businessDomain: string;
  srt: number;
  nodes: number;
  tier: 'CORE' | 'ELITE' | 'VENTURE';
  authStage: AuthStage;
  roles: Role[];
  authTimestamp: number;
  avatarUrl?: string;
  authProvider: 'privy';
}

// Project State Machine (OpenAPI v1.1)
export type ProjectStatus = 'initiated' | 'assessment_complete' | 'quote_generated' | 'closed';
export type ProjectType = 'design' | 'brand' | 'content' | 'development' | 'consulting';
export type Urgency = 'standard' | 'expedited' | 'critical';

export interface Project {
  id: string;
  userId: string;
  projectType: ProjectType;
  scope: Record<string, any>;
  urgency: Urgency;
  status: ProjectStatus;
  complexityScore?: number;
  createdAt: string;
}

// BDR/SDR Autonomous Revenue System (n8n + Gemini 3)
export type TechSophistication = 'low' | 'medium' | 'high' | 'critical';
export type RecommendedTrack = 'Technical SDR' | 'Creative SDR' | 'Not Qualified';

export interface BdrLead {
  id: string;
  companyName: string;
  companyDomain: string;
  contactRole: string;
  contactEmail: string;
  targetingScore: number; // 0.00 - 1.00
  techSophistication: TechSophistication;
  recommendedTrack: RecommendedTrack;
  buyingSignals: string[];
  outreachAttempted: boolean;
  outreachChannel: 'email' | 'linkedin' | 'x' | 'farcaster' | null;
  handoffTriggered: boolean;
  handoffReason?: string;
  lastReplyAt?: string;
}

// Quoting (Revenue Lock)
export type QuoteStatus = 'pending' | 'sent' | 'accepted' | 'expired';

export interface Quote {
  id: string;
  projectId: string;
  totalPrice: number;
  timelineWeeks: number;
  notToExceed: true;
  status: QuoteStatus;
  createdAt: string;
}

// Audit Logging (SOC-2)
export interface AuditLog {
  id: string;
  actorRole: string;
  action: string;
  entityType: string;
  entityId?: string;
  ipAddress: string;
  userAgent: string;
  createdAt: string;
}

// Outreach (n8n Communication Governance)
export type OutreachType = 'opt_in' | 'cold_outreach';
export type ConsentSource = 'explicit_form' | 'referral' | 'purchased_list';

export interface OutreachEvent {
  type: OutreachType;
  consentSource: ConsentSource;
  campaign: string;
}

export interface L2LProvider {
  id: string;
  name: string;
  discipline: Discipline;
  age: number;
  phase: number;
  yearsInternship: number;
  yearsNonInternship: number;
  commerceCompletions: number;
  learningCompletions: number;
  image: string;
  srt: number;
}

export interface L2LTeam {
  id: string;
  name: string;
  developers: L2LProvider[];
  projectManager: L2LProvider;
  usesFullStack: boolean;
}

export interface L2LOffering {
  id: string;
  name: string;
  type: TrackType;
  icon: string;
  team?: L2LTeam;
  instructor?: L2LProvider;
  durationWeeks: number;
  tier: string;
  price: number;
  description: string;
  studentCensus?: number;
  avgRating?: number;
}

export interface CartItem { id: string; name: string; price: number; category: string; icon?: string; }
export type ChatMessage = { role: 'user' | 'model'; text: string; timestamp: number; };
export interface AiSolution { id: string; title: string; headline: string; subHeadline: string; problem: string[]; solution: string; tags: string[]; iconName: 'MessageSquare' | 'Phone' | 'Brain' | 'Globe' | 'Zap'; }
export interface SeoMetadata { title: string; description: string; }

export interface SRTLog {
  id: string;
  jobName: string;
  change: number;
  reason: string;
  date: string;
  formula: string;
}

export interface Agreement {
  id: string;
  type: 'MANAGED_SERVICE_120D' | 'PREPAID_COLLATERAL' | 'BILLING_SUBSCRIPTION' | 'ANNUAL_PREPAID' | 'SMART_COLLATERAL_443';
  status: 'ACTIVE' | 'PENDING' | 'RENEWING';
  nextTriggerDate: string;
  value: string;
  rail: 'STRIPE' | 'USDC';
}

export enum BillingType {
  OneTime = 'one-time',
  Recurring = 'recurring'
}

export enum PricingTier {
  AMVP = 'aMVP',
  Performance = 'Performance Platform',
  Scale = 'Scale',
  Velocity = 'Velocity',
  Mastery = 'Mastery'
}

export interface BundlePrice {
  id: string;
  currency: string;
  amount: number;
  billingType: BillingType;
  interval?: string;
  formatted: string;
}

export interface BundleTeamMember {
  role: string;
  count: number;
  seniority: string;
  location: string;
}

export interface Bundle {
  id: string;
  slug: string;
  name: string;
  shortSummary: string;
  description: string;
  category: string;
  tags: string[];
  heroImage: string;
  deliverables: string[];
  timeline: string;
  jobDuration: string;
  sla: string;
  team: BundleTeamMember[];
  licensing: string;
  paymentTerms: string;
  usageRights: string;
  renewalPolicy: string;
  stack: string[];
  prerequisites: string[];
  prices: BundlePrice[];
  priceHistory: any[];
  tier: PricingTier;
  rating: number;
  reviewCount: number;
}

export enum JobStatus {
  Bidding = 'bidding',
  Active = 'active',
  Completed = 'completed'
}

export interface ServiceJob {
  id: string;
  title: string;
  description?: string;
  budget: number;
  days: number;
  complexity: number;
  image: string;
  location: string;
  nodeTier: string;
  requiredStack: string[];
  owner: string;
  manager: string;
  status: JobStatus;
}
