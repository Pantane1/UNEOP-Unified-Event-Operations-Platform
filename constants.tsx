
import { Event, User, UserRole, EventStatus, EventType } from './types';

export const MOCK_USER_ORGANIZER: User = {
  id: 'u1',
  name: 'Alex Rivera',
  email: 'alex@uneop.com',
  role: UserRole.ORGANIZER,
  avatar: 'https://picsum.photos/seed/alex/200/200'
};

export const MOCK_USER_ADMIN: User = {
  id: 'u2',
  name: 'Sarah Chen',
  email: 'sarah.admin@uneop.com',
  role: UserRole.ADMIN,
  avatar: 'https://picsum.photos/seed/sarah/200/200'
};

export const MOCK_EVENTS: Event[] = [
  {
    id: 'e1',
    title: 'Global Tech Summit 2024',
    description: 'The premier conference for software innovators and tech visionaries. Join us for three days of deep dives into AI, cloud, and distributed systems.',
    date: '2024-11-15T09:00:00Z',
    location: 'Convention Center, San Francisco',
    organizerId: 'u1',
    status: EventStatus.PUBLISHED,
    type: EventType.HYBRID,
    banner: 'https://picsum.photos/seed/techsummit/1200/400',
    category: 'Technology',
    tags: ['AI', 'Networking', 'Developer'],
    tickets: [
      { id: 't1', name: 'Regular', price: 299, quantity: 1000, sold: 450, description: 'General admission' },
      { id: 't2', name: 'VIP', price: 899, quantity: 100, sold: 85, description: 'Lounge access + dinner' }
    ],
    sessions: [
      { id: 's1', title: 'The Future of LLMs', startTime: '2024-11-15T10:00:00Z', endTime: '2024-11-15T11:00:00Z', speaker: 'Dr. Jane Smith' },
      { id: 's2', title: 'Rust in Production', startTime: '2024-11-15T11:30:00Z', endTime: '2024-11-15T12:30:00Z', speaker: 'Bob Miller' }
    ],
    revenue: 211000,
    totalAttendees: 535
  },
  {
    id: 'e2',
    title: 'Marketing Vanguard 2024',
    description: 'Unlock the future of digital marketing and brand storytelling with industry leaders from top global agencies.',
    date: '2024-12-05T10:00:00Z',
    location: 'Metropolitan Hotel, NYC',
    organizerId: 'u1',
    status: EventStatus.PUBLISHED,
    type: EventType.PHYSICAL,
    banner: 'https://picsum.photos/seed/marketing/1200/400',
    category: 'Business',
    tags: ['Marketing', 'Branding'],
    tickets: [
      { id: 't3', name: 'Early Bird', price: 150, quantity: 200, sold: 200, description: 'Special pricing' },
      { id: 't4', name: 'Standard', price: 300, quantity: 300, sold: 120, description: 'Standard admission' }
    ],
    // Added sessions property to satisfy Event interface requirements
    sessions: [
      { id: 's3', title: 'The Power of Brand Stories', startTime: '2024-12-05T10:30:00Z', endTime: '2024-12-05T11:30:00Z', speaker: 'Marcus Aurelius' }
    ],
    revenue: 66000,
    totalAttendees: 320
  }
];
