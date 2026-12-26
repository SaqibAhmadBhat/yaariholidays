"use client";

import React from "react";
import { useSearchParams } from "next/navigation";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";

export function ContactEnquiryClient() {
  const searchParams = useSearchParams();
  const service = searchParams.get("service") || searchParams.get("package") || "";

  return <EnquiryForm defaultPackage={service} />;
}
