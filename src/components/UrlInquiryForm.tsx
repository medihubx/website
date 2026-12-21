"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, type ComponentProps } from "react";
import { isInquiryType, isOrganizationType } from "@/lib/inquiry";
import { InquiryForm } from "./InquiryForm";

type FormProps = Omit<ComponentProps<typeof InquiryForm>, "initialType" | "initialInterest" | "initialOrganizationType">;

function FromUrl(props: FormProps) {
  const q = useSearchParams();
  const type = q.get("type");
  const org = q.get("org");
  return (
    <InquiryForm
      {...props}
      initialType={isInquiryType(type) ? type : undefined}
      initialOrganizationType={isOrganizationType(org) ? org : undefined}
      initialInterest={q.get("interest")?.slice(0, 200) ?? undefined}
    />
  );
}

/**
 * Inquiry form pre-filled from the page URL (?type=…&org=…&interest=…).
 * The query string is read in the browser, so this works on static hosting;
 * the pre-rendered HTML contains the empty form as the Suspense fallback.
 */
export function UrlInquiryForm(props: FormProps) {
  return (
    <Suspense fallback={<InquiryForm {...props} />}>
      <FromUrl {...props} />
    </Suspense>
  );
}
