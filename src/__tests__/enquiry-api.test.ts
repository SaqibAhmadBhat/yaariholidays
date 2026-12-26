import { describe, it, expect, beforeEach } from "vitest";
import { NextRequest } from "next/server";
import { POST, GET } from "@/app/api/enquiries/route";
import { resetRateLimiterForTests } from "@/lib/rate-limit";

describe("/api/enquiries endpoint validation, spam & persistence honesty", () => {
  beforeEach(() => {
    resetRateLimiterForTests();
    delete process.env.ENABLE_LOCAL_DEV_STORE;
  });

  it("returns 503 honestly when neither Supabase nor Resend nor test store is configured", async () => {
    const req = new NextRequest("http://localhost:3000/api/enquiries", {
      method: "POST",
      body: JSON.stringify({
        customerName: "Test Guest",
        mobileNumber: "+91 9810012345",
        travelDates: "May 2027",
        travellersCount: "2 Adults",
      }),
    });
    const res = await POST(req);
    expect(res.status).toBe(503);
    const json = await res.json();
    expect(json.ok).toBe(false);
  });

  it("rejects honeypot spam submissions", async () => {
    process.env.ENABLE_LOCAL_DEV_STORE = "true";
    const req = new NextRequest("http://localhost:3000/api/enquiries", {
      method: "POST",
      body: JSON.stringify({
        customerName: "Bot",
        mobileNumber: "9999999999",
        travelDates: "June",
        travellersCount: "2",
        honeypot: "spam-link",
      }),
    });
    const res = await POST(req);
    expect(res.status).toBe(400);
  });

  it("creates enquiry, blocks immediate duplicate, and looks up status by reference + last4", async () => {
    process.env.ENABLE_LOCAL_DEV_STORE = "true";
    const payload = {
      customerName: "Aarav Sharma",
      mobileNumber: "+91 9811223344",
      travelDates: "15-20 May 2027",
      travellersCount: "2 Adults",
      selectedPackage: "Grand Kashmir Family Signature",
    };

    const req1 = new NextRequest("http://localhost:3000/api/enquiries", {
      method: "POST",
      headers: { "x-forwarded-for": "10.0.0.5" },
      body: JSON.stringify(payload),
    });
    const res1 = await POST(req1);
    expect(res1.status).toBe(201);
    const json1 = await res1.json();
    expect(json1.ok).toBe(true);
    expect(json1.reference).toMatch(/^YH-\d{4}-\d{4}$/);

    // Duplicate check
    const reqDup = new NextRequest("http://localhost:3000/api/enquiries", {
      method: "POST",
      headers: { "x-forwarded-for": "10.0.0.5" },
      body: JSON.stringify(payload),
    });
    const resDup = await POST(reqDup);
    expect(resDup.status).toBe(409);

    // Status lookup
    const statusReq = new NextRequest(
      `http://localhost:3000/api/enquiries?reference=${json1.reference}&phoneLast4=3344`
    );
    const statusRes = await GET(statusReq);
    expect(statusRes.status).toBe(200);
    const statusJson = await statusRes.json();
    expect(statusJson.enquiry.stage).toBe("New");
  });
});
