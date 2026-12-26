import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import crypto from "crypto";
import {
  checkRateLimit,
  computeEnquiryFingerprint,
  isDuplicateRecentFingerprint,
} from "@/lib/rate-limit";
import {
  createSupabaseAdminClient,
  isSupabaseAdminConfigured,
} from "@/lib/supabase/server";
import { isResendConfigured, sendEnquiryNotificationEmail } from "@/lib/email";

const postEnquirySchema = z.object({
  customerName: z.string().trim().min(2).max(120),
  mobileNumber: z.string().trim().min(7).max(20),
  email: z.string().trim().email().optional().or(z.literal("")),
  travelDates: z.string().trim().min(2).max(140),
  travellersCount: z.string().trim().min(1).max(80),
  selectedPackage: z.string().trim().max(180).optional(),
  preferredDestinations: z.string().trim().max(260).optional(),
  budget: z.string().trim().max(120).optional(),
  hotelPreference: z.string().trim().max(120).optional(),
  specialRequirements: z.string().trim().max(2500).optional(),
  sourcePage: z.string().trim().max(120).optional(),
  honeypot: z.string().max(0).optional(),
});

// Test-only memory store used strictly when ENABLE_LOCAL_DEV_STORE=true
const testEnquiryMemoryStore = new Map<
  string,
  {
    reference: string;
    customerName: string;
    mobileLast4: string;
    travelDates: string;
    selectedPackage: string;
    stage: string;
    createdAt: string;
  }
>();

function generateReferenceCode(): string {
  const year = new Date().getFullYear();
  const suffix = crypto.randomInt(1000, 9999);
  return `YH-${year}-${suffix}`;
}

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "unknown";

    const rl = checkRateLimit(`enquiry:${ip}`);
    if (!rl.allowed) {
      return NextResponse.json(
        {
          ok: false,
          error: `Too many enquiry attempts. Please wait ${rl.retryAfterSeconds}s or call +91 9797525630 directly.`,
        },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body) {
      return NextResponse.json(
        { ok: false, error: "Invalid request payload." },
        { status: 400 }
      );
    }

    if (typeof body.honeypot === "string" && body.honeypot.trim().length > 0) {
      return NextResponse.json(
        { ok: false, error: "Submission rejected by spam filter." },
        { status: 400 }
      );
    }

    const parsed = postEnquirySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please fill in all required fields accurately.",
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const fingerprint = computeEnquiryFingerprint(
      data.mobileNumber,
      data.travelDates,
      data.selectedPackage || ""
    );

    if (isDuplicateRecentFingerprint(fingerprint)) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "A matching enquiry was already submitted moments ago. Call +91 9797525630 if you need urgent updates.",
        },
        { status: 409 }
      );
    }

    const reference = generateReferenceCode();
    const supabaseConfigured = isSupabaseAdminConfigured();
    const resendConfigured = isResendConfigured();
    const testMemoryEnabled = process.env.ENABLE_LOCAL_DEV_STORE === "true";

    if (!supabaseConfigured && !resendConfigured && !testMemoryEnabled) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Online enquiry storage is awaiting Supabase/Resend server configuration. Please call +91 9797525630 or +91 8899336617 directly so our Srinagar office can assist immediately.",
        },
        { status: 503 }
      );
    }

    let dbSaved = false;
    if (supabaseConfigured) {
      const supabase = createSupabaseAdminClient();
      if (!supabase) {
        return NextResponse.json(
          { ok: false, error: "Database client initialization failed." },
          { status: 500 }
        );
      }

      const { error: dbErr } = await supabase.from("enquiries").insert({
        reference_code: reference,
        customer_name: data.customerName,
        mobile_number: data.mobileNumber,
        email: data.email || null,
        travel_dates: data.travelDates,
        travellers_count: data.travellersCount,
        selected_package: data.selectedPackage || null,
        preferred_destinations: data.preferredDestinations || null,
        budget: data.budget || null,
        hotel_preference: data.hotelPreference || null,
        special_requirements: data.specialRequirements || null,
        source_page: data.sourcePage || "website",
        stage: "New",
        submission_fingerprint: fingerprint,
      });

      if (dbErr) {
        return NextResponse.json(
          {
            ok: false,
            error:
              "We could not save your enquiry to the database. Please call +91 9797525630 directly.",
          },
          { status: 500 }
        );
      }
      dbSaved = true;
    } else if (testMemoryEnabled) {
      const digits = data.mobileNumber.replace(/\D/g, "");
      testEnquiryMemoryStore.set(reference, {
        reference,
        customerName: data.customerName,
        mobileLast4: digits.slice(-4),
        travelDates: data.travelDates,
        selectedPackage: data.selectedPackage || "Custom Kashmir Enquiry",
        stage: "New",
        createdAt: new Date().toISOString(),
      });
      dbSaved = true;
    }

    let emailSent = false;
    if (resendConfigured) {
      const mailResult = await sendEnquiryNotificationEmail({
        reference,
        customerName: data.customerName,
        mobileNumber: data.mobileNumber,
        email: data.email || undefined,
        travelDates: data.travelDates,
        travellersCount: data.travellersCount,
        selectedPackage: data.selectedPackage,
        preferredDestinations: data.preferredDestinations,
        hotelPreference: data.hotelPreference,
        budget: data.budget,
        specialRequirements: data.specialRequirements,
      });
      emailSent = mailResult.sent;
      if (!emailSent && !dbSaved) {
        return NextResponse.json(
          {
            ok: false,
            error:
              "Email notification delivery failed and database storage is not active. Please call +91 9797525630 directly.",
          },
          { status: 502 }
        );
      }
    }

    return NextResponse.json(
      {
        ok: true,
        reference,
        storageMode: dbSaved ? (emailSent ? "database+email" : "database") : "email",
        message:
          "Your enquiry has been recorded. Our Srinagar desk (Mr. Ashiq Hussain / Mr. Ruhaan Nazir Bhat) will respond with a personalised quotation.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Unexpected server error. Please call +91 9797525630 directly.",
      },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const reference = searchParams.get("reference")?.trim().toUpperCase();
  const phoneLast4 = searchParams.get("phoneLast4")?.replace(/\D/g, "").slice(-4);

  if (!reference || !phoneLast4 || phoneLast4.length !== 4) {
    return NextResponse.json(
      { ok: false, error: "Provide a valid reference ID and 4-digit phone suffix." },
      { status: 400 }
    );
  }

  if (isSupabaseAdminConfigured()) {
    const supabase = createSupabaseAdminClient();
    if (!supabase) {
      return NextResponse.json({ ok: false, error: "Database unavailable." }, { status: 500 });
    }
    const { data, error } = await supabase
      .from("enquiries")
      .select("reference_code, stage, travel_dates, selected_package, created_at, mobile_number")
      .eq("reference_code", reference)
      .maybeSingle();

    if (error || !data) {
      return NextResponse.json(
        { ok: false, error: "Enquiry reference not found." },
        { status: 404 }
      );
    }

    const storedLast4 = String(data.mobile_number || "").replace(/\D/g, "").slice(-4);
    if (storedLast4 !== phoneLast4) {
      return NextResponse.json(
        { ok: false, error: "Reference ID and phone suffix do not match." },
        { status: 403 }
      );
    }

    return NextResponse.json({
      ok: true,
      enquiry: {
        reference: data.reference_code,
        stage: data.stage,
        travelDates: data.travel_dates,
        selectedPackage: data.selected_package || "Custom Kashmir Enquiry",
        createdAt: data.created_at,
      },
    });
  }

  if (process.env.ENABLE_LOCAL_DEV_STORE === "true") {
    const found = testEnquiryMemoryStore.get(reference);
    if (!found || found.mobileLast4 !== phoneLast4) {
      return NextResponse.json(
        { ok: false, error: "No matching enquiry found." },
        { status: 404 }
      );
    }
    return NextResponse.json({
      ok: true,
      enquiry: {
        reference: found.reference,
        stage: found.stage,
        travelDates: found.travelDates,
        selectedPackage: found.selectedPackage,
        createdAt: found.createdAt,
      },
    });
  }

  return NextResponse.json(
    {
      ok: false,
      error: "Enquiry status lookup requires Supabase database configuration.",
    },
    { status: 503 }
  );
}
