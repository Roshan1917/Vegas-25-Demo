"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { AppLayout } from "@/components/layout/app-layout"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Separator } from "@/components/ui/separator"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Clock,
  User,
  FileText,
  Truck,
  MapPin,
  Calendar,
  DollarSign,
  Package,
  ExternalLink,
  CheckCircle,
} from "lucide-react"

// Mock ticket data
const ticketData = {
  "1421": {
    id: "1421",
    customer: "Sunrise Foods LLC",
    slaTimer: "00:47:12",
    owner: "Unassigned",
    intent: "Tracking",
    channel: "Email",
    status: "In-Transit",
    eta: "Thu 3:00 PM",
    route: "Dallas, TX → Phoenix, AZ",
    milestones: "Pickup 09:12 CT; Departed terminal 15:42 CT; Next scan Holbrook, AZ",
    documents: [
      { name: "POD", status: "pending" },
      { name: "BOL.pdf", status: "available", link: true },
    ],
    accessorials: "Liftgate delivery – yes; Appointment Required",
    entities: ["BOL 009873", "PO A-5531", "ZIPs 75201→85004"],
    draftReply:
      "Hi Sunrise Foods — Shipment BOL 009873 is In-Transit with ETA Thu 3:00 PM. Milestones: Pickup 09:12 CT; Departed Dallas terminal 15:42 CT; next scan expected at Holbrook, AZ. Appointment required at delivery — share your preferred window and we'll confirm. (Attaching BOL for reference.)",
    animationState: "in-transit" as const,
  },
  "1422": {
    id: "1422",
    customer: "Metro Distribution",
    slaTimer: "00:23:45",
    owner: "Unassigned",
    intent: "Quote",
    channel: "Chat",
    status: "Open",
    quote: {
      pieces: "2 pallets",
      weight: "1,400 lb",
      class: "70",
      total: "$482.35",
    },
    entities: ["Dallas→Phoenix", "Class 70", "Liftgate"],
    draftReply:
      "Thanks for your quote request! For 2 pallets (1,400 lb, class 70) from Dallas to Phoenix with liftgate delivery: $482.35 total. This includes pickup, linehaul, and liftgate service. Quote valid for 30 days. Ready to book?",
    animationState: "dispatched" as const,
  },
  "1423": {
    id: "1423",
    customer: "Industrial Supply Co",
    slaTimer: "01:15:30",
    owner: "Unassigned",
    intent: "Billing",
    channel: "Voice",
    status: "Open",
    billing: {
      detention: "$120.00",
      freeTime: "60 min",
      exceeded: "48 min",
      ratesheet: "2025-Q3",
    },
    entities: ["PRO 445221", "Detention", "POD"],
    draftReply:
      "Regarding PRO 445221 detention charges: $120.00 for 48 minutes over the free 60-minute window (billed in 15-min increments per 2025-Q3 ratesheet). POD shows delivery completed at 14:48, with driver arrival at 13:00. Our team will review for any goodwill adjustment. POD attached for reference.",
    animationState: "delivered" as const,
  },
}

export default function TicketWorkspace() {
  const params = useParams()
  const router = useRouter()
  const ticketId = params.id as string
  const ticket = ticketData[ticketId as keyof typeof ticketData]

  const [tone, setTone] = useState("Friendly")
  const [reply, setReply] = useState(ticket?.draftReply || "")
  const [escalationOpen, setEscalationOpen] = useState(false)
  const [replyError, setReplyError] = useState("")
  const [showToast, setShowToast] = useState(false)
  const [showSuccessBanner, setShowSuccessBanner] = useState(false)
  const [ticketStatus, setTicketStatus] = useState(ticket?.status || "Open")
  const [appliedTone, setAppliedTone] = useState("")
  const [fileChips, setFileChips] = useState<string[]>([])
  const [trackingLinkChip, setTrackingLinkChip] = useState("")
  const [followUpOpen, setFollowUpOpen] = useState(false)
  const [followUpDate, setFollowUpDate] = useState("")
  const [followUpTime, setFollowUpTime] = useState("10:00")
  const [followUpReason, setFollowUpReason] = useState("Confirm delivery window / ETA")
  const [followUpChip, setFollowUpChip] = useState("")
  const [escalationBanner, setEscalationBanner] = useState(false)
  const [slaTimer, setSlaTimer] = useState(ticket?.slaTimer || "00:00:00")

  useEffect(() => {
    const interval = setInterval(() => {
      setSlaTimer((prev) => {
        const [hours, minutes, seconds] = prev.split(":").map(Number)
        const totalSeconds = hours * 3600 + minutes * 60 + seconds

        if (totalSeconds <= 0) {
          return "00:00:00"
        }

        const newTotalSeconds = totalSeconds - 1
        const newHours = Math.floor(newTotalSeconds / 3600)
        const newMinutes = Math.floor((newTotalSeconds % 3600) / 60)
        const newSecondsRemainder = newTotalSeconds % 60

        return `${newHours.toString().padStart(2, "0")}:${newMinutes.toString().padStart(2, "0")}:${newSecondsRemainder.toString().padStart(2, "0")}`
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)
    // If tomorrow is Saturday (6) or Sunday (0), move to Monday
    if (tomorrow.getDay() === 6) tomorrow.setDate(tomorrow.getDate() + 2)
    if (tomorrow.getDay() === 0) tomorrow.setDate(tomorrow.getDate() + 1)
    setFollowUpDate(tomorrow.toISOString().split("T")[0])
  }, [])

  const handleSend = () => {
    if (!reply.trim()) {
      setReplyError("Add a short reply before sending.")
      return
    }

    setReplyError("")

    let transformedReply = reply
    if (tone === "Crisp") {
      transformedReply = reply.replace(/Thanks for your/g, "Re:").replace(/Please let me know/g, "Advise")
    } else if (tone === "Detailed") {
      transformedReply =
        reply + "\n\nPlease don't hesitate to reach out if you have any additional questions or concerns."
    }

    setTicketStatus("Resolved")

    setShowToast(true)
    setTimeout(() => setShowToast(false), 3000)

    setShowSuccessBanner(true)
  }

  const insertMilestones = () => {
    const milestonesText = "Milestones: • Pickup 09:12 CT • Departed Dallas 15:42 CT • Next scan Holbrook, AZ"

    if (reply.includes("Milestones:")) {
      // Update existing milestones
      setReply((prev) => prev.replace(/Milestones:[^.]*\.?/g, milestonesText))
    } else {
      // Append new milestones
      setReply((prev) => prev + (prev.endsWith(".") ? " " : ". ") + milestonesText)
    }
  }

  const attachPOD = () => {
    const podChip = "POD_009873.pdf"
    const podLine = "POD attached for BOL 009873."

    // Add or update file chip
    setFileChips((prev) => {
      const filtered = prev.filter((chip) => !chip.includes("POD_"))
      return [...filtered, podChip]
    })

    // Add or update line in reply
    if (reply.includes("POD attached")) {
      setReply((prev) => prev.replace(/POD attached[^.]*\./g, podLine))
    } else {
      setReply((prev) => prev + (prev.endsWith(".") ? " " : ". ") + podLine)
    }
  }

  const attachInvoice = () => {
    const invoiceChip = "Invoice_009873.pdf"
    const invoiceLine = "Invoice attached for BOL 009873."

    // Add or update file chip
    setFileChips((prev) => {
      const filtered = prev.filter((chip) => !chip.includes("Invoice_"))
      return [...filtered, invoiceChip]
    })

    // Add or update line in reply
    if (reply.includes("Invoice attached")) {
      setReply((prev) => prev.replace(/Invoice attached[^.]*\./g, invoiceLine))
    } else {
      setReply((prev) => prev + (prev.endsWith(".") ? " " : ". ") + invoiceLine)
    }
  }

  const shareTrackingLink = () => {
    const trackingText = "Track live: https://track.status.com/009873"
    const linkChip = "https://track.status.com/009873"

    // Add or update tracking link in reply
    if (reply.includes("Track live:")) {
      setReply((prev) => prev.replace(/Track live: [^\s]*/g, trackingText))
    } else {
      setReply((prev) => prev + (prev.endsWith(".") ? " " : ". ") + trackingText)
    }

    // Set tracking link chip
    setTrackingLinkChip(linkChip)
  }

  const applyToneTransformation = (currentReply: string, newTone: string) => {
    if (!currentReply.trim()) return currentReply

    // Extract and preserve entities
    const bolMatch = currentReply.match(/BOL\s+\d+/g)
    const etaMatch = currentReply.match(/ETA\s+[^.]+/g)
    const milestonesMatch = currentReply.match(/Milestones:\s+[^.]+/g)
    const proMatch = currentReply.match(/PRO\s+\d+/g)

    let transformedReply = ""

    switch (newTone) {
      case "Crisp":
        // Keep facts, compress to 1-2 paragraphs + bullet milestones, no greetings
        transformedReply = currentReply
          .replace(/Hi\s+[^—]+—\s*/g, "")
          .replace(/Thanks\s+for[^.]+\.\s*/g, "")
          .replace(/Please\s+don't\s+hesitate[^.]+\.\s*/g, "")
          .replace(/Ready\s+to\s+book\?/g, "Book?")
          .replace(/\s+/g, " ")
          .trim()

        // Add bullet points for milestones if present
        if (ticket?.milestones) {
          transformedReply = transformedReply.replace(/Milestones:\s+([^.]+)/g, "Milestones:\n• $1")
        }
        break

      case "Friendly":
        // Add greeting and appreciative tone; keep facts; end with helpful offer
        if (!currentReply.startsWith("Hi ") && !currentReply.startsWith("Thanks")) {
          transformedReply = `Hi ${ticket?.customer} — ${currentReply}`
        } else {
          transformedReply = currentReply
        }

        if (!transformedReply.includes("Please") && !transformedReply.includes("let me know")) {
          transformedReply += " Please let me know if you need anything else!"
        }
        break

      case "Detailed":
        // Add milestone explanations and appointment/policy note
        transformedReply = currentReply

        if (ticket?.milestones && !transformedReply.includes("expected")) {
          transformedReply = transformedReply.replace(
            /Milestones:\s+([^.]+)/g,
            "Milestones: $1 (scans are expected within 2-hour windows at each checkpoint)",
          )
        }

        if (ticket?.accessorials?.includes("Appointment") && !transformedReply.includes("appointment")) {
          transformedReply += " Note: Appointment delivery requires 2-hour advance confirmation."
        }

        if (!transformedReply.includes("additional questions")) {
          transformedReply += " Please don't hesitate to reach out if you have any additional questions or concerns."
        }
        break
    }

    return transformedReply.trim()
  }

  const handleToneChange = (newTone: string) => {
    const transformedReply = applyToneTransformation(reply, newTone)
    setReply(transformedReply)
    setTone(newTone)
    setAppliedTone(newTone)
  }

  const handleEscalation = () => {
    setTicketStatus("Pending")
    setEscalationOpen(false)

    // Show toast
    setShowToast(true)
    setTimeout(() => setShowToast(false), 3000)

    // Show escalation banner
    setEscalationBanner(true)
  }

  const handleScheduleFollowUp = () => {
    const followUpDateTime = `${followUpDate} ${followUpTime}`
    setFollowUpChip(followUpDateTime)
    setFollowUpOpen(false)

    // Show toast
    setShowToast(true)
    setTimeout(() => setShowToast(false), 3000)
  }

  const tips = [
    "Change tone to fit the customer.",
    "Shortcuts auto-insert milestones and docs.",
    "Escalate with full context — no retyping.",
  ]

  return (
    <AppLayout currentPage="ticket" tips={tips}>
      <div className="space-y-6 px-6 py-6">
        {showToast && (
          <div className="fixed top-4 right-4 bg-green-600 text-white px-4 py-2 rounded-lg shadow-lg z-50">
            {escalationBanner
              ? "Escalation created to Linehaul Ops."
              : followUpChip
                ? "Follow-up scheduled successfully."
                : `Reply sent to ${ticket.customer}. Ticket #${ticket.id} marked Resolved.`}
          </div>
        )}

        {showSuccessBanner && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <span className="text-green-800 font-medium">Reply sent</span>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => router.push("/inbox")}
              className="border-green-300 text-green-700 hover:bg-green-100"
            >
              Back to Inbox
            </Button>
          </div>
        )}

        {escalationBanner && (
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-orange-600" />
              <span className="text-orange-800 font-medium">Escalated to Ops</span>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-semibold">Ticket #{ticket.id}</h1>
            <span className="text-muted-foreground">Customer: {ticket.customer}</span>
            <div
              className={`flex items-center gap-2 ${slaTimer === "00:00:00" ? "text-red-600" : slaTimer.startsWith("00:") ? "text-orange-600" : "text-blue-600"}`}
            >
              <Clock className="h-4 w-4" />
              <span className="font-mono">SLA {slaTimer}</span>
              {slaTimer === "00:00:00" && <span className="text-xs font-medium">(OVERDUE)</span>}
            </div>
            <Badge
              variant={ticketStatus === "Resolved" ? "default" : ticketStatus === "Pending" ? "secondary" : "outline"}
              className={
                ticketStatus === "Resolved" ? "bg-green-600" : ticketStatus === "Pending" ? "bg-orange-500" : ""
              }
            >
              {ticketStatus}
            </Badge>
            {followUpChip && (
              <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                Follow-up: {followUpChip}
              </Badge>
            )}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Owner: {ticket.owner}</span>
            <Button variant="outline" size="sm">
              <User className="h-4 w-4 mr-2" />
              Assign
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Shipment Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {ticket.status && (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Truck className="h-4 w-4 text-blue-600" />
                      <span className="font-medium">Status: {ticket.status}</span>
                      {ticket.eta && <span className="text-muted-foreground">· ETA {ticket.eta}</span>}
                    </div>

                    {ticket.route && (
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-green-600" />
                        <span>Route: {ticket.route}</span>
                      </div>
                    )}

                    {ticket.milestones && (
                      <div className="flex items-start gap-2">
                        <Calendar className="h-4 w-4 text-purple-600 mt-0.5" />
                        <span className="text-sm">Milestones: {ticket.milestones}</span>
                      </div>
                    )}

                    {ticket.documents && (
                      <div className="flex items-start gap-2">
                        <FileText className="h-4 w-4 text-orange-600 mt-0.5" />
                        <div className="space-y-1">
                          <span className="text-sm font-medium">Documents:</span>
                          <div className="flex gap-2">
                            {ticket.documents.map((doc, idx) => (
                              <Badge key={idx} variant={doc.status === "pending" ? "secondary" : "default"}>
                                {doc.name}
                                {doc.link && <ExternalLink className="h-3 w-3 ml-1" />}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {ticket.accessorials && (
                      <div className="flex items-start gap-2">
                        <Package className="h-4 w-4 text-indigo-600 mt-0.5" />
                        <span className="text-sm">Accessorials: {ticket.accessorials}</span>
                      </div>
                    )}
                  </div>
                )}

                {ticket.quote && (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-4 w-4 text-green-600" />
                      <span className="font-medium">Quote Details</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>Pieces: {ticket.quote.pieces}</div>
                      <div>Weight: {ticket.quote.weight}</div>
                      <div>Class: {ticket.quote.class}</div>
                      <div className="font-semibold">Total: {ticket.quote.total}</div>
                    </div>
                  </div>
                )}

                {ticket.billing && (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-4 w-4 text-red-600" />
                      <span className="font-medium">Billing Details</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>Detention: {ticket.billing.detention}</div>
                      <div>Free Time: {ticket.billing.freeTime}</div>
                      <div>Exceeded: {ticket.billing.exceeded}</div>
                      <div>Ratesheet: {ticket.billing.ratesheet}</div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Intent & Entities</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <span className="text-sm font-medium text-muted-foreground">Intent:</span>
                  <Badge className="ml-2">{ticket.intent}</Badge>
                </div>
                <div>
                  <span className="text-sm font-medium text-muted-foreground">Extracted:</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {ticket.entities.map((entity, idx) => (
                      <Badge key={idx} variant="outline">
                        {entity}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Reply Composer</CardTitle>
                  <Select value={tone} onValueChange={handleToneChange}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Crisp">Crisp</SelectItem>
                      <SelectItem value="Friendly">Friendly</SelectItem>
                      <SelectItem value="Detailed">Detailed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Textarea
                    value={reply}
                    onChange={(e) => {
                      setReply(e.target.value)
                      if (replyError) setReplyError("")
                    }}
                    className={`min-h-32 ${replyError ? "border-red-500" : ""}`}
                    placeholder="Draft your reply..."
                  />
                  {replyError && <p className="text-red-500 text-sm mt-1">{replyError}</p>}
                  {appliedTone && <p className="text-xs text-muted-foreground mt-1">Tone applied: {appliedTone}</p>}

                  {fileChips.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {fileChips.map((chip, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          📎 {chip}
                        </Badge>
                      ))}
                    </div>
                  )}

                  {trackingLinkChip && (
                    <div className="mt-2">
                      <Badge variant="outline" className="text-xs">
                        🔗 {trackingLinkChip}
                      </Badge>
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <span className="text-sm font-medium text-muted-foreground">Shortcuts:</span>
                  <div className="flex flex-wrap gap-2">
                    <Button variant="outline" size="sm" onClick={insertMilestones}>
                      Insert Milestones
                    </Button>
                    <Button variant="outline" size="sm" onClick={attachPOD}>
                      Attach POD
                    </Button>
                    <Button variant="outline" size="sm" onClick={attachInvoice}>
                      Attach Invoice
                    </Button>
                    <Button variant="outline" size="sm" onClick={shareTrackingLink}>
                      Share Tracking Link
                    </Button>
                  </div>
                </div>

                <Separator />

                <div className="flex gap-2">
                  <Button onClick={handleSend} className="flex-1">
                    Send
                  </Button>
                  <Sheet open={escalationOpen} onOpenChange={setEscalationOpen}>
                    <SheetTrigger asChild>
                      <Button variant="outline">Escalate to Ops</Button>
                    </SheetTrigger>
                    <SheetContent>
                      <SheetHeader>
                        <SheetTitle>Escalation</SheetTitle>
                        <SheetDescription>Forward this ticket to operations with full context</SheetDescription>
                      </SheetHeader>
                      <div className="space-y-4 ml-4 mr-4 mt-1">
                        <div>
                          <Label className="text-sm font-medium">Queue:</Label>
                          <p className="text-sm text-muted-foreground mt-1">Linehaul Ops</p>
                        </div>
                        <div>
                          <Label className="text-sm font-medium">Reason:</Label>
                          <p className="text-sm text-muted-foreground mt-1">ETA risk</p>
                        </div>
                        <div>
                          <Label className="text-sm font-medium">Summary:</Label>
                          <p className="text-sm text-muted-foreground mt-1">
                            BOL {ticket.entities?.[0]} - {ticket.eta} - {ticket.milestones}
                          </p>
                        </div>
                        <div>
                          <Label className="text-sm font-medium">Attachments:</Label>
                          <div className="flex gap-2 mt-1">
                            {ticket.documents
                              ?.filter((doc) => doc.status === "available")
                              .map((doc, idx) => (
                                <Badge key={idx} variant="secondary" className="text-xs">
                                  📎 {doc.name}
                                </Badge>
                              ))}
                          </div>
                        </div>
                        <Button className="w-full" onClick={handleEscalation}>
                          Create Escalation
                        </Button>
                      </div>
                    </SheetContent>
                  </Sheet>

                  <Dialog open={followUpOpen} onOpenChange={setFollowUpOpen}>
                    <DialogTrigger asChild>
                      <Button variant="outline">Schedule Follow-up</Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Schedule Follow-up</DialogTitle>
                        <DialogDescription>Set a reminder to follow up on this ticket</DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 mt-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="followup-date">Date</Label>
                            <Input
                              id="followup-date"
                              type="date"
                              value={followUpDate}
                              onChange={(e) => setFollowUpDate(e.target.value)}
                            />
                          </div>
                          <div>
                            <Label htmlFor="followup-time">Time</Label>
                            <Input
                              id="followup-time"
                              type="time"
                              value={followUpTime}
                              onChange={(e) => setFollowUpTime(e.target.value)}
                            />
                          </div>
                        </div>
                        <div>
                          <Label htmlFor="followup-reason">Reason</Label>
                          <Input
                            id="followup-reason"
                            value={followUpReason}
                            onChange={(e) => setFollowUpReason(e.target.value)}
                            placeholder="Reason for follow-up"
                          />
                        </div>
                        <Button className="w-full" onClick={handleScheduleFollowUp}>
                          Save Follow-up
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>

                {ticket.quote && (
                  <div className="flex gap-2 pt-2">
                    <Button className="flex-1">Send Quote</Button>
                    <Button variant="outline">Convert to Booking</Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
