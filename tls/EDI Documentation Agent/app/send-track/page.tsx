import { EDILayout } from "@/components/edi-layout"
import { SendTrackContent } from "@/components/send-track-content"

export default function SendTrackPage() {
  return (
    <EDILayout currentStep="send-track">
      <SendTrackContent />
    </EDILayout>
  )
}
