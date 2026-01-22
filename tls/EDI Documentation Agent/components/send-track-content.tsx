"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { CheckCircle, Circle, Send, Mail, Clock, User, CheckCheck } from "lucide-react"

const timelineSteps = [
  { id: "invite", label: "Invite sent", completed: false },
  { id: "docs", label: "Docs received", completed: false },
  { id: "scheduled", label: "EDI smoke test scheduled", completed: false },
  { id: "passed", label: "Smoke test passed", completed: false },
  { id: "onboarded", label: "Onboarded", completed: false },
]

export function SendTrackContent() {
  const [timeline, setTimeline] = useState(timelineSteps)
  const [emailSent, setEmailSent] = useState(false)
  const [processComplete, setProcessComplete] = useState(false)
  const router = useRouter()

  const updateTimeline = (stepId: string) => {
    setTimeline((prev) => prev.map((step) => (step.id === stepId ? { ...step, completed: true } : step)))
  }

  const handleSendInvite = () => {
    setEmailSent(true)
    updateTimeline("invite")
  }

  const handleCompleteProcess = () => {
    setTimeline((prev) => prev.map((step) => ({ ...step, completed: true })))
    setProcessComplete(true)
    setTimeout(() => {
      router.push("/analytics")
    }, 2000) // 2 second delay to show completion message
  }

  const allStepsCompleted = timeline.every((step) => step.completed)

  return (
    <div className="max-w-6xl mx-auto p-8 space-y-8">
      {processComplete && (
        <Card className="border-green-500 bg-green-100">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <CheckCheck className="w-6 h-6 text-green-600" />
              <div>
                <h3 className="font-semibold text-green-800">EDI Onboarding Process Complete!</h3>
                <p className="text-green-700">
                  All steps have been completed successfully. The carrier is now fully onboarded.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Card className="border-blue-200 bg-blue-50/30">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-blue-900">
            <Mail className="w-5 h-5" />
            Onboarding Email
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <Card className="p-4 bg-white">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="to" className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  To
                </Label>
                <Input id="to" value="onboarding@roadrunner.com" readOnly className="mt-1" />
              </div>
              <div>
                <Label htmlFor="subject">Subject</Label>
                <Input id="subject" value="EDI Onboarding — RRNL — 204/214/210 & Acks" readOnly className="mt-1" />
              </div>
            </div>
          </Card>

          <Card className="p-4 bg-white">
            <Label htmlFor="body" className="text-base font-medium">
              Email Body
            </Label>
            <Textarea
              id="body"
              rows={12}
              value={`Hi RoadRunner team,

We're ready to begin EDI onboarding for RRNL. Please review the attached checklist and manifest.

Missing items that need attention:
• CA CHP-65 certificate (required for intra-CA operations)
• AS2 TLS certificate for production (SFTP fallback available)

Attached documents:
• EDI Checklist PDF - Technical requirements and transaction formats
• Shipping Manifest CSV - Sample data format and fields

Target smoke test: Next Tuesday 2:00 PM EST

Please confirm receipt and let us know your availability for the smoke test.

Best regards,
EDI Onboarding Team`}
              readOnly
              className="mt-2 font-mono text-sm"
            />
          </Card>

          <div className="flex justify-end">
            <Button
              onClick={handleSendInvite}
              disabled={emailSent || processComplete}
              className="bg-blue-600 hover:bg-blue-700"
            >
              <Send className="w-4 h-4 mr-2" />
              {emailSent ? "Email Sent" : "Send Email"}
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="border-green-200 bg-green-50/30">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-green-900">
            <Clock className="w-5 h-5" />
            Status Timeline
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {timeline.map((step, index) => (
              <Card
                key={step.id}
                className={`p-4 ${step.completed ? "bg-green-100 border-green-300" : "bg-white border-gray-200"}`}
              >
                <div className="flex items-center gap-4">
                  <div className="flex-shrink-0">
                    {step.completed ? (
                      <CheckCircle className="w-6 h-6 text-green-600" />
                    ) : (
                      <Circle className="w-6 h-6 text-gray-400" />
                    )}
                  </div>
                  <div className="flex-1">
                    <span className={`font-medium ${step.completed ? "text-green-700" : "text-gray-600"}`}>
                      {step.label}
                    </span>
                    {step.completed && <div className="text-sm text-green-600 mt-1">Completed</div>}
                  </div>
                  <div className="text-sm text-gray-500">Step {index + 1}</div>
                </div>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="p-6">
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Button
              variant="outline"
              onClick={() => updateTimeline("docs")}
              disabled={processComplete}
              className="w-full"
            >
              <CheckCircle className="w-4 h-4 mr-2" />
              Mark Docs Received
            </Button>
            <Button
              variant="outline"
              onClick={() => updateTimeline("scheduled")}
              disabled={processComplete}
              className="w-full"
            >
              <CheckCircle className="w-4 h-4 mr-2" />
              Mark Smoke Test Scheduled
            </Button>
            <Button
              variant="outline"
              onClick={() => updateTimeline("passed")}
              disabled={processComplete}
              className="w-full"
            >
              <CheckCircle className="w-4 h-4 mr-2" />
              Mark Smoke Test Passed
            </Button>
            <Button
              variant="outline"
              onClick={() => updateTimeline("onboarded")}
              disabled={processComplete}
              className="w-full"
            >
              <CheckCircle className="w-4 h-4 mr-2" />
              Mark Onboarded
            </Button>
          </div>

          <div className="flex justify-center pt-4 border-t">
            <Button
              onClick={handleCompleteProcess}
              disabled={processComplete}
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-2"
              size="lg"
            >
              
              {processComplete ? "Process Completed" : "Complete Process"}
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
