import { getSupabaseClientSafe } from '@/lib/supabase';
import type {
  ServiceWithRelations,
  Category,
  PortfolioProjectWithMedia,
  MediaAsset,
  PricingPackageWithFeatures,
  Enquiry,
  EnquiryStatus,
  FAQ,
  Testimonial,
} from '@/types';

type Tables =
  | 'categories'
  | 'services'
  | 'portfolio_projects'
  | 'media_assets'
  | 'pricing_packages'
  | 'package_features'
  | 'enquiries'
  | 'testimonials'
  | 'faqs'
  | 'site_settings'
  | 'admin_users'
  | 'audit_logs';

/* ------------------------------------------------------------------ */
/*  Helpers                                                           */
/* ------------------------------------------------------------------ */

const supabase = getSupabaseClientSafe();
const configured = !!supabase;

/* ------------------------------------------------------------------ */
/*  Categories                                                        */
/* ------------------------------------------------------------------ */

export async function getCategories(): Promise<Category[]> {
  if (!configured) return [];
  const { data, error } = await supabase!
    .from('categories')
    .select('*')
    .eq('is_active', true)
    .order('sort_order', { ascending: true });
  if (error) throw error;
  return (data ?? []) as Category[];
}

/* ------------------------------------------------------------------ */
/*  Services                                                          */
/* ------------------------------------------------------------------ */

export async function getServices(): Promise<ServiceWithRelations[]> {
  if (!configured) return [];
  const { data, error } = await supabase!
    .from('services')
    .select(`
      *,
      category:categories(*),
      cover_image:media_assets(*),
      pricing_packages:pricing_packages(*, package_features(*))
    `)
    .eq('is_active', true)
    .order('sort_order', { ascending: true });
  if (error) throw error;
  return (data ?? []) as ServiceWithRelations[];
}

export async function getServiceBySlug(slug: string): Promise<ServiceWithRelations | null> {
  if (!configured) return null;
  const { data, error } = await supabase!
    .from('services')
    .select(`
      *,
      category:categories(*),
      cover_image:media_assets(*),
      pricing_packages:pricing_packages(*, package_features(*))
    `)
    .eq('slug', slug)
    .eq('is_active', true)
    .single();
  if (error) return null;
  return data as ServiceWithRelations;
}

/* ------------------------------------------------------------------ */
/*  Portfolio                                                         */
/* ------------------------------------------------------------------ */

export async function getPublishedProjects(): Promise<PortfolioProjectWithMedia[]> {
  if (!configured) return [];
  const { data, error } = await supabase!
    .from('portfolio_projects')
    .select(`
      *,
      category:categories(*),
      cover_image:media_assets(*),
      media_assets:media_assets(*)
    `)
    .eq('visibility', 'published')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return (data ?? []) as PortfolioProjectWithMedia[];
}

export async function getProjectBySlug(slug: string): Promise<PortfolioProjectWithMedia | null> {
  if (!configured) return null;
  const { data, error } = await supabase!
    .from('portfolio_projects')
    .select(`
      *,
      category:categories(*),
      cover_image:media_assets(*),
      media_assets:media_assets(*)
    `)
    .eq('slug', slug)
    .eq('visibility', 'published')
    .single();
  if (error) return null;
  return data as PortfolioProjectWithMedia;
}

export async function incrementViewCount(id: string): Promise<void> {
  if (!configured) return;
  // Non-critical: best-effort view increment, never throws.
  try {
    const { data } = await supabase!
      .from('portfolio_projects')
      .select('view_count')
      .eq('id', id)
      .maybeSingle();
    if (data) {
      await supabase!
        .from('portfolio_projects')
        .update({ view_count: ((data.view_count as number | null) ?? 0) + 1 })
        .eq('id', id);
    }
  } catch {
    // ignore
  }
}

/* ------------------------------------------------------------------ */
/*  Pricing                                                           */
/* ------------------------------------------------------------------ */

export async function getPricingPackages(): Promise<PricingPackageWithFeatures[]> {
  if (!configured) return [];
  const { data, error } = await supabase!
    .from('pricing_packages')
    .select(`
      *,
      services(name),
      package_features(*)
    `)
    .eq('is_visible', true)
    .order('sort_order', { ascending: true });
  if (error) throw error;
  return (data ?? []) as PricingPackageWithFeatures[];
}

export async function getPricingPackagesByService(
  serviceId: string,
): Promise<PricingPackageWithFeatures[]> {
  if (!configured) return [];
  const { data, error } = await supabase!
    .from('pricing_packages')
    .select(`
      *,
      package_features(*)
    `)
    .eq('service_id', serviceId)
    .eq('is_visible', true)
    .order('sort_order', { ascending: true });
  if (error) throw error;
  return (data ?? []) as PricingPackageWithFeatures[];
}

/* ------------------------------------------------------------------ */
/*  FAQ                                                               */
/* ------------------------------------------------------------------ */

export async function getFAQs(): Promise<FAQ[]> {
  if (!configured) return [];
  const { data, error } = await supabase!
    .from('faqs')
    .select('*')
    .eq('is_published', true)
    .order('sort_order', { ascending: true });
  if (error) throw error;
  return (data ?? []) as FAQ[];
}

/* ------------------------------------------------------------------ */
/*  Testimonials                                                      */
/* ------------------------------------------------------------------ */

export async function getTestimonials(): Promise<Testimonial[]> {
  if (!configured) return [];
  const { data, error } = await supabase!
    .from('testimonials')
    .select('*, image:media_assets(*)')
    .eq('is_approved', true)
    .order('sort_order', { ascending: true });
  if (error) throw error;
  return (data ?? []) as Testimonial[];
}

/* ------------------------------------------------------------------ */
/*  Site settings                                                     */
/* ------------------------------------------------------------------ */

export async function getSiteSettings(): Promise<Record<string, string>> {
  if (!configured) return {};
  const { data, error } = await supabase!.from('site_settings').select('key, value');
  if (error) return {};
  const result: Record<string, string> = {};
  for (const row of data ?? []) {
    result[row.key] = row.value ?? '';
  }
  return result;
}

/* ------------------------------------------------------------------ */
/*  Enquiries                                                         */
/* ------------------------------------------------------------------ */

export interface CreateEnquiryInput {
  full_name: string;
  phone: string;
  email?: string | null;
  shoot_type?: string | null;
  preferred_date?: string | null;
  event_location?: string | null;
  selected_package?: string | null;
  approximate_budget?: number | null;
  message?: string | null;
  privacy_consent: boolean;
}

export async function createEnquiry(input: CreateEnquiryInput): Promise<Enquiry> {
  if (!configured) {
    // Development fallback: return a placeholder enquiry without throwing.
    return {
      id: 'dev-placeholder',
      ...input,
      email: input.email ?? null,
      shoot_type: input.shoot_type ?? null,
      preferred_date: input.preferred_date ?? null,
      event_location: input.event_location ?? null,
      selected_package: input.selected_package ?? null,
      approximate_budget: input.approximate_budget ?? null,
      message: input.message ?? null,
      status: 'new' as EnquiryStatus,
      admin_notes: null,
      updated_by: null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    } as Enquiry;
  }

  const { data, error } = await supabase!
    .from('enquiries')
    .insert(input)
    .select()
    .single();
  if (error) throw error;
  return data as Enquiry;
}

export async function updateEnquiryStatus(
  id: string,
  status: EnquiryStatus,
  actorId: string,
): Promise<Enquiry> {
  if (!configured) throw new Error('Supabase not configured');
  const { data, error } = await supabase!
    .from('enquiries')
    .update({ status, updated_by: actorId, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return data as Enquiry;
}

export async function getEnquiries(): Promise<Enquiry[]> {
  if (!configured) return [];
  const { data, error } = await supabase!
    .from('enquiries')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return (data ?? []) as Enquiry[];
}

/* ------------------------------------------------------------------ */
/*  Media                                                             */
/* ------------------------------------------------------------------ */

export async function getMediaAssets(): Promise<MediaAsset[]> {
  if (!configured) return [];
  const { data, error } = await supabase!
    .from('media_assets')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return (data ?? []) as MediaAsset[];
}

export type { Tables };

/* ------------------------------------------------------------------ */
/*  Admin CRUD — projects                                             */
/* ------------------------------------------------------------------ */

export interface ProjectInput {
  title: string;
  slug: string;
  description?: string | null;
  category_id?: string | null;
  location?: string | null;
  shoot_date?: string | null;
  is_featured?: boolean;
  visibility?: 'draft' | 'published' | 'archived';
}

export async function getAllProjects(): Promise<PortfolioProjectWithMedia[]> {
  if (!configured) return [];
  const { data, error } = await supabase!
    .from('portfolio_projects')
    .select(`
      *,
      category:categories(*),
      cover_image:media_assets(*),
      media_assets:media_assets(*)
    `)
    .order('created_at', { ascending: false });
  if (error) throw error;
  return (data ?? []) as PortfolioProjectWithMedia[];
}

export async function createProject(input: ProjectInput): Promise<PortfolioProjectWithMedia> {
  if (!configured) throw new Error('Supabase not configured');
  const { data, error } = await supabase!
    .from('portfolio_projects')
    .insert(input)
    .select(`
      *,
      category:categories(*),
      cover_image:media_assets(*),
      media_assets:media_assets(*)
    `)
    .single();
  if (error) throw error;
  return data as PortfolioProjectWithMedia;
}

export async function updateProject(
  id: string,
  input: ProjectInput,
): Promise<PortfolioProjectWithMedia> {
  if (!configured) throw new Error('Supabase not configured');
  const { data, error } = await supabase!
    .from('portfolio_projects')
    .update(input)
    .eq('id', id)
    .select(`
      *,
      category:categories(*),
      cover_image:media_assets(*),
      media_assets:media_assets(*)
    `)
    .single();
  if (error) throw error;
  return data as PortfolioProjectWithMedia;
}

export async function deleteProject(id: string): Promise<void> {
  if (!configured) throw new Error('Supabase not configured');
  const { error } = await supabase!.from('portfolio_projects').delete().eq('id', id);
  if (error) throw error;
}

/* ------------------------------------------------------------------ */
/*  Admin CRUD — services                                             */
/* ------------------------------------------------------------------ */

export interface ServiceInput {
  name: string;
  slug: string;
  description: string;
  short_description?: string | null;
  category_id?: string | null;
  starting_price?: number | null;
  pricing_type?: 'fixed' | 'starting_from' | 'packages' | 'custom_quotation';
  is_active?: boolean;
  is_featured?: boolean;
  sort_order?: number;
}

export async function getAllServices(): Promise<ServiceWithRelations[]> {
  if (!configured) return [];
  const { data, error } = await supabase!
    .from('services')
    .select(`
      *,
      category:categories(*),
      cover_image:media_assets(*),
      pricing_packages:pricing_packages(*, package_features(*))
    `)
    .order('sort_order', { ascending: true });
  if (error) throw error;
  return (data ?? []) as ServiceWithRelations[];
}

export async function createService(input: ServiceInput): Promise<ServiceWithRelations> {
  if (!configured) throw new Error('Supabase not configured');
  const { data, error } = await supabase!
    .from('services')
    .insert(input)
    .select(`
      *,
      category:categories(*),
      cover_image:media_assets(*),
      pricing_packages:pricing_packages(*, package_features(*))
    `)
    .single();
  if (error) throw error;
  return data as ServiceWithRelations;
}

export async function updateService(
  id: string,
  input: ServiceInput,
): Promise<ServiceWithRelations> {
  if (!configured) throw new Error('Supabase not configured');
  const { data, error } = await supabase!
    .from('services')
    .update(input)
    .eq('id', id)
    .select(`
      *,
      category:categories(*),
      cover_image:media_assets(*),
      pricing_packages:pricing_packages(*, package_features(*))
    `)
    .single();
  if (error) throw error;
  return data as ServiceWithRelations;
}

export async function deleteService(id: string): Promise<void> {
  if (!configured) throw new Error('Supabase not configured');
  const { error } = await supabase!.from('services').delete().eq('id', id);
  if (error) throw error;
}

/* ------------------------------------------------------------------ */
/*  Admin CRUD — pricing packages                                     */
/* ------------------------------------------------------------------ */

export interface PricingPackageInput {
  service_id: string;
  name: string;
  slug: string;
  description?: string | null;
  price?: number | null;
  pricing_type?: 'fixed' | 'starting_from' | 'packages' | 'custom_quotation';
  is_visible?: boolean;
  is_popular?: boolean;
  sort_order?: number;
}

export async function getAllPricingPackages(): Promise<PricingPackageWithFeatures[]> {
  if (!configured) return [];
  const { data, error } = await supabase!
    .from('pricing_packages')
    .select(`
      *,
      services(name),
      package_features(*)
    `)
    .order('sort_order', { ascending: true });
  if (error) throw error;
  return (data ?? []) as PricingPackageWithFeatures[];
}

export async function createPricingPackage(
  input: PricingPackageInput,
): Promise<PricingPackageWithFeatures> {
  if (!configured) throw new Error('Supabase not configured');
  const { data, error } = await supabase!
    .from('pricing_packages')
    .insert(input)
    .select(`
      *,
      services(name),
      package_features(*)
    `)
    .single();
  if (error) throw error;
  return data as PricingPackageWithFeatures;
}

export async function updatePricingPackage(
  id: string,
  input: PricingPackageInput,
): Promise<PricingPackageWithFeatures> {
  if (!configured) throw new Error('Supabase not configured');
  const { data, error } = await supabase!
    .from('pricing_packages')
    .update(input)
    .eq('id', id)
    .select(`
      *,
      services(name),
      package_features(*)
    `)
    .single();
  if (error) throw error;
  return data as PricingPackageWithFeatures;
}

export async function deletePricingPackage(id: string): Promise<void> {
  if (!configured) throw new Error('Supabase not configured');
  const { error } = await supabase!.from('pricing_packages').delete().eq('id', id);
  if (error) throw error;
}

/* ------------------------------------------------------------------ */
/*  Admin CRUD — FAQs                                                 */
/* ------------------------------------------------------------------ */

export interface FAQInput {
  question: string;
  answer: string;
  category?: string | null;
  sort_order?: number;
  is_published?: boolean;
}

export async function getAllFAQs(): Promise<FAQ[]> {
  if (!configured) return [];
  const { data, error } = await supabase!
    .from('faqs')
    .select('*')
    .order('sort_order', { ascending: true });
  if (error) throw error;
  return (data ?? []) as FAQ[];
}

export async function createFAQ(input: FAQInput): Promise<FAQ> {
  if (!configured) throw new Error('Supabase not configured');
  const { data, error } = await supabase!.from('faqs').insert(input).select().single();
  if (error) throw error;
  return data as FAQ;
}

export async function updateFAQ(id: string, input: FAQInput): Promise<FAQ> {
  if (!configured) throw new Error('Supabase not configured');
  const { data, error } = await supabase!.from('faqs').update(input).eq('id', id).select().single();
  if (error) throw error;
  return data as FAQ;
}

export async function deleteFAQ(id: string): Promise<void> {
  if (!configured) throw new Error('Supabase not configured');
  const { error } = await supabase!.from('faqs').delete().eq('id', id);
  if (error) throw error;
}

/* ------------------------------------------------------------------ */
/*  Admin CRUD — testimonials                                         */
/* ------------------------------------------------------------------ */

export interface TestimonialInput {
  name: string;
  role?: string | null;
  content: string;
  image_id?: string | null;
  rating?: number | null;
  is_approved?: boolean;
  sort_order?: number;
}

export async function getAllTestimonials(): Promise<Testimonial[]> {
  if (!configured) return [];
  const { data, error } = await supabase!
    .from('testimonials')
    .select('*, image:media_assets(*)')
    .order('sort_order', { ascending: true });
  if (error) throw error;
  return (data ?? []) as Testimonial[];
}

export async function createTestimonial(input: TestimonialInput): Promise<Testimonial> {
  if (!configured) throw new Error('Supabase not configured');
  const { data, error } = await supabase!
    .from('testimonials')
    .insert(input)
    .select('*, image:media_assets(*)')
    .single();
  if (error) throw error;
  return data as Testimonial;
}

export async function updateTestimonial(
  id: string,
  input: TestimonialInput,
): Promise<Testimonial> {
  if (!configured) throw new Error('Supabase not configured');
  const { data, error } = await supabase!
    .from('testimonials')
    .update(input)
    .eq('id', id)
    .select('*, image:media_assets(*)')
    .single();
  if (error) throw error;
  return data as Testimonial;
}

export async function deleteTestimonial(id: string): Promise<void> {
  if (!configured) throw new Error('Supabase not configured');
  const { error } = await supabase!.from('testimonials').delete().eq('id', id);
  if (error) throw error;
}

/* ------------------------------------------------------------------ */
/*  Admin CRUD — site settings                                        */
/* ------------------------------------------------------------------ */

export interface SiteSettingInput {
  key: string;
  value: string;
  value_type?: 'text' | 'rich_text' | 'number' | 'boolean' | 'image' | 'url';
  group?: string | null;
}

export async function getAllSiteSettings(): Promise<SiteSetting[]> {
  if (!configured) return [];
  const { data, error } = await supabase!
    .from('site_settings')
    .select('*')
    .order('key', { ascending: true });
  if (error) throw error;
  return (data ?? []) as SiteSetting[];
}

export async function upsertSiteSetting(input: SiteSettingInput): Promise<SiteSetting> {
  if (!configured) throw new Error('Supabase not configured');
  const { data, error } = await supabase!
    .from('site_settings')
    .upsert(input, { onConflict: 'key' })
    .select()
    .single();
  if (error) throw error;
  return data as SiteSetting;
}

/* ------------------------------------------------------------------ */
/*  Types                                                             */
/* ------------------------------------------------------------------ */

export interface SiteSetting {
  id: string;
  key: string;
  value: string;
  value_type: string;
  group: string | null;
  updated_at: string;
}

