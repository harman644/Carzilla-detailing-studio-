export const BOOKING_SERVICES = [
  'Car Wash',
  'Interior Detailing',
  'Exterior Detailing',
  'Ceramic Coating',
  'PPF',
  'Complete Car Detailing',
  'Other',
] as const;

export type BookingService = (typeof BOOKING_SERVICES)[number];

export const BOOKING_STATUSES = [
  'pending',
  'confirmed',
  'in_progress',
  'completed',
  'cancelled',
] as const;

export type BookingStatus = (typeof BOOKING_STATUSES)[number];

export interface BookingRecord {
  id: string;
  customerName: string;
  mobileNumber: string;
  vehicleModel: string;
  serviceType: BookingService;
  preferredDate: string;
  message: string;
  status: BookingStatus;
  userId: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export const ENQUIRY_STATUSES = ['new', 'replied', 'archived'] as const;
export type EnquiryStatus = (typeof ENQUIRY_STATUSES)[number];

export interface EnquiryRecord {
  id: string;
  name: string;
  contact: string;
  subject: string;
  message: string;
  status: EnquiryStatus;
  createdAt?: unknown;
}

export const GALLERY_CATEGORIES = [
  'Car Wash',
  'Interior Detailing',
  'Exterior Detailing',
  'Ceramic Coating',
  'PPF Installation',
  'Paint Correction',
  'Polishing',
  'Engine Detailing',
] as const;

export type GalleryCategory = (typeof GALLERY_CATEGORIES)[number];

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  imageUrl: string;
  vehicle: string;
  caption: string;
  sortOrder: number;
  isDefault?: boolean;
}

export interface InstagramPost {
  id: string;
  caption: string;
  imageUrl: string;
  postUrl: string;
  serviceTag: string;
  sortOrder: number;
  isDefault?: boolean;
}

export interface StudioSettings {
  googleMapsUrl: string;
  latitude: number;
  longitude: number;
  logoUrl: string;
}
