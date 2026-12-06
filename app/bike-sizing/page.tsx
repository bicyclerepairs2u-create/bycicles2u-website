import type { Metadata } from "next"
import BikeSizingForm from "@/components/tools/bike-sizing-form"
import { pageMetadata } from "@/lib/site"

export const metadata: Metadata = pageMetadata({
  title: "Road Bike Size Calculator",
  description:
    "Find your road or triathlon bike frame size from your height and inseam, with a size chart from the Bicycles2U mechanics in Sydney.",
  path: "/bike-sizing",
  ogImage: "bike-sizing",
})

export default function BikeSizingPage() {
  return <BikeSizingForm />
}
