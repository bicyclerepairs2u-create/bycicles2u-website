import type { Metadata } from "next"
import TermsOfService from "@/components/legal/terms-of-service"
import { pageMetadata } from "@/lib/site"

export const metadata: Metadata = pageMetadata({
  title: "Terms of Service",
  description:
    "Bicycles2U terms for bike servicing, fitting, custom builds and second-hand bike sales, including prices, collection and storage.",
  path: "/tos",
  ogImage: "tos",
})

export default function TermsOfServicePage() {
  return <TermsOfService />
}
