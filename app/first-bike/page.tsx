import type { Metadata } from "next"
import FirstBikeGuide from "@/components/tools/first-bike-guide"
import { pageMetadata } from "@/lib/site"

export const metadata: Metadata = pageMetadata({
  title: "Buying Your First Road Bike: Complete Guide",
  description:
    "How to buy your first road or triathlon bike: sizing, frame materials, groupsets, budget and what to check on a second-hand bike, from Sydney bike mechanics.",
  path: "/first-bike",
  ogImage: "first-bike",
})

export default function FirstBikePage() {
  return <FirstBikeGuide />
}
