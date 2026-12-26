import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { canAccessModule, getAuthenticatedStaff } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const updateEnquirySchema = z.object({
  id: z.string().uuid(),
  stage: z
    .enum([
      "New",
      "Contacted",
      "Quotation Sent",
      "Follow-up",
      "Confirmed",
      "Completed",
      "Cancelled",
    ])
    .optional(),
  follow_up_at: z.string().nullable().optional(),
  internal_notes: z.string().max(4000).nullable().optional(),
});

export async function GET() {
  const staff = await getAuthenticatedStaff();
  if (!staff || !canAccessModule(staff.role, "enquiries")) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json({ ok: false, error: "Supabase unavailable" }, { status: 503 });
  }

  const { data, error } = await supabase
    .from("enquiries")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(100);

  if (error) {
    return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true, enquiries: data || [] });
}

export async function PATCH(req: NextRequest) {
  const staff = await getAuthenticatedStaff();
  if (!staff || !canAccessModule(staff.role, "enquiries")) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  const parsed = updateEnquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Invalid enquiry update" }, { status: 400 });
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json({ ok: false, error: "Supabase unavailable" }, { status: 503 });
  }

  const { id, ...updates } = parsed.data;
  const { error } = await supabase
    .from("enquiries")
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq("id", id);

  if (error) {
    return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  }

  await supabase.from("audit_logs").insert({
    actor_id: staff.id,
    actor_email: staff.email,
    action: "update_enquiry",
    entity_type: "enquiry",
    entity_id: id,
    details: updates,
  });

  return NextResponse.json({ ok: true });
}
