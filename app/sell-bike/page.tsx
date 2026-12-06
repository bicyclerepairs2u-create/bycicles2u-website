import type { Metadata } from "next"
import SellBikeForm from "@/components/tools/sell-bike-form"
import { pageMetadata } from "@/lib/site"

export const metadata: Metadata = pageMetadata({
  title: "Sell Your Road or Triathlon Bike",
  description:
    "Selling a premium road or triathlon bike in Sydney? Send Bicycles2U the details and photos and we will get back to you with an offer.",
  path: "/sell-bike",
  ogImage: "sell-bike",
})

export default function SellBikePage() {
  return <SellBikeForm />
}
