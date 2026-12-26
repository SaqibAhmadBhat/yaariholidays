import { describe, it, expect } from "vitest";
import { formatWhatsAppEnquiryMessage } from "@/components/enquiry/EnquiryForm";
import { buildWhatsAppLink } from "@/data/business";

describe("WhatsApp-First Enquiry Message Builder", () => {
  it("formats all required enquiry fields cleanly without email or server payloads", () => {
    const msg = formatWhatsAppEnquiryMessage({
      customerName: "Zoya Khan",
      mobileNumber: "+91 9810098765",
      arrivalDate: "2027-05-10",
      departureDate: "2027-05-16",
      adults: 2,
      children: 1,
      selectedPackage: "Grand Kashmir Family Signature",
      preferredDestinations: "Srinagar, Gulmarg, Pahalgam",
      hotelCategory: "4-Star Hotel & Heritage Houseboat",
      transportationPreference: "Private Innova / Crysta SUV",
      budget: "Moderate comfort",
      specialRequirements: "Near lakeside preferred",
    });

    expect(msg).toContain("Hello Yaari Holidays,");
    expect(msg).toContain("Name: Zoya Khan");
    expect(msg).toContain("Travel dates: 2027-05-10 to 2027-05-16");
    expect(msg).toContain("Number of travellers: 2 Adults, 1 Child");
    expect(msg).toContain("Selected package: Grand Kashmir Family Signature");
    expect(msg).toContain("Preferred destinations: Srinagar, Gulmarg, Pahalgam");
    expect(msg).toContain("Hotel preference: 4-Star Hotel & Heritage Houseboat");
    expect(msg).toContain("Transportation preference: Private Innova / Crysta SUV");
    expect(msg).toContain("Budget: Moderate comfort");
    expect(msg).toContain("Additional requirements: Near lakeside preferred");
  });

  it("returns null WhatsApp deep link when number is unconfigured", () => {
    expect(buildWhatsAppLink("Hello")).toBeNull();
  });
});
