export interface Edition {
  id: number;
  slug: string;
  name: string;
  year: number;
  theme: string;
  eventDate: string;
  location: string;
  description: string;
  isActive: boolean;
  isArchived: boolean;
  applicationsOpen: boolean;
  applicationsDeadline: string;
  votingOpen: boolean;
  votingDeadline: string;
  votePriceFcfa: number;
  publicVoteCounts: boolean;
  heroImageUrl: string;
  statsEditions: number;
  statsTalents: number;
  statsCategories: number;
  statsCountries: number;
  statsPartners: number;
}

export interface Category {
  id: number;
  editionId: number;
  slug: string;
  name: string;
  description: string;
  trophyName: string;
  imageUrl: string;
  displayOrder: number;
  applicationsOpen: boolean;
  isArchived: boolean;
}

export interface Nominee {
  id: number;
  editionId: number;
  categoryId: number;
  name: string;
  country: string;
  bio: string;
  photoUrl: string;
  instagramUrl: string;
  websiteUrl: string;
  isPublished: boolean;
  isWinner: boolean;
  distinctionTitle: string;
  voteCount: number;
}

export interface Conference {
  id: number;
  editionId: number;
  title: string;
  description: string;
  scheduleTime: string;
  locationRoom: string;
  speakers: string[];
  capacity: number;
  isPublished: boolean;
  displayOrder: number;
}

export interface TicketPass {
  id: number;
  editionId: number;
  name: string;
  priceFcfa: number;
  currencyLabel: string;
  description: string;
  benefits: string[];
  conditions: string;
  availableQuantity: number;
  soldOrReservedCount: number;
  isActive: boolean;
  displayOrder: number;
}

export interface GalleryItem {
  id: number;
  editionId: number;
  title: string;
  caption: string;
  categoryType: string;
  mediaType: 'image' | 'video';
  mediaUrl: string;
  thumbnailUrl: string;
  isArchived: boolean;
  displayOrder: number;
}

export interface Partner {
  id: number;
  editionId: number;
  name: string;
  partnerType: 'sponsor' | 'institutional' | 'media' | 'technical' | 'official' | string;
  description: string;
  logoUrl: string;
  websiteUrl: string;
  displayOrder: number;
}

export interface ProgramHighlight {
  code: string;
  title: string;
  subtitle: string;
}

export interface SiteSettings {
  brandName: string;
  agencyName: string;
  tagline: string;
  aboutHistory: string;
  aboutMission: string;
  aboutVision: string;
  aboutObjectives: string[];
  agencyDescription: string;
  agencyExpertise: string[];
  contactAddress: string;
  contactPhone: string;
  contactWhatsapp: string;
  contactEmail: string;
  socialInstagram: string;
  socialFacebook: string;
  socialTiktok: string;
  socialLinkedin: string;
  programHighlights: ProgramHighlight[];
  legalNotice: string;
  privacyPolicy: string;
  termsConditions: string;
}

export interface PublicBootstrapData {
  editions: Edition[];
  activeEdition: Edition | null;
  selectedEdition: Edition | null;
  categories: Category[];
  nominees: Nominee[];
  winners: Nominee[];
  previousEdition?: Edition | null;
  previousEditionWinners: Nominee[];
  conferences: Conference[];
  passes: TicketPass[];
  gallery: GalleryItem[];
  partners: Partner[];
  settings: SiteSettings;
}

export interface AuthUserProfile {
  id: number;
  uid: string;
  email: string;
  displayName: string;
  role: string;
}
