
export enum UserRole {
  ADMIN = 'ADMIN',
  ORGANIZER = 'ORGANIZER',
  STAFF = 'STAFF',
  ATTENDEE = 'ATTENDEE',
  SPONSOR = 'SPONSOR'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export enum EventStatus {
  DRAFT = 'DRAFT',
  PUBLISHED = 'PUBLISHED',
  ARCHIVED = 'ARCHIVED',
  CANCELLED = 'CANCELLED'
}

export enum EventType {
  PHYSICAL = 'PHYSICAL',
  VIRTUAL = 'VIRTUAL',
  HYBRID = 'HYBRID'
}

export interface TicketTier {
  id: string;
  name: string;
  price: number;
  quantity: number;
  sold: number;
  description: string;
}

export interface Session {
  id: string;
  title: string;
  startTime: string;
  endTime: string;
  speaker: string;
  location?: string;
  track?: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  organizerId: string;
  status: EventStatus;
  type: EventType;
  banner: string;
  category: string;
  tags: string[];
  tickets: TicketTier[];
  sessions: Session[];
  revenue: number;
  totalAttendees: number;
}

export interface TicketPurchase {
  id: string;
  eventId: string;
  userId: string;
  tierId: string;
  purchaseDate: string;
  qrCode: string;
  checkedIn: boolean;
  pricePaid: number;
}
