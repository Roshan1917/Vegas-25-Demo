"use client"

import { useState } from "react"
import { AppLayout } from "@/components/layout/app-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Copy, Edit } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

const templates = {
  tracking: [
    {
      id: "tracking-standard",
      title: "Standard Tracking Response",
      content: "BOL {{bol}} is in-transit. ETA {{eta}}. Milestones: {{milestones}}.",
      description: "Standard response for tracking inquiries with dynamic data insertion",
    },
    {
      id: "tracking-delayed",
      title: "Delayed Shipment",
      content:
        "BOL {{bol}} is experiencing a delay. Updated ETA {{eta}}. We apologize for the inconvenience and will keep you updated.",
      description: "Template for delayed shipments with apology",
    },
  ],
  quote: [
    {
      id: "quote-info-needed",
      title: "Information Needed",
      content: "Please provide pieces, weight, dims, NMFC, accessorials (residential, liftgate).",
      description: "Request for complete quote information",
    },
    {
      id: "quote-standard",
      title: "Standard Quote",
      content:
        "Quote for {{origin}} to {{destination}}: ${{rate}}. Transit time: {{transit_days}} business days. Valid for 30 days.",
      description: "Standard quote response template",
    },
  ],
  billing: [
    {
      id: "billing-detention",
      title: "Detention Policy",
      content: "First 60 minutes free, then $X/hour billed in 15-min increments.",
      description: "Standard detention billing policy explanation",
    },
    {
      id: "billing-invoice",
      title: "Invoice Inquiry",
      content: "Invoice {{invoice_number}} for BOL {{bol}} has been sent to {{email}}. Payment terms: Net 30 days.",
      description: "Response for invoice inquiries",
    },
  ],
  claims: [
    {
      id: "claims-filing",
      title: "Filing Steps",
      content:
        "To file a claim: 1) Submit within 9 months of delivery, 2) Provide BOL, invoice, photos, 3) Complete claim form at [portal]. Liability limited to $0.60/lb unless declared value purchased.",
      description: "Complete claims filing process and liability information",
    },
    {
      id: "claims-status",
      title: "Claim Status",
      content:
        "Claim {{claim_number}} for BOL {{bol}} is under review. Expected resolution: {{resolution_date}}. Required documents: {{missing_docs}}.",
      description: "Claim status update template",
    },
  ],
  appointments: [
    {
      id: "appointments-schedule",
      title: "Schedule Appointment",
      content:
        "Appointment scheduled for BOL {{bol}} on {{date}} between {{time_window}}. Contact: {{contact_info}}. Please have dock available.",
      description: "Appointment confirmation template",
    },
    {
      id: "appointments-reschedule",
      title: "Reschedule Request",
      content:
        "To reschedule delivery for BOL {{bol}}, please provide 3 preferred time slots. Current appointment: {{current_date}}.",
      description: "Template for rescheduling requests",
    },
  ],
  documents: [
    {
      id: "documents-pod",
      title: "POD Request",
      content: "POD for BOL {{bol}} attached; link expires in 7 days.",
      description: "Proof of delivery document sharing",
    },
    {
      id: "documents-invoice",
      title: "Invoice Copy",
      content: "Invoice copy for BOL {{bol}} attached. Original sent to {{billing_contact}} on {{invoice_date}}.",
      description: "Invoice document sharing template",
    },
  ],
}

const tips = [
  "Templates keep answers consistent.",
  "Merge fields auto-fill with BOL/ETA/milestones.",
  "Update the library centrally for your team.",
]

export default function TemplatesPage() {
  const [activeTab, setActiveTab] = useState("tracking")
  const { toast } = useToast()

  const handleUseTemplate = (template: any) => {
    // Auto-fill merge fields with sample data for demo
    const filledContent = template.content
      .replace(/\{\{bol\}\}/g, "009873")
      .replace(/\{\{eta\}\}/g, "Thu 3:00 PM")
      .replace(/\{\{milestones\}\}/g, "Pickup 09:12 CT; Departed terminal 15:42 CT; Next scan Holbrook, AZ")
      .replace(/\{\{pro\}\}/g, "445221")
      .replace(/\{\{customer\}\}/g, "Sunrise Foods LLC")
      .replace(/\{\{origin\}\}/g, "Dallas, TX")
      .replace(/\{\{destination\}\}/g, "Phoenix, AZ")
      .replace(/\{\{rate\}\}/g, "482.35")
      .replace(/\{\{transit_days\}\}/g, "2-3")
      .replace(/\{\{invoice_number\}\}/g, "INV-2024-001")
      .replace(/\{\{email\}\}/g, "billing@sunrisefoods.com")
      .replace(/\{\{claim_number\}\}/g, "CLM-2024-089")
      .replace(/\{\{resolution_date\}\}/g, "Jan 15, 2024")
      .replace(/\{\{missing_docs\}\}/g, "Photos of damage")
      .replace(/\{\{date\}\}/g, "Jan 12, 2024")
      .replace(/\{\{time_window\}\}/g, "9:00 AM - 12:00 PM")
      .replace(/\{\{contact_info\}\}/g, "555-0123")
      .replace(/\{\{current_date\}\}/g, "Jan 10, 2024")
      .replace(/\{\{billing_contact\}\}/g, "accounts@sunrisefoods.com")
      .replace(/\{\{invoice_date\}\}/g, "Dec 28, 2023")

    // Store in localStorage for ticket composer to pick up
    localStorage.setItem("templateInsert", filledContent)

    // Navigate to ticket workspace to insert template
    window.location.href = "/ticket/1421"

    toast({
      title: "Template ready",
      description: "Template will be inserted into the reply composer.",
    })
  }

  const handleEditTemplate = () => {
    toast({
      title: "Read-only demo",
      description: "Template editing is not available in this demo version.",
      variant: "destructive",
    })
  }

  return (
    <AppLayout currentPage="templates" tips={tips}>
      <div className="space-y-6 px-6 py-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Template Library</h1>
          <p className="text-gray-600 mt-1">Manage and use standardized response templates</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="tracking">Tracking</TabsTrigger>
            <TabsTrigger value="quote">Quote</TabsTrigger>
            <TabsTrigger value="billing">Billing</TabsTrigger>
            <TabsTrigger value="claims">Claims</TabsTrigger>
            <TabsTrigger value="appointments">Appointments</TabsTrigger>
            <TabsTrigger value="documents">Documents</TabsTrigger>
          </TabsList>

          {Object.entries(templates).map(([category, categoryTemplates]) => (
            <TabsContent key={category} value={category} className="space-y-4">
              {categoryTemplates.map((template) => (
                <Card key={template.id} className="hover:shadow-sm transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{template.title}</CardTitle>
                        <CardDescription className="mt-1">{template.description}</CardDescription>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleUseTemplate(template)}
                          className="flex items-center gap-2"
                        >
                          <Copy className="h-4 w-4" />
                          Use Template
                        </Button>
                        {false && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={handleEditTemplate}
                            className="flex items-center gap-2"
                          >
                            <Edit className="h-4 w-4" />
                            Edit
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-gray-50 rounded-lg p-4 font-mono text-sm">
                      {template.content.split(/(\{\{[^}]+\}\})/).map((part, index) =>
                        part.startsWith("{{") && part.endsWith("}}") ? (
                          <Badge key={index} variant="secondary" className="mx-1">
                            {part}
                          </Badge>
                        ) : (
                          <span key={index}>{part}</span>
                        ),
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </AppLayout>
  )
}
