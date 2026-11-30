export type FunctionTheme = "emerald" | "gold" | "maroon" | "ivory" | "royal";

export interface CoupleConfig {
  groom: string;
  bride: string;
  groomFullName: string;
  brideFullName: string;
  hashtag?: string;
  description: string;
  monogram?: string;
}

export interface FamiliesConfig {
  groomParents: string;
  brideParents: string;
  groomGrandparents?: string;
  brideGrandparents?: string;
  invitationText: string;
  auspiciousInvocation?: string;
}

export interface WeddingDateTimeConfig {
  /** ISO date string YYYY-MM-DD */
  date: string;
  displayDate?: string;
  day?: string;
  startTime: string;
  endTime?: string;
  timezone: string;
}

export interface VenueConfig {
  name: string;
  address: string;
  city?: string;
  landmark?: string;
  description?: string;
  image?: string;
  googleMapsUrl: string;
  latitude?: number;
  longitude?: number;
}

export interface WeddingFunction {
  id: string;
  name: string;
  subtitle?: string;
  date: string;
  time: string;
  endTime?: string;
  venue: string;
  address: string;
  mapsUrl: string;
  description: string;
  dressCode?: string;
  image?: string;
  theme?: FunctionTheme;
}

export interface StoryChapter {
  id: string;
  title: string;
  dateLabel?: string;
  subtitle?: string;
  description: string;
  image?: string;
}

export interface MediaConfig {
  heroImage?: string;
  gallery?: string[];
  backgroundMusic?: string;
  backgroundVideo?: string;
}

export interface RsvpConfig {
  enabled: boolean;
  whatsappNumber: string;
  deadline?: string;
  maxGuests?: number;
  /** Optional API endpoint to POST RSVP payloads when a backend is connected */
  apiEndpoint?: string;
}

export interface DesignConfig {
  theme: string;
  primaryColor: string;
  secondaryColor: string;
  backgroundColor: string;
  textColor: string;
  accentColor: string;
  fontHeading: string;
  fontBody: string;
  openingAnimation: boolean;
  musicEnabled: boolean;
}

export interface SeoConfig {
  slug?: string;
  siteUrl?: string;
  ogImage?: string;
}

export interface WeddingConfig {
  couple: CoupleConfig;
  families: FamiliesConfig;
  wedding: WeddingDateTimeConfig;
  venue: VenueConfig;
  functions: WeddingFunction[];
  story?: StoryChapter[];
  media: MediaConfig;
  rsvp: RsvpConfig;
  design: DesignConfig;
  seo?: SeoConfig;
}
