"use client"

import { useState } from "react"
import { AppLayout } from "@/components/layout/app-layout"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Clock, Mail, MessageCircle, Phone, FileText } from "lucide-react"
import Link from "next/link"

const tickets = [
  {
    id: "1421",
    channel: "Email",
    channelIcon: Mail,
    intent: "Tracking",
    message: "Where is BOL 009873? Need ETA + milestones.",
    entities: ["BOL 009873"],
    sla: "1h",
    slaColor: "bg-red-500",
    status: "Open",
  },
  {
    id: "1422",
    channel: "Chat",
    channelIcon: MessageCircle,
    intent: "Quote",
    message: "2 pallets, Dallas→Phoenix, class 70, liftgate delivery.",
    entities: ["Dallas", "Phoenix", "Class 70"],
    sla: "30m",
    slaColor: "bg-red-500",
    status: "Open",
  },
  {
    id: "1423",
    channel: "Voice",
    channelIcon: Phone,
    intent: "Billing",
    message: "Why detention on PRO 445221? Send POD.",
    entities: ["PRO 445221"],
    sla: "2h",
    slaColor: "bg-yellow-500",
    status: "Pending",
  },
  {
    id: "1424",
    channel: "Email",
    channelIcon: Mail,
    intent: "Documents",
    message: "Invoice copy for BOL 010122.",
    entities: ["BOL 010122"],
    sla: "4h",
    slaColor: "bg-green-500",
    status: "Open",
  },
]

const tips = [
  "Use filters to triage by intent and SLA.",
  "Entities (BOL/PRO) are parsed for you.",
  "Open a ticket to see a drafted reply with live TMS data.",
]

export default function InboxPage() {
  const [intentFilter, setIntentFilter] = useState("All")
  const [channelFilter, setChannelFilter] = useState("All")
  const [statusFilter, setStatusFilter] = useState("All")

  const filteredTickets = tickets.filter((ticket) => {
    if (intentFilter !== "All" && ticket.intent !== intentFilter) return false
    if (channelFilter !== "All" && ticket.channel !== channelFilter) return false
    if (statusFilter !== "All" && ticket.status !== statusFilter) return false
    return true
  })

  return (
    <AppLayout tips={tips}>
      <div className="space-y-6 px-6 bg-white py-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Inbox &amp; Triage</h1>
          <p className="text-gray-600 mt-1">Manage incoming customer requests across all channels</p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-gray-700">Intent:</label>
            <Select value={intentFilter} onValueChange={setIntentFilter}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All</SelectItem>
                <SelectItem value="Tracking">Tracking</SelectItem>
                <SelectItem value="Quote">Quote</SelectItem>
                <SelectItem value="Billing">Billing</SelectItem>
                <SelectItem value="Claims">Claims</SelectItem>
                <SelectItem value="Appointments">Appointments</SelectItem>
                <SelectItem value="Documents">Documents</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-gray-700">Channel:</label>
            <Select value={channelFilter} onValueChange={setChannelFilter}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All</SelectItem>
                <SelectItem value="Email">Email</SelectItem>
                <SelectItem value="Chat">Chat</SelectItem>
                <SelectItem value="Voice">Voice</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-gray-700">Status:</label>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All</SelectItem>
                <SelectItem value="Open">Open</SelectItem>
                <SelectItem value="Pending">Pending</SelectItem>
                <SelectItem value="Resolved">Resolved</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Ticket List */}
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <div className="divide-y divide-gray-200">
            {filteredTickets.map((ticket) => {
              const ChannelIcon = ticket.channelIcon
              return (
                <Link
                  key={ticket.id}
                  href={`/ticket/${ticket.id}`}
                  className="block hover:bg-gray-50 transition-colors"
                >
                  <div className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3 flex-1">
                        {/* SLA Dot */}
                        <div className={`w-3 h-3 rounded-full ${ticket.slaColor} mt-1 flex-shrink-0`} />

                        {/* Ticket Info */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="font-medium text-gray-900">#{ticket.id}</span>
                            <Badge variant="outline" className="flex items-center gap-1">
                              <ChannelIcon className="w-3 h-3" />
                              {ticket.channel}
                            </Badge>
                            <Badge variant="secondary">{ticket.intent}</Badge>
                          </div>

                          <p className="text-gray-700 text-sm mb-2">{ticket.message}</p>

                          {/* Entities */}
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-xs text-gray-500">Entities:</span>
                            {ticket.entities.map((entity, index) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                {entity}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Right side info */}
                      <div className="flex flex-col items-end gap-2 ml-4">
                        <div className="flex items-center gap-1 text-sm text-gray-500">
                          <Clock className="w-4 h-4" />
                          SLA {ticket.sla}
                        </div>
                        <Badge
                          variant={
                            ticket.status === "Open" ? "default" : ticket.status === "Pending" ? "secondary" : "outline"
                          }
                        >
                          {ticket.status}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>

        {filteredTickets.length === 0 && (
          <div className="text-center py-12">
            <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">No tickets match the current filters</p>
          </div>
        )}
      </div>
    </AppLayout>
  )
}
