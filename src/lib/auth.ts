import { createSupabaseServerClient, isSupabaseConfigured } from "@/lib/supabase/server";
import type { AdminRole } from "@/types";

export interface AuthenticatedStaff {
  id: string;
  email: string;
  fullName: string;
  role: AdminRole;
}

const ROLE_CAPABILITIES: Record<AdminRole, string[]> = {
  owner: [
    "overview",
    "enquiries",
    "quotations",
    "bookings",
    "packages",
    "destinations",
    "hotels",
    "vehicles",
    "journal",
    "gallery",
    "reviews",
    "seo",
    "staff",
    "settings",
    "audit_logs",
  ],
  sales_manager: [
    "overview",
    "enquiries",
    "quotations",
    "bookings",
    "packages",
    "destinations",
    "hotels",
    "vehicles",
    "reviews",
    "audit_logs",
  ],
  staff: ["overview", "enquiries", "quotations", "bookings", "hotels", "vehicles"],
  content_editor: [
    "overview",
    "packages",
    "destinations",
    "journal",
    "gallery",
    "seo",
  ],
};

export function canAccessModule(role: AdminRole, moduleName: string): boolean {
  return ROLE_CAPABILITIES[role]?.includes(moduleName) ?? false;
}

export async function getAuthenticatedStaff(): Promise<AuthenticatedStaff | null> {
  if (!isSupabaseConfigured()) return null;
  const supabase = await createSupabaseServerClient();
  if (!supabase) return null;

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: profile } = await supabase
    .from("staff_profiles")
    .select("id, email, full_name, role, active")
    .eq("id", user.id)
    .eq("active", true)
    .maybeSingle();

  if (!profile) return null;

  return {
    id: profile.id,
    email: profile.email,
    fullName: profile.full_name,
    role: profile.role as AdminRole,
  };
}
