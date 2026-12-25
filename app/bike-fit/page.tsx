import type { Metadata } from "next"
import BikeFit from "@/components/tools/bike-fit"
import { pageMetadata } from "@/lib/site"

export const metadata: Metadata = pageMetadata({
  title: "Bike Fitting in Sydney",
  description:
    "Professional road, race and time-trial bike fitting in Queens Park. A basic fit is free with every bike purchased from Bicycles2U.",
  path: "/bike-fit",
  ogImage: "bike-fit",
})

export default function BikeFitPage() {
  return <BikeFit />
}
