import { EDILayout } from "@/components/edi-layout"
import { AnalyticsContent } from "@/components/analytics-content"

export default function AnalyticsPage() {
  return (
    <EDILayout currentStep="analytics">
      <AnalyticsContent />
    </EDILayout>
  )
}
