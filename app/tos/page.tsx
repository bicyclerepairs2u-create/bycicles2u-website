import type { Metadata } from "next"
import TermsOfService from "@/components/legal/terms-of-service"
import { pageMetadata } from "@/lib/site"

export const metadata: Metadata = pageMetadata({
  title: "Terms of Service & Warranties",
  description:
    "Bicycles2U terms of service, including the 12-month carbon frame warranty and 6-month groupset warranty on second-hand bikes.",
  path: "/tos",
  ogImage: "tos",
})

export default function TermsOfServicePage() {
  return <TermsOfService />
}
