/**
 * /api/enquire — Vercel serverless function (Node runtime).
 *
 * Handles customer enquiry submissions server-side:
 *   1. Validates the payload.
 *   2. Inserts the enquiry into Supabase (status: New).
 *   3. Sends a notification email via Resend (server-side key — never exposed).
 *   4. Returns success or a structured error.
 *
 * An email failure never invalidates a successfully saved enquiry.
 */

import { createClient } from '@supabase/supabase-js';
import { Resend } from 'resend';

// ---- Server-side environment (never exposed to the browser) ----
const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
const RESEND_API_KEY = process.env.RESEND_API_KEY;
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'enquiries@ahladha.example';

const supabase =
  SUPABASE_URL && SUPABASE_SERVICE_ROLE_KEY
    ? createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY)
    : null;

const resend = RESEND_API_KEY ? new Resend(RESEND_API_KEY) : null;

// ---- Validation ----
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[\d\s()+-]{7,}$/;

function validate(body: any): { ok: true; data: any } | { ok: false; error: string } {
  const {
    full_name,
    phone,
    email,
    shoot_type,
    preferred_date,
    event_location,
    selected_package,
    approximate_budget,
    message,
    privacy_consent,
  } = body ?? {};

  if (!full_name || String(full_name).trim().length < 2) {
    return { ok: false, error: 'Please enter your full name.' };
  }
  if (!phone || !PHONE_RE.test(String(phone).trim())) {
    return { ok: false, error: 'Please enter a valid phone number.' };
  }
  if (email && !EMAIL_RE.test(String(email).trim())) {
    return { ok: false, error: 'Please enter a valid email address.' };
  }
  if (!privacy_consent) {
    return { ok: false, error: 'You must consent to our privacy policy.' };
  }

  return {
    ok: true,
    data: {
      full_name: String(full_name).trim(),
      phone: String(phone).trim(),
      email: email ? String(email).trim() : null,
      shoot_type: shoot_type ? String(shoot_type).trim() : null,
      preferred_date: preferred_date ? String(preferred_date).trim() : null,
      event_location: event_location ? String(event_location).trim() : null,
      selected_package: selected_package ? String(selected_package).trim() : null,
      approximate_budget: approximate_budget ? Number(approximate_budget) : null,
      message: message ? String(message).trim() : null,
      privacy_consent: true,
    },
  };
}

export default async function handler(req: any, res: any) {
  // Only allow POST
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed.' });
  }

  // Rate-limit check (simple, IP-based in-memory would not survive serverless;
  // rely on Vercel/Supabase rate limiting plus frontend debounce).
  const validation = validate(req.body);
  if (!validation.ok) {
    return res.status(400).json({ ok: false, error: validation.error });
  }

  const data = validation.data;

  // 1. Insert enquiry into Supabase with status 'new'
  let enquiry: any = null;
  let insertError: any = null;

  if (supabase) {
    const { data: inserted, error } = await supabase
      .from('enquiries')
      .insert({
        full_name: data.full_name,
        phone: data.phone,
        email: data.email,
        shoot_type: data.shoot_type,
        preferred_date: data.preferred_date,
        event_location: data.event_location,
        selected_package: data.selected_package,
        approximate_budget: data.approximate_budget,
        message: data.message,
        privacy_consent: data.privacy_consent,
        status: 'new',
      })
      .select()
      .single();

    if (error) {
      insertError = error;
      // Still attempt to notify admin by email so nothing is lost.
    } else {
      enquiry = inserted;
    }
  } else {
    insertError = new Error('Supabase not configured on server.');
  }

  // 2. Send email notification via Resend (server-side).
  // Email failure does NOT invalidate a saved enquiry.
  let emailSent = false;
  let emailError: any = null;

  if (resend) {
    try {
      await resend.emails.send({
        from: 'Ahladha Productions <enquiries@ahladha.example>',
        to: [ADMIN_EMAIL],
        subject: `New Enquiry — ${data.full_name}`,
        text: `
New enquiry received from the Ahladha Productions website.

Name: ${data.full_name}
Phone: ${data.phone}
Email: ${data.email || '—'}
Shoot type: ${data.shoot_type || '—'}
Preferred date: ${data.preferred_date || '—'}
Event location: ${data.event_location || '—'}
Selected package: ${data.selected_package || '—'}
Budget: ${data.approximate_budget ? '₹' + data.approximate_budget.toLocaleString('en-IN') : '—'}
Message: ${data.message || '—'}
Privacy consent: Yes

Submitted: ${new Date().toISOString()}
Enquiry ID: ${enquiry?.id || 'pending'}
        `,
        reply_to: data.email || undefined,
      });
      emailSent = true;
    } catch (err) {
      emailError = err;
    }
  } else {
    emailError = new Error('Resend not configured on server.');
  }

  // Determine response
  if (!enquiry && insertError) {
    // Could not save AND could not notify — hard failure
    return res.status(500).json({
      ok: false,
      error: 'Unable to save your enquiry. Please try again or contact us directly.',
    });
  }

  // Enquiry saved. Email is best-effort.
  return res.status(200).json({
    ok: true,
    message: emailSent
      ? 'Your enquiry has been submitted successfully.'
      : 'Your enquiry has been saved. Email notification is pending; we’ll still respond shortly.',
    enquiryId: enquiry?.id || null,
    emailSent,
  });
}
