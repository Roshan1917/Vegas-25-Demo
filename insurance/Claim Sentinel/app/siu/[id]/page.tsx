"use client"

import type React from "react"

import { useState } from "react"
import { useRouter, useParams } from "next/navigation"
import { AppLayout } from "@/components/app-layout"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { Shield, Download, Copy, FileText, ImageIcon, MapPin, Phone } from "lucide-react"

interface Attachment {
  id: string
  name: string
  type: "photo" | "document" | "report"
  icon: React.ComponentType<{ className?: string }>
  selected: boolean
}

const defaultAttachments: Attachment[] = [
  { id: "photo1", name: "photo1.jpg", type: "photo", icon: ImageIcon, selected: true },
  { id: "photo2", name: "photo2.jpg", type: "photo", icon: ImageIcon, selected: true },
  { id: "photo3", name: "photo3.jpg", type: "photo", icon: ImageIcon, selected: true },
  { id: "estimate", name: "Estimate PDF", type: "document", icon: FileText, selected: true },
  { id: "transcript", name: "FNOL transcript", type: "document", icon: Phone, selected: true },
  { id: "evidence", name: "Evidence log", type: "report", icon: FileText, selected: true },
  { id: "map", name: "Map & weather snapshot", type: "report", icon: MapPin, selected: true },
]

const defaultMemo = `Subject: CLM-A10234 — Fraud Risk 72 (Suspect)

Summary: Multiple red flags including EXIF time/location mismatch (−2h, 40.7 mi), policy velocity (11 days post-inception), and estimate outlier (1.7× peers).

Requested actions: Site verification, shop audit, interview insured, device photo originals.

Attachments: Photos (3), Estimate PDF, FNOL transcript, Evidence log, Map & weather snapshot.`

export default function SIUPacketPage() {
  const router = useRouter()
  const params = useParams()
  const { toast } = useToast()
  const [memo, setMemo] = useState(defaultMemo)
  const [attachments, setAttachments] = useState<Attachment[]>(defaultAttachments)
  const [isCreating, setIsCreating] = useState(false)

  const caseId = `SIU-${params.id}-01`

  const handleAttachmentToggle = (id: string) => {
    setAttachments((prev) =>
      prev.map((attachment) => (attachment.id === id ? { ...attachment, selected: !attachment.selected } : attachment)),
    )
  }

  const handleCreateSIUCase = async () => {
    setIsCreating(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Show success toast
    toast({
      title: "SIU Case Created",
      description: `SIU case ${caseId} created and assigned.`,
    })

    setIsCreating(false)

    // Navigate back to claims queue or claim detail
    setTimeout(() => {
      router.push("/claims")
    }, 2000)
  }

  const handleDownloadPacket = () => {
    // Simulate PDF download
    toast({
      title: "Download Started",
      description: "SIU packet PDF is being generated...",
    })
  }

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(memo)
    toast({
      title: "Copied to Clipboard",
      description: "Email content has been copied to your clipboard.",
    })
  }

  const selectedAttachments = attachments.filter((att) => att.selected)

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <h2 className="text-2xl font-bold text-foreground">SIU Packet Generator</h2>
          <Badge variant="outline" className="text-sm">
            Case ID: {caseId}
          </Badge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Memo Preview */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <Shield className="h-5 w-5 text-primary" />
                <h3 className="text-lg font-semibold text-foreground">SIU Memo</h3>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Memo Content:</label>
                  <Textarea
                    value={memo}
                    onChange={(e) => setMemo(e.target.value)}
                    className="min-h-[300px] font-mono text-sm"
                    placeholder="Enter SIU memo content..."
                  />
                </div>
              </div>
            </Card>

            {/* Attachments */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Attachments</h3>
              <div className="space-y-3">
                {attachments.map((attachment) => {
                  const Icon = attachment.icon
                  return (
                    <div key={attachment.id} className="flex items-center gap-3 p-3 border border-border rounded-lg">
                      <Checkbox
                        checked={attachment.selected}
                        onCheckedChange={() => handleAttachmentToggle(attachment.id)}
                      />
                      <Icon className="h-4 w-4 text-muted-foreground" />
                      <span className="text-foreground font-medium">{attachment.name}</span>
                      <Badge variant="outline" className="ml-auto text-xs">
                        {attachment.type}
                      </Badge>
                    </div>
                  )
                })}
              </div>

              <div className="mt-4 p-3 bg-muted/30 rounded-lg">
                <p className="text-sm text-foreground">
                  <strong>{selectedAttachments.length}</strong> of {attachments.length} attachments selected
                </p>
              </div>
            </Card>
          </div>

          {/* Actions Panel */}
          <div className="space-y-4">
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Actions</h3>
              <div className="space-y-3">
                <Button onClick={handleCreateSIUCase} disabled={isCreating} className="w-full justify-start gap-2">
                  <Shield className="h-4 w-4" />
                  {isCreating ? "Creating SIU Case..." : "Create SIU Case"}
                </Button>

                <Button
                  variant="outline"
                  onClick={handleDownloadPacket}
                  className="w-full justify-start gap-2 bg-transparent"
                >
                  <Download className="h-4 w-4" />
                  Download Packet (PDF)
                </Button>

                <Button
                  variant="outline"
                  onClick={handleCopyEmail}
                  className="w-full justify-start gap-2 bg-transparent"
                >
                  <Copy className="h-4 w-4" />
                  Copy Email
                </Button>
              </div>
            </Card>

            {/* Case Summary */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Case Summary</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <span className="text-black">Claim ID:</span>
                  <span className="ml-2 text-foreground font-medium">CLM-A10234</span>
                </div>
                <div>
                  <span className="text-black">Risk Score:</span>
                  <span className="ml-2 text-foreground font-medium">72 (Suspect)</span>
                </div>
                <div>
                  <span className="text-black">Insured:</span>
                  <span className="ml-2 text-foreground font-medium">Sarah Johnson</span>
                </div>
                <div>
                  <span className="text-black">Loss Type:</span>
                  <span className="ml-2 text-foreground font-medium">Auto - Collision</span>
                </div>
                <div>
                  <span className="text-black">Amount:</span>
                  <span className="ml-2 text-foreground font-medium">$7,850</span>
                </div>
              </div>
            </Card>

            {/* Investigation Priority */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Investigation Priority</h3>
              <div className="space-y-2">
                <Badge className="bg-red-100 text-red-800 w-full justify-center py-2">HIGH PRIORITY</Badge>
                <p className="text-xs text-muted-foreground text-center">Multiple fraud indicators detected</p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
