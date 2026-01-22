import { Suspense } from "react"
import { FindingDetailPage } from "@/components/finding-detail-page"

export default function FindingDetail() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <FindingDetailPage />
    </Suspense>
  )
}
