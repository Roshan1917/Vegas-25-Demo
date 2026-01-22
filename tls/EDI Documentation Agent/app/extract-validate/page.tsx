import { EDILayout } from "@/components/edi-layout"
import { ExtractValidateContent } from "@/components/extract-validate-content"

export default function ExtractValidatePage() {
  return (
    <EDILayout currentStep="extract-validate">
      <ExtractValidateContent />
    </EDILayout>
  )
}
