"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Mail, Phone, MessageCircle, FileText, CheckCircle, ArrowRight, Play, Pause, Zap } from "lucide-react"

interface FNOLIntakeStepProps {
  claimData: any
  setClaimData: (data: any) => void
  onComplete: () => void
  onNext: () => void
}

export function FNOLIntakeStep({ claimData, setClaimData, onComplete, onNext }: FNOLIntakeStepProps) {
  // Default to "manual" now
  const [activeTab, setActiveTab] = useState("manual")
  const [selectedEmail, setSelectedEmail] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [extractedFromChannel, setExtractedFromChannel] = useState(null)
  const [isExtracting, setIsExtracting] = useState(false)

  // Email inbox data with complete document sets
  const emailInbox = [
    {
      id: 1,
      from: "sarah.johnson@email.com",
      subject: "Car Accident - Need to File Claim",
      date: "2024-03-12 14:30",
      preview: "Hi, I was involved in a car accident this morning...",
      body: `Dear Insurance Team,

I was involved in a car accident this morning at around 2:30 PM at the intersection of Highway 101 and Main Street in San Jose, CA.

Details:
- My name is Sarah Johnson
- Policy Number: POL-789456
- The other driver ran a red light and hit my 2020 Toyota Camry
- License plate: 9DEF456
- No injuries, but significant damage to my front bumper and hood
- Police report filed, report number: TR-2024-031247

I have photos of the damage and the police report. I also went to the hospital for a precautionary check-up and got a repair estimate from AutoCraft Collision Center.

Thank you,
Sarah Johnson
Phone: (555) 123-4567`,
      attachments: [
        { name: "damage_photos.zip", size: "3.2 MB", type: "images" },
        { name: "police_report.pdf", size: "1.1 MB", type: "pdf" },
        { name: "medical_records.pdf", size: "650 KB", type: "pdf" },
        { name: "repair_estimate.pdf", size: "890 KB", type: "pdf" },
      ],
      documents: [
        {
          id: 1,
          name: "Police Report",
          type: "PDF",
          pages: 3,
          status: "processed",
          content: {
            title: "TRAFFIC COLLISION REPORT",
            reportNumber: "TR-2024-031247",
            date: "March 12, 2024",
            time: "2:30 PM",
            location: "Highway 101 & Main St, San Jose, CA",
            officer: "Officer Martinez, Badge #4521",
            summary:
              "Two-vehicle collision at controlled intersection. Vehicle 1 (Johnson) proceeding north on Highway 101, Vehicle 2 (Smith) failed to yield on left turn from Main St.",
            parties: [
              { name: "Sarah Johnson", vehicle: "2020 Toyota Camry", license: "9DEF456" },
              { name: "Robert Smith", vehicle: "2021 Honda Civic", license: "7XYZ789" },
            ],
            violations: "Vehicle 2 - Failure to yield right of way (CVC 21801)",
            damages: "Moderate damage to both vehicles, no injuries reported",
          },
        },
        {
          id: 2,
          name: "Repair Estimate",
          type: "PDF",
          pages: 2,
          status: "processed",
          content: {
            title: "VEHICLE DAMAGE ESTIMATE",
            shopName: "AutoCraft Collision Center",
            estimateNumber: "EST-2024-5678",
            vehicle: "2020 Toyota Camry LE",
            vin: "4T1BF1FK5LU123456",
            mileage: "32,450",
            damages: [
              { item: "Front bumper replacement", cost: "$1,450.00" },
              { item: "Hood repair & paint", cost: "$950.00" },
              { item: "Headlight assembly (left)", cost: "$420.00" },
              { item: "Paint & refinish (3 panels)", cost: "$1,100.00" },
              { item: "Labor (14 hours @ $85/hr)", cost: "$1,190.00" },
            ],
            subtotal: "$5,110.00",
            tax: "$408.80",
            total: "$5,518.80",
            note: "Estimate includes OEM parts and factory paint match",
          },
        },
        {
          id: 3,
          name: "Vehicle Photos",
          type: "Images",
          pages: 6,
          status: "processed",
          content: {
            title: "DAMAGE DOCUMENTATION - SARAH JOHNSON",
            photos: [
              {
                name: "Front Impact",
                description: "Primary impact zone showing bumper and hood damage",
                image: "/car-front-damage.png",
              },
              { name: "Driver Side", description: "Left side panel damage minimal", image: "/car-side-damage.png" },
              {
                name: "Interior View",
                description: "No airbag deployment, minimal interior damage",
                image: "/modern-car-interior.png",
              },
              {
                name: "Rear View",
                description: "No rear-end damage visible",
                image: "/placeholder.svg?height=200&width=300&text=Rear+View",
              },
              {
                name: "Other Vehicle",
                description: "Damage to other driver's vehicle",
                image: "/placeholder.svg?height=200&width=300&text=Other+Car",
              },
              {
                name: "Accident Scene",
                description: "Overview of accident location",
                image: "/placeholder.svg?height=200&width=300&text=Scene",
              },
            ],
          },
        },
        {
          id: 4,
          name: "Medical Records",
          type: "PDF",
          pages: 3,
          status: "processed",
          content: {
            title: "EMERGENCY DEPARTMENT VISIT",
            hospital: "San Jose General Hospital",
            patient: "Sarah Johnson",
            date: "March 12, 2024",
            chiefComplaint: "Motor vehicle accident - precautionary evaluation",
            examination: "Patient alert and oriented, no visible injuries, vital signs stable",
            diagnosis: "No acute injuries identified, mild neck strain",
            disposition: "Discharged home with instructions for follow-up if symptoms develop",
            treatment: "Observation, pain medication prescribed",
          },
        },
      ],
    },
    {
      id: 2,
      from: "mike.chen@email.com",
      subject: "Property Damage Claim - Water Leak",
      date: "2024-03-12 11:15",
      preview: "My basement flooded due to a burst pipe...",
      body: `Hello,

I need to file a property damage claim. My basement flooded yesterday due to a burst pipe in the main water line.

Details:
- Policyholder: Mike Chen
- Policy: POL-654321
- Property Address: 123 Oak Street, San Jose, CA 95110
- Date of Loss: March 11, 2024
- Estimated damage: $15,000-20,000
- Affected areas: Basement, furnace room, storage area

I've attached photos of the damage, the plumber's report, and a preliminary estimate from a restoration company.

Best regards,
Mike Chen`,
      attachments: [
        { name: "flood_damage_photos.zip", size: "4.8 MB", type: "images" },
        { name: "plumber_report.pdf", size: "720 KB", type: "pdf" },
        { name: "restoration_estimate.pdf", size: "1.2 MB", type: "pdf" },
        { name: "property_photos.zip", size: "2.1 MB", type: "images" },
      ],
      documents: [
        {
          id: 1,
          name: "Plumber Report",
          type: "PDF",
          pages: 2,
          status: "processed",
          content: {
            title: "PLUMBING INSPECTION REPORT",
            reportNumber: "PLB-2024-0892",
            date: "March 11, 2024",
            inspector: "ABC Plumbing Services - License #PL-4567",
            property: "123 Oak Street, San Jose, CA 95110",
            summary:
              "Main water line burst due to age and corrosion. Pipe installed in 1985, exceeded expected lifespan.",
            findings:
              "6-inch section of main line completely severed, causing significant water damage to basement area",
            recommendation: "Complete replacement of main water line, immediate water damage restoration required",
            cause: "Normal wear and tear, pipe age exceeded manufacturer specifications",
          },
        },
        {
          id: 2,
          name: "Restoration Estimate",
          type: "PDF",
          pages: 3,
          status: "processed",
          content: {
            title: "WATER DAMAGE RESTORATION ESTIMATE",
            company: "DryTech Restoration Services",
            estimateNumber: "DT-2024-1156",
            property: "123 Oak Street, San Jose, CA 95110",
            damages: [
              { item: "Water extraction (2,500 sq ft)", cost: "$3,200.00" },
              { item: "Dehumidification (7 days)", cost: "$2,100.00" },
              { item: "Drywall replacement (800 sq ft)", cost: "$4,800.00" },
              { item: "Flooring replacement (carpet)", cost: "$3,500.00" },
              { item: "Furnace cleaning & inspection", cost: "$850.00" },
              { item: "Mold prevention treatment", cost: "$1,200.00" },
            ],
            subtotal: "$15,650.00",
            tax: "$1,252.00",
            total: "$16,902.00",
            note: "Estimate assumes no structural damage to foundation",
          },
        },
        {
          id: 3,
          name: "Property Photos",
          type: "Images",
          pages: 8,
          status: "processed",
          content: {
            title: "FLOOD DAMAGE DOCUMENTATION - MIKE CHEN",
            photos: [
              {
                name: "Basement Flooding",
                description: "Standing water in basement area",
                image: "/placeholder.svg?height=200&width=300&text=Flooded+Basement",
              },
              {
                name: "Burst Pipe",
                description: "Main water line break location",
                image: "/placeholder.svg?height=200&width=300&text=Burst+Pipe",
              },
              {
                name: "Damaged Drywall",
                description: "Water damage to basement walls",
                image: "/placeholder.svg?height=200&width=300&text=Wall+Damage",
              },
              {
                name: "Furnace Area",
                description: "Water damage around furnace",
                image: "/placeholder.svg?height=200&width=300&text=Furnace+Damage",
              },
              {
                name: "Storage Area",
                description: "Damaged personal belongings",
                image: "/placeholder.svg?height=200&width=300&text=Storage+Damage",
              },
              {
                name: "Carpet Damage",
                description: "Waterlogged basement carpet",
                image: "/placeholder.svg?height=200&width=300&text=Carpet+Damage",
              },
              {
                name: "Before Photos",
                description: "Basement condition before flood",
                image: "/placeholder.svg?height=200&width=300&text=Before",
              },
              {
                name: "Water Meter",
                description: "Water meter readings during incident",
                image: "/placeholder.svg?height=200&width=300&text=Water+Meter",
              },
            ],
          },
        },
      ],
    },
  ]

  // Voice call data
  const voiceData = {
    duration: "4:32",
    transcript: `[00:00] Hello, this is John Anderson calling about a car accident I was in today.

[00:15] My policy number is POL-123789. The accident happened around 2:30 PM on Highway 101.

[00:28] I was driving north when another car ran a red light and hit me on the driver's side.

[00:45] The other driver was Robert Smith, driving a blue Toyota Camry, license plate 7XYZ789.

[01:12] There's moderate damage to my left side doors and mirror. No injuries thankfully.

[01:28] The police came and filed a report. Officer Martinez, badge number 4521.

[01:45] I have photos of the damage and the other car. Can I email those to you?

[02:00] My contact number is 555-987-6543. When can I expect someone to contact me?

[02:15] I'll need a rental car while mine is being repaired. Is that covered?

[02:30] Thank you for your help. I'll wait for your call back.`,
    documents: [
      {
        id: 1,
        name: "Call Recording",
        type: "Audio",
        pages: 1,
        status: "processed",
        content: {
          title: "VOICE CALL TRANSCRIPT - JOHN ANDERSON",
          duration: "4:32",
          transcript: "Full transcript available above",
        },
      },
    ],
  }

  // Chat conversation data
  const chatData = [
    { sender: "ai", message: "Hello! I'm here to help you file your insurance claim. What happened?" },
    { sender: "user", message: "Hi, I had a slip and fall accident at work today" },
    { sender: "ai", message: "I'm sorry to hear that. Can you provide your policy number?" },
    { sender: "user", message: "It's POL-456123" },
    { sender: "ai", message: "Thank you. Can you tell me more details about what happened?" },
    {
      sender: "user",
      message: "I was walking in the warehouse when I slipped on a wet floor. There was no warning sign",
    },
    { sender: "ai", message: "What's your name and when did this happen?" },
    {
      sender: "user",
      message: "Lisa Rodriguez, it happened today around 10:30 AM at ABC Manufacturing, 456 Industrial Blvd",
    },
    { sender: "ai", message: "Did you seek medical attention?" },
    { sender: "user", message: "Yes, I went to urgent care. I have a sprained ankle and some bruising" },
    { sender: "ai", message: "Do you have any photos or medical records?" },
    { sender: "user", message: "I have photos of the wet floor and my medical report. Let me upload them." },
  ]

  const chatDocuments = [
    {
      id: 1,
      name: "Chat Transcript",
      type: "Text",
      pages: 1,
      status: "processed",
      content: {
        title: "CHAT CONVERSATION - LISA RODRIGUEZ",
        messages: chatData,
      },
    },
    {
      id: 2,
      name: "Incident Photos",
      type: "Images",
      pages: 3,
      status: "processed",
      content: {
        title: "WORKPLACE INCIDENT PHOTOS - LISA RODRIGUEZ",
        photos: [
          {
            name: "Wet Floor",
            description: "Slippery area with no warning signs",
            image: "/placeholder.svg?height=200&width=300&text=Wet+Floor",
          },
          {
            name: "Injury Site",
            description: "Location where slip occurred",
            image: "/placeholder.svg?height=200&width=300&text=Incident+Location",
          },
          {
            name: "Medical Report",
            description: "Urgent care documentation",
            image: "/placeholder.svg?height=200&width=300&text=Medical+Report",
          },
        ],
      },
    },
  ]

  // Manual form data (pre-filled)
  const [formData, setFormData] = useState({
    insuredName: "David Kim",
    policyNumber: claimData.policyId,
    lossType: "comprehensive",
    lossDate: "2024-03-11",
    lossTime: "23:45",
    location: "789 Residential Ave, San Jose, CA",
    description:
      "Vehicle vandalized overnight. Windows broken, paint scratched, tires slashed. Discovered damage this morning when going to work.",
  })

  const manualDocuments = [
    {
      id: 1,
      name: "Police Report",
      type: "PDF",
      pages: 2,
      status: "processed",
      content: {
        title: "VANDALISM REPORT",
        reportNumber: "VD-2024-0445",
        date: "March 12, 2024",
        officer: "Officer Johnson, Badge #3892",
        victim: "David Kim",
        location: "789 Residential Ave, San Jose, CA",
        summary: "Vehicle vandalism reported. Multiple windows broken, paint scratched, tires slashed.",
        evidence: "Photos taken, no witnesses identified",
        status: "Under investigation",
      },
    },
    {
      id: 2,
      name: "Vandalism Photos",
      type: "Images",
      pages: 5,
      status: "processed",
      content: {
        title: "VANDALISM DAMAGE PHOTOS - DAVID KIM",
        photos: [
          {
            name: "Broken Windows",
            description: "Driver and passenger side windows smashed",
            image: "/placeholder.svg?height=200&width=300&text=Broken+Windows",
          },
          {
            name: "Paint Damage",
            description: "Deep scratches along vehicle sides",
            image: "/placeholder.svg?height=200&width=300&text=Paint+Scratches",
          },
          {
            name: "Tire Damage",
            description: "All four tires slashed",
            image: "/placeholder.svg?height=200&width=300&text=Slashed+Tires",
          },
          {
            name: "Interior Damage",
            description: "Glass debris inside vehicle",
            image: "/placeholder.svg?height=200&width=300&text=Interior+Glass",
          },
          {
            name: "Overall View",
            description: "Complete vehicle damage overview",
            image: "/placeholder.svg?height=200&width=300&text=Overall+Damage",
          },
        ],
      },
    },
    {
      id: 3,
      name: "Repair Estimate",
      type: "PDF",
      pages: 2,
      status: "processed",
      content: {
        title: "VANDALISM REPAIR ESTIMATE",
        shopName: "Kim's Auto Glass & Body",
        estimateNumber: "KAG-2024-0892",
        vehicle: "2019 Honda Civic",
        damages: [
          { item: "Window replacement (4 windows)", cost: "$1,200.00" },
          { item: "Paint repair & touch-up", cost: "$2,800.00" },
          { item: "Tire replacement (4 tires)", cost: "$800.00" },
          { item: "Interior cleaning", cost: "$300.00" },
          { item: "Labor (12 hours @ $90/hr)", cost: "$1,080.00" },
        ],
        subtotal: "$6,180.00",
        tax: "$494.40",
        total: "$6,674.40",
      },
    },
  ]

  const handleEmailSelect = (email) => {
    setSelectedEmail(email)
  }

  const handleExtractFromEmail = async () => {
    if (selectedEmail) {
      setIsExtracting(true)
      // Simulate AI processing time
      await new Promise((resolve) => setTimeout(resolve, 2000))

      const extractedData = {
        channel: "email",
        insuredName: selectedEmail.id === 1 ? "Sarah Johnson" : "Mike Chen",
        policyNumber: selectedEmail.id === 1 ? "POL-789456" : "POL-654321",
        lossType: selectedEmail.id === 1 ? "collision" : "property",
        lossDate: selectedEmail.id === 1 ? "2024-03-12" : "2024-03-11",
        lossTime: selectedEmail.id === 1 ? "14:30" : "unknown",
        location: selectedEmail.id === 1 ? "Highway 101 & Main St, San Jose, CA" : "123 Oak Street, San Jose, CA",
        description:
          selectedEmail.id === 1
            ? "Other driver ran red light, collision at intersection"
            : "Basement flooding due to burst pipe",
        documents: selectedEmail.documents,
        attachments: selectedEmail.attachments,
      }
      setExtractedFromChannel(extractedData)
      setIsExtracting(false)
    }
  }

  const handleExtractFromVoice = async () => {
    setIsExtracting(true)
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const extractedData = {
      channel: "voice",
      insuredName: "John Anderson",
      policyNumber: "POL-123789",
      lossType: "collision",
      lossDate: "2024-03-12",
      lossTime: "14:30",
      location: "Highway 101, San Jose, CA",
      description: "Other driver ran red light, struck insured vehicle on driver's side",
      documents: voiceData.documents,
      attachments: [{ name: "call_recording.mp3", size: "2.1 MB", type: "audio" }],
    }
    setExtractedFromChannel(extractedData)
    setIsExtracting(false)
  }

  const handleExtractFromChat = async () => {
    setIsExtracting(true)
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const extractedData = {
      channel: "chat",
      insuredName: "Lisa Rodriguez",
      policyNumber: "POL-456123",
      lossType: "workers-comp",
      lossDate: "2024-03-12",
      lossTime: "10:30",
      location: "ABC Manufacturing, 456 Industrial Blvd",
      description: "Slip and fall on wet floor in warehouse, no warning signs posted",
      documents: chatDocuments,
      attachments: [
        { name: "chat_transcript.txt", size: "12 KB", type: "text" },
        { name: "incident_photos.zip", size: "1.8 MB", type: "images" },
      ],
    }
    setExtractedFromChannel(extractedData)
    setIsExtracting(false)
  }

  const handleManualSubmit = async () => {
    setIsExtracting(true)
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const extractedData = {
      channel: "manual",
      ...formData,
      documents: manualDocuments,
      attachments: [
        { name: "vandalism_photos.zip", size: "5.2 MB", type: "images" },
        { name: "police_report.pdf", size: "756 KB", type: "pdf" },
        { name: "repair_estimate.pdf", size: "890 KB", type: "pdf" },
      ],
    }
    setExtractedFromChannel(extractedData)
    setIsExtracting(false)
  }

  const handleValidateAndContinue = () => {
    if (extractedFromChannel) {
      // Generate claim ID only now
      const claimId = `CLM-${new Date().getFullYear().toString().slice(-2)}${(new Date().getMonth() + 1)
        .toString()
        .padStart(2, "0")}${Math.floor(Math.random() * 9999)
        .toString()
        .padStart(4, "0")}`

      setClaimData({
        ...claimData,
        claimId,
        fnolData: extractedFromChannel,
        domain:
          extractedFromChannel.lossType === "workers-comp"
            ? "workers-comp"
            : extractedFromChannel.lossType === "property"
              ? "property"
              : "auto",
      })
      onComplete()
      onNext()
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">FNOL Intake (Omnichannel)</h2>
        <p className="text-slate-600 mt-1">First Notice of Loss - Capture claim details through multiple channels</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Intake Form */}
        <div className="lg:col-span-2">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-4">
              {/* NEW ORDER: Manual, Email, Chat, Voice */}
              <TabsTrigger value="manual" className="flex items-center gap-2">
                <FileText className="w-4 h-4" />
                Manual
              </TabsTrigger>
              <TabsTrigger value="email" className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Email
              </TabsTrigger>
              <TabsTrigger value="chat" className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4" />
                Chat
              </TabsTrigger>
              <TabsTrigger value="voice" className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                Voice
              </TabsTrigger>
            </TabsList>

            {/* NEW CONTENT ORDER: manual, email, chat, voice */}
            <TabsContent value="manual" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Manual FNOL Form</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="insuredName">Insured Name *</Label>
                      <Input
                        id="insuredName"
                        value={formData.insuredName}
                        onChange={(e) => setFormData({ ...formData, insuredName: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label htmlFor="policyNumber">Policy Number *</Label>
                      <Input
                        id="policyNumber"
                        value={formData.policyNumber}
                        onChange={(e) => setFormData({ ...formData, policyNumber: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="lossType">Loss Type *</Label>
                      <Select
                        value={formData.lossType}
                        onValueChange={(value) => setFormData({ ...formData, lossType: value })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="collision">Collision</SelectItem>
                          <SelectItem value="comprehensive">Comprehensive</SelectItem>
                          <SelectItem value="liability">Liability</SelectItem>
                          <SelectItem value="property">Property</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="lossDate">Loss Date *</Label>
                      <Input
                        id="lossDate"
                        type="date"
                        value={formData.lossDate}
                        onChange={(e) => setFormData({ ...formData, lossDate: e.target.value })}
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="location">Loss Location *</Label>
                    <Input
                      id="location"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    />
                  </div>

                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      rows={4}
                    />
                  </div>

                  <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                    <div className="font-medium text-sm text-green-900 mb-2">✓ Documents Uploaded</div>
                    <div className="space-y-1 text-xs text-green-700">
                      <div>• vandalism_photos.zip (5.2 MB) - Processed</div>
                      <div>• police_report.pdf (756 KB) - Processed</div>
                      <div>• repair_estimate.pdf (890 KB) - Processed</div>
                    </div>
                  </div>

                  <Button onClick={handleManualSubmit} className="w-full">
                    Submit Manual Entry
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="email" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Mail className="w-5 h-5" />
                    Email Inbox
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {!selectedEmail ? (
                    <div className="space-y-3">
                      {emailInbox.map((email) => (
                        <div
                          key={email.id}
                          onClick={() => handleEmailSelect(email)}
                          className="p-4 border rounded-lg cursor-pointer hover:bg-slate-50 transition-colors"
                        >
                          <div className="flex items-start justify-between mb-2">
                            <div className="font-medium text-sm">{email.from}</div>
                            <div className="text-xs text-slate-500">{email.date}</div>
                          </div>
                          <div className="font-medium text-sm mb-1">{email.subject}</div>
                          <div className="text-sm text-slate-600">{email.preview}</div>
                          <div className="flex items-center gap-2 mt-2">
                            <Badge variant="outline" className="text-xs">
                              {email.attachments.length} attachments
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <Button variant="ghost" onClick={() => setSelectedEmail(null)}>
                          ← Back to Inbox
                        </Button>
                        <Button onClick={handleExtractFromEmail} className="bg-blue-600 hover:bg-blue-700">
                          <Zap className="w-4 h-4 mr-2" />
                          Extract Using AI
                        </Button>
                      </div>

                      <div className="border rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <div className="font-medium">{selectedEmail.subject}</div>
                            <div className="text-sm text-slate-600">From: {selectedEmail.from}</div>
                            <div className="text-xs text-slate-500">{selectedEmail.date}</div>
                          </div>
                        </div>

                        <div className="whitespace-pre-wrap text-sm mb-4">{selectedEmail.body}</div>

                        <div className="border-t pt-3">
                          <div className="text-sm font-medium mb-2">Attachments:</div>
                          {selectedEmail.attachments.map((attachment, idx) => (
                            <div key={idx} className="flex items-center gap-2 p-2 bg-slate-50 rounded mb-2">
                              <FileText className="w-4 h-4" />
                              <span className="text-sm">{attachment.name}</span>
                              <span className="text-xs text-slate-500">({attachment.size})</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="chat" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <MessageCircle className="w-5 h-5" />
                      Chat Conversation
                    </div>
                    <Button onClick={handleExtractFromChat} className="bg-blue-600 hover:bg-blue-700">
                      <Zap className="w-4 h-4 mr-2" />
                      Extract Using AI
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-slate-50 rounded-lg p-4 h-80 overflow-y-auto space-y-3">
                    {chatData.map((msg, idx) => (
                      <div key={idx} className={`flex gap-3 ${msg.sender === "user" ? "justify-end" : ""}`}>
                        {msg.sender === "ai" && (
                          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm">
                            AI
                          </div>
                        )}
                        <div
                          className={`p-3 rounded-lg shadow-sm max-w-xs ${
                            msg.sender === "ai" ? "bg-white" : "bg-blue-500 text-white"
                          }`}
                        >
                          <p className="text-sm">{msg.message}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="voice" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Phone className="w-5 h-5" />
                    Voice Call Recording
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Button variant="outline" size="sm" onClick={() => setIsPlaying(!isPlaying)}>
                        {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                      </Button>
                      <div>
                        <div className="font-medium text-sm">Incoming Call Recording</div>
                        <div className="text-xs text-slate-600">Duration: {voiceData.duration}</div>
                      </div>
                    </div>
                    <Button onClick={handleExtractFromVoice} className="bg-blue-600 hover:bg-blue-700">
                      <Zap className="w-4 h-4 mr-2" />
                      Extract Using AI
                    </Button>
                  </div>

                  <div className="border rounded-lg p-4">
                    <h4 className="font-medium text-sm mb-3">AI Transcription:</h4>
                    <div className="bg-slate-50 p-3 rounded text-sm whitespace-pre-line max-h-64 overflow-y-auto">
                      {voiceData.transcript}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* AI Extraction Panel */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                AI Extraction Results
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {isExtracting ? (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
                  <div className="text-blue-600 font-medium">AI Processing...</div>
                  <div className="text-sm text-slate-600">Extracting entities and analyzing content</div>
                </div>
              ) : extractedFromChannel ? (
                <div className="space-y-3">
                  <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                    <div className="font-medium text-sm text-green-900">✓ Extraction Complete</div>
                    <div className="text-xs text-green-700">Source: {extractedFromChannel.channel}</div>
                  </div>

                  {Object.entries(extractedFromChannel)
                    .filter(([key]) => !["channel", "documents", "attachments"].includes(key))
                    .map(([key, value]) => (
                      <div key={key} className="p-3 bg-slate-50 rounded-lg">
                        <div className="font-medium text-sm capitalize">{key.replace(/([A-Z])/g, " $1")}</div>
                        <div className="text-sm text-slate-700">{value}</div>
                      </div>
                    ))}

                  {extractedFromChannel.attachments && (
                    <div className="space-y-2">
                      <div className="font-medium text-sm">Documents:</div>
                      {extractedFromChannel.attachments.map((doc, idx) => (
                        <div key={idx} className="flex items-center gap-2 p-2 bg-slate-50 rounded">
                          <FileText className="w-4 h-4" />
                          <span className="text-sm">{doc.name}</span>
                          <Badge variant="secondary" className="text-xs ml-auto">
                            Processed
                          </Badge>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="text-slate-400 mb-2">No data extracted yet</div>
                  <div className="text-sm text-slate-600">Select a channel and extract information</div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-between pt-6">
        <Button variant="outline">Save Draft</Button>
        <Button
          onClick={handleValidateAndContinue}
          disabled={!extractedFromChannel}
          className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700"
        >
          Validate & Continue
          <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
      </div>
    </div>
  )
}
