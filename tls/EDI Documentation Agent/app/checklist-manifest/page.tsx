import { EDILayout } from "@/components/edi-layout"
import { ChecklistManifestContent } from "@/components/checklist-manifest-content"

export default function ChecklistManifestPage() {
  return (
    <EDILayout currentStep="checklist-manifest">
      <ChecklistManifestContent />
    </EDILayout>
  )
}
