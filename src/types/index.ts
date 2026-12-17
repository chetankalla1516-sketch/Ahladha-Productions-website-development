/**
 * Domain types for Ahladha Productions.
 * These mirror the Supabase/PostgreSQL schema defined in the database
 * migrations. Keep them in sync with the schema.
 */

export type DbTimestamp = string;

export type Visibility = 'draft' | 'published' | 'archived';
export type PricingType = 'fixed' | 'starting_from' | 'packages' | 'custom_quotation';
export type EnquiryStatus = 'new' | 'contacted' | 'quoted' | 'confirmed' | 'completed' | 'closed';
export type Role = 'super_admin' | 'admin' | 'staff';

/* ------------------------------------------------------------------ */
/*  Core entities                                                     */
/* ------------------------------------------------------------------ */

export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  role: Role;
  created_at: DbTimestamp;
  updated_at: DbTimestamp;
}

export interface AdminUser {
  id: string;
  email: string;
  full_name: string | null;
  role: Role;
  is_active: boolean;
  last_sign_in_at: DbTimestamp | null;
  created_at: DbTimestamp;
  updated_at: DbTimestamp;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  cover_image_id: string | null;
  sort_order: number;
  is_active: boolean;
  created_at: DbTimestamp;
  updated_at: DbTimestamp;
}

export interface Service {
  id: string;
  name: string;
  slug: string;
  description: string;
  short_description: string | null;
  cover_image_id: string | null;
  category_id: string | null;
  starting_price: number | null; // INR paise-free number (₹)
  pricing_type: PricingType;
  is_active: boolean;
  is_featured: boolean;
  sort_order: number;
  created_at: DbTimestamp;
  updated_at: DbTimestamp;
}

export interface ServiceWithRelations extends Service {
  category?: Category | null;
  cover_image?: MediaAsset | null;
  pricing_packages?: PricingPackage[];
}

export interface PortfolioProject {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  category_id: string | null;
  cover_image_id: string | null;
  location: string | null;
  shoot_date: string | null;
  is_featured: boolean;
  visibility: Visibility;
  view_count: number;
  created_at: DbTimestamp;
  updated_at: DbTimestamp;
}

export interface PortfolioProjectWithMedia extends PortfolioProject {
  category?: Category | null;
  cover_image?: MediaAsset | null;
  media_assets?: MediaAsset[];
  related_projects?: PortfolioProject[];
}

export interface MediaAsset {
  id: string;
  name: string;
  filename: string;
  file_path: string; // Storage bucket path
  file_url: string; // Public URL
  thumbnail_url: string | null;
  mime_type: string;
  size_bytes: number;
  width: number | null;
  height: number | null;
  duration_seconds: number | null;
  kind: 'image' | 'video';
  alt_text: string | null;
  caption: string | null;
  sort_order: number;
  project_id: string | null;
  is_cover: boolean;
  created_at: DbTimestamp;
  updated_at: DbTimestamp;
}

export interface PricingPackage {
  id: string;
  service_id: string;
  name: string;
  slug: string;
  description: string | null;
  price: number | null; // ₹, null = custom quotation
  pricing_type: PricingType;
  is_visible: boolean;
  is_popular: boolean;
  sort_order: number;
  created_at: DbTimestamp;
  updated_at: DbTimestamp;
}

export interface PackageFeature {
  id: string;
  package_id: string;
  label: string;
  included: boolean;
  sort_order: number;
}

export interface PricingPackageWithFeatures extends PricingPackage {
  features?: PackageFeature[];
}

export interface ServiceWithPackages extends Service {
  pricing_packages?: PricingPackageWithFeatures[];
}

export interface Enquiry {
  id: string;
  full_name: string;
  phone: string;
  email: string | null;
  shoot_type: string | null;
  preferred_date: string | null;
  event_location: string | null;
  selected_package: string | null;
  approximate_budget: number | null;
  message: string | null;
  privacy_consent: boolean;
  status: EnquiryStatus;
  admin_notes: string | null;
  updated_by: string | null;
  created_at: DbTimestamp;
  updated_at: DbTimestamp;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string | null;
  content: string;
  image_id: string | null;
  rating: number | null;
  is_approved: boolean;
  sort_order: number;
  created_at: DbTimestamp;
  updated_at: DbTimestamp;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string | null;
  sort_order: number;
  is_published: boolean;
  created_at: DbTimestamp;
  updated_at: DbTimestamp;
}

export interface SiteSetting {
  id: string;
  key: string;
  value: string;
  value_type: 'text' | 'rich_text' | 'number' | 'boolean' | 'image' | 'url';
  group: string | null;
  updated_at: DbTimestamp;
}

export interface AuditLog {
  id: string;
  actor_id: string | null;
  action: string;
  entity_type: string;
  entity_id: string | null;
  metadata: string | null; // JSON string
  ip_address: string | null;
  created_at: DbTimestamp;
}

/* ------------------------------------------------------------------ */
/*  UI / form types                                                   */
/* ------------------------------------------------------------------ */

export interface EnquiryFormValues {
  full_name: string;
  phone: string;
  email: string;
  shoot_type: string;
  preferred_date: string;
  event_location: string;
  selected_package: string;
  approximate_budget: string;
  message: string;
  privacy_consent: boolean;
}

export interface PricingCardProps {
  packageItem: PricingPackageWithFeatures;
  serviceName: string;
  onSelect: (pkg: PricingPackageWithFeatures, service: string) => void;
}
