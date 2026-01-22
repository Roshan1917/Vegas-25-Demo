import { EDILayout } from "@/components/edi-layout"
import { CarrierProfileContent } from "@/components/carrier-profile-content"

export default function CarrierProfilePage() {
  return (
    <EDILayout currentStep="carrier-profile">
      <CarrierProfileContent />
    </EDILayout>
  )
}
