import { redirect } from "next/navigation";
import { canAccessModule, getAuthenticatedStaff } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const staff = await getAuthenticatedStaff();
  if (!staff) {
    redirect("/admin/login");
  }

  const supabase = await createSupabaseServerClient();
  const { data: enquiries } = supabase && canAccessModule(staff.role, "enquiries")
    ? await supabase
        .from("enquiries")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(100)
    : { data: [] };

  const allModules = [
    "enquiries",
    "quotations",
    "packages",
    "hotels",
    "settings",
    "staff",
  ].filter((m) => canAccessModule(staff.role, m));

  return (
    <AdminDashboardClient
      staffName={staff.fullName}
      staffRole={staff.role}
      initialEnquiries={enquiries || []}
      allowedModules={allModules}
    />
  );
}
