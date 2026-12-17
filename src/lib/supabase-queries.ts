import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

export interface BookingEnquiry {
  id: string;
  ref: string;
  name: string;
  email: string;
  phone?: string;
  dates?: string;
  guests?: string;
  roomInterest?: string;
  message?: string;
  status: "New Request" | "Pending Review" | "Confirmed" | "Rejected" | "Cancelled" | "Completed";
  createdAt: string;
  updatedAt: string;
}

function requireSupabase() {
  if (!supabase) {
    throw new Error("Supabase not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.");
  }
  return supabase;
}

export async function getEnquiries(): Promise<BookingEnquiry[]> {
  requireSupabase();
  const { data, error } = await supabase!
    .from("booking_enquiries")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Supabase error:", error);
    return [];
  }

  return (data || []).map((row: any) => ({
    id: row.id,
    ref: row.ref,
    name: row.name,
    email: row.email,
    phone: row.phone,
    dates: row.dates,
    guests: row.guests,
    roomInterest: row.room_interest,
    message: row.message,
    status: row.status,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }));
}

export async function createEnquiry(enquiry: Omit<BookingEnquiry, "id" | "ref" | "createdAt" | "updatedAt">) {
  requireSupabase();
  const { data, error } = await supabase!
    .from("booking_enquiries")
    .insert([enquiry])
    .select()
    .single();

  if (error) {
    throw error;
  }

  return data;
}

export async function updateEnquiryStatus(id: string, status: BookingEnquiry["status"]) {
  requireSupabase();
  const { data, error } = await supabase!
    .from("booking_enquiries")
    .update({ status, updated_at: new Date().toISOString() })
    .eq("id", id)
    .select()
    .single();

  if (error) {
    throw error;
  }

  return data;
}
