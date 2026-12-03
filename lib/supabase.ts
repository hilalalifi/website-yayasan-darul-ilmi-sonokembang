import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type {
  Activity,
  DonationInput,
  GalleryItem,
  Partner,
  PartnershipInquiryInput,
  ProgramItem,
  RegistrationInput,
  Staff,
} from './types';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

/** True bila env Supabase terisi. Bila false, semua fetch mengembalikan [] dan form menampilkan pesan konfigurasi. */
export const isSupabaseConfigured = Boolean(url && anonKey);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(url as string, anonKey as string)
  : null;

function warnNotConfigured(fn: string) {
  if (typeof console !== 'undefined') {
    console.warn(`[YDIS] Supabase belum dikonfigurasi — ${fn} mengembalikan data kosong. Isi .env.local.`);
  }
}

export async function fetchActivities(limit?: number): Promise<Activity[]> {
  if (!supabase) {
    warnNotConfigured('fetchActivities');
    return [];
  }
  let query = supabase
    .from('activities')
    .select('*')
    .eq('is_published', true)
    .order('tanggal_publikasi', { ascending: false, nullsFirst: false })
    .order('id', { ascending: false });
  if (limit) query = query.limit(limit);
  const { data, error } = await query;
  if (error) {
    console.error('[YDIS] fetchActivities error:', error.message);
    return [];
  }
  return (data ?? []) as Activity[];
}

export async function fetchActivityById(id: string): Promise<Activity | null> {
  if (!supabase) {
    warnNotConfigured('fetchActivityById');
    return null;
  }
  const { data, error } = await supabase
    .from('activities')
    .select('*')
    .eq('is_published', true)
    .eq('id', Number(id))
    .maybeSingle();
  if (error) {
    console.error('[YDIS] fetchActivityById error:', error.message);
    return null;
  }
  return data as Activity | null;
}

export async function fetchActivityIds(): Promise<number[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from('activities')
    .select('id')
    .eq('is_published', true)
    .order('id', { ascending: false });
  if (error) return [];
  return (data ?? []).map((row) => row.id as number);
}

export async function fetchPartners(): Promise<Partner[]> {
  if (!supabase) {
    warnNotConfigured('fetchPartners');
    return [];
  }
  const { data, error } = await supabase
    .from('partners')
    .select('*')
    .eq('is_active', true)
    .order('urutan', { ascending: true, nullsFirst: false })
    .order('id', { ascending: true });
  if (error) {
    console.error('[YDIS] fetchPartners error:', error.message);
    return [];
  }
  return (data ?? []) as Partner[];
}

export async function fetchStaff(): Promise<Staff[]> {
  if (!supabase) {
    warnNotConfigured('fetchStaff');
    return [];
  }
  const { data, error } = await supabase
    .from('staff')
    .select('*')
    .eq('is_active', true)
    .order('urutan', { ascending: true, nullsFirst: false })
    .order('id', { ascending: true });
  if (error) {
    console.error('[YDIS] fetchStaff error:', error.message);
    return [];
  }
  return (data ?? []) as Staff[];
}

export async function fetchPrograms(): Promise<ProgramItem[]> {
  if (!supabase) {
    warnNotConfigured('fetchPrograms');
    return [];
  }
  const { data, error } = await supabase
    .from('programs')
    .select('*')
    .eq('is_active', true)
    .order('id', { ascending: true });
  if (error) {
    console.error('[YDIS] fetchPrograms error:', error.message);
    return [];
  }
  return (data ?? []) as ProgramItem[];
}

export async function fetchGalleries(): Promise<GalleryItem[]> {
  if (!supabase) {
    warnNotConfigured('fetchGalleries');
    return [];
  }
  const { data, error } = await supabase
    .from('galleries')
    .select('*')
    .eq('is_published', true)
    .order('urutan', { ascending: true, nullsFirst: false })
    .order('id', { ascending: false });
  if (error) {
    console.error('[YDIS] fetchGalleries error:', error.message);
    return [];
  }
  return (data ?? []) as GalleryItem[];
}

export async function insertRegistration(
  input: RegistrationInput,
): Promise<{ ok: boolean; message: string }> {
  if (!supabase) {
    return {
      ok: false,
      message:
        'Pendaftaran belum dapat diproses: konfigurasi Supabase belum diisi. Silakan hubungi panitia melalui WhatsApp.',
    };
  }
  const { error } = await supabase.from('registrations').insert({ ...input, status: 'Baru' });
  if (error) {
    console.error('[YDIS] insertRegistration error:', error.message);
    return { ok: false, message: 'Pendaftaran gagal tersimpan. Silakan coba lagi atau hubungi panitia.' };
  }
  return { ok: true, message: 'Pendaftaran berhasil dikirim. Panitia akan menghubungi Anda melalui WhatsApp.' };
}

export async function insertDonation(
  input: DonationInput,
): Promise<{ ok: boolean; message: string }> {
  if (!supabase) {
    return {
      ok: false,
      message:
        'Konfirmasi donasi belum dapat diproses: konfigurasi Supabase belum diisi. Silakan hubungi panitia melalui WhatsApp.',
    };
  }
  const { error } = await supabase.from('donations').insert(input);
  if (error) {
    console.error('[YDIS] insertDonation error:', error.message);
    return { ok: false, message: 'Konfirmasi donasi gagal tersimpan. Silakan coba lagi atau hubungi panitia.' };
  }
  return { ok: true, message: 'Konfirmasi donasi berhasil dikirim. Jazakumullahu khairan.' };
}

export async function insertPartnershipInquiry(
  input: PartnershipInquiryInput,
): Promise<{ ok: boolean; message: string }> {
  if (!supabase) {
    return {
      ok: false,
      message:
        'Pesan belum dapat diproses: konfigurasi Supabase belum diisi. Silakan hubungi kami melalui WhatsApp.',
    };
  }
  const { error } = await supabase.from('partnership_inquiries').insert({ ...input, status: 'Baru' });
  if (error) {
    console.error('[YDIS] insertPartnershipInquiry error:', error.message);
    return { ok: false, message: 'Pesan gagal terkirim. Silakan coba lagi atau hubungi kami melalui WhatsApp.' };
  }
  return { ok: true, message: 'Pesan / pengajuan kemitraan berhasil dikirim. Kami akan segera menghubungi Anda.' };
}
