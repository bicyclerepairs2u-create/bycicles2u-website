import type { Metadata } from "next"
import Warranty from "@/components/legal/warranty"
import { pageMetadata } from "@/lib/site"

export const metadata: Metadata = pageMetadata({
  title: "Second-Hand Bike Warranty",
  description:
    "Second-hand road bikes from Bicycles2U come with a 12-month carbon frame warranty and a 6-month mechanical groupset warranty from the sale date.",
  path: "/warranty",
  ogImage: "warranty",
})

export default function WarrantyPage() {
  return <Warranty />
}
