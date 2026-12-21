import { describe, expect, it } from "vitest";

import { enquirySchema } from "@/lib/enquiry-schema";

const validEnquiry = {
  fullName: "Jordan Smith",
  organization: "Example Foods",
  email: "jordan@example.com",
  phone: "+1 (667) 555-0100",
  service: "HACCP Support",
  message: "We would like help reviewing our HACCP plan.",
};

describe("consultation enquiry validation", () => {
  it("accepts a complete, valid enquiry", () => {
    expect(enquirySchema.safeParse(validEnquiry).success).toBe(true);
  });

  it("requires a full name", () => {
    expect(enquirySchema.safeParse({ ...validEnquiry, fullName: " " }).success).toBe(false);
  });

  it("rejects an invalid email address", () => {
    expect(enquirySchema.safeParse({ ...validEnquiry, email: "not-an-email" }).success).toBe(false);
  });

  it("rejects phone characters outside a normal phone number", () => {
    expect(
      enquirySchema.safeParse({ ...validEnquiry, phone: "667-555-0100<script>" }).success,
    ).toBe(false);
  });

  it("requires enough detail to understand the request", () => {
    expect(enquirySchema.safeParse({ ...validEnquiry, message: "Help" }).success).toBe(false);
  });

  it("rejects an unlisted service option", () => {
    expect(enquirySchema.safeParse({ ...validEnquiry, service: "Unlisted Service" }).success).toBe(
      false,
    );
  });
});
