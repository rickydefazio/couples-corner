import { UUID } from 'crypto';

export interface MomentType {
  id: UUID;
  slug: string;
  title: string;
  budget: 'Free' | 'Low' | 'Medium' | 'High';
  duration: '1-2 Hours' | '2-3 Hours' | '3-4 Hours' | 'Half Day' | 'Full Day';
  location: 'Indoor' | 'Outdoor';
  timeOfDay: 'Daytime' | 'Nighttime' | 'Any Time';
  type: string;
  description: string;
  tags: {
    iconName: string;
    label: string;
  }[];
  image: string;
  instructions: string[];
  discussionPrompts: string[];
  intimacyOption?: {
    description: string;
    additions: string[];
    note: string;
  };
  isFeatured: boolean;
}

export interface Testimonial {
  quote: string;
  author: string;
  isPremiumMember: boolean;
  rating: number; // Out of 5
  yearsTogether: number;
}
