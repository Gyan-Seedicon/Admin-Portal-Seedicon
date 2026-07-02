
export enum UserRole {
  Investor = 'Investor',
  Entrepreneur = 'Entrepreneur',
  NotSelected = 'Not Selected',
  Mentor = 'Mentor',
}

export enum UserStatus {
  Pending = 'Pending',
  Approved = 'Approved',
  Rejected = 'Rejected',
}

export interface User {
  id: number;
  name: string;
  initials: string;
  role: UserRole[];
  contact: boolean;
  email: string;
  regDate: string;
  location: string;
  profileCompletion: number;
  status: UserStatus;
  credits: number;
  activity: number;
  salesPerson: string;
}

// Removed 'role' from sortable keys as it's handled by a dedicated filter and default sort
export type SortableUserKeys = keyof Omit<User, 'id' | 'initials' | 'role' | 'contact' | 'email' | 'activity' | 'salesPerson'>;

// --- DeckWale Types ---

export enum AccountStatus {
    Paid = 'Paid',
    Free = 'Free',
}

export interface DeckWaleUser {
  id: number;
  fullName: string;
  initials: string;
  email: string;
  registrationDateTime: string;
  totalProjects: number;
  decksGenerated: number;
  creditsUsed: number;
  accountStatus: AccountStatus;
  sessionDuration: string;
  sharingLinkCreated: boolean;
}

export type SortableDeckWaleUserKeys = keyof Omit<DeckWaleUser, 'id' | 'initials' | 'email' | 'sessionDuration' | 'sharingLinkCreated'>;

export interface SupportDocument {
    type: string;
    fileName: string;
}

export interface ProjectVisuals {
    logoUrl: string;
    primaryColor: string;
    secondaryColor: string;
    slideCount: number;
    theme: 'Light' | 'Dark';
    productImageUrls: string[];
}

export interface Project {
    id: number;
    name: string;
    industry: string;
    companyStage: 'Pre-Seed' | 'Seed' | 'Series A';
    presentationType: 'Fundraising Deck' | 'Sales Deck' | 'Internal Presentation';
    existingDeckFileName: string;
    supportDocuments: SupportDocument[];
    visuals: ProjectVisuals;
    companyWebsite: string;
    generatedDeckUrl: string;
    creditsUsed: number;
    generatedDeckSlides?: string[];
}

export interface UserFeedback {
    userId: number;
    userName: string;
    userInitials: string;
    feeling: 'Good' | 'Bad' | 'Neutral';
    reason: string;
    accomplishedGoal: 'Yes' | 'No' | 'Partially';
    improvementSuggestion: string;
}

// --- Event Types ---

export interface EventUser {
    id: number;
    name: string;
    avatar: string;
    email: string;
    phone: string;
    linkedin: string;
    joinedOn: string; // ISO date string
    eventsHosted: number;
    eventsAttended: number;
    revenue: number;
}

export interface UserHostedEvent {
    id: string;
    name: string;
    eventType: 'Online' | 'Offline';
    dateTime: string;
    location: string;
    price: string;
    totalAttendees: number;
    totalRevenue: number;
    seediconEarnings: number;
    createdOn: string;
}

export interface UserRegisteredEvent {
    id: string;
    name: string;
    eventType: 'Online' | 'Offline';
    dateTime: string;
    location: string;
    noOfTickets: number;
    totalAmount: number;
    bookedOn: string;
}

export type SortableEventKeys = keyof Pick<EventUser, 'name' | 'email' | 'phone' | 'linkedin' | 'joinedOn' | 'eventsHosted' | 'eventsAttended' | 'revenue'>;

// --- User Profile Types ---

export interface LiveDeal {
  id: number;
  companyName: string;
  companyLogo: string;
  accessedOn: string; // ISO date string
  about: string;
  location: string;
  foundedYear: number;
  industry: string;
  stage: 'Pre-Seed' | 'Seed' | 'Series A';
  fundingAsk: string;
  ndaUrl: string;
  pitchDeckUrl: string;
}

export enum ConnectionType {
    Investor = 'Investor',
    Founder = 'Founder',
    Mentor = 'Mentor',
}

export interface Connection {
    id: number;
    name: string;
    initials: string;
    connectedOn: string; // ISO date string
    type: ConnectionType;
    location: string;
    // Investor specific
    interestedStage?: ('Pre-Seed' | 'Seed' | 'Series A')[];
    interestedIndustries?: string[];
    // Founder specific
    stage?: 'Idea' | 'MVP' | 'Growth';
    // Founder/Mentor specific
    industries?: string[];
    // Mentor specific
    experience?: number; // years
}

// --- Articles Types ---
export enum ArticleStatus {
    Pending = 'Pending',
    Published = 'Published',
}

export interface Article {
    id: number;
    title: string;
    authorName: string;
    authorAvatarUrl: string;
    imageUrl: string;
    excerpt: string;
    date: string; // ISO date string
    status: ArticleStatus;
}

// --- Partnership Types ---

export enum PartnershipStatus {
    Approved = 'Approved',
    Pending = 'Pending',
    Suspended = 'Suspended',
}

export enum PartnershipRequestStatus {
    Pending = 'Pending',
    Accepted = 'Accepted',
    Rejected = 'Rejected',
    Potential = 'Potential',
}

export interface Partner {
    id: number;
    company: string;
    logoUrl: string;
    status: PartnershipStatus;
    pendingEvents: number;
    partnershipDuration: string;
}

export interface PartnershipRequest {
    id: number;
    requesterName: string;
    companyName: string;
    website: string;
    benefits: string[];
    phone: string;
    email: string;
    status: PartnershipRequestStatus;
    submittedOn: string; // ISO date
    gitexLocation: string;
}
