"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FileText, ExternalLink } from "lucide-react"

interface DocumentCardProps {
  title: string
  filename: string
  status: 'Reviewed' | 'Pending' | 'Error'
  onClick: () => void
}

export function DocumentCard({ title, filename, status, onClick }: DocumentCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Reviewed': 
        return 'bg-green-100 text-green-800 border-green-200'
      case 'Pending': 
        return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'Error': 
        return 'bg-red-100 text-red-800 border-red-200'
      default: 
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  return (
    <Card 
      className="p-4 cursor-pointer hover:shadow-md transition-all duration-200 border-2 hover:border-blue-300 hover:scale-105"
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-3">
        <FileText className="w-8 h-8 text-blue-600" />
        <Badge className={`${getStatusColor(status)} text-xs`}>{status}</Badge>
      </div>
      <h3 className="font-semibold text-sm mb-1 text-gray-900">{title}</h3>
      <p className="text-xs text-gray-600 mb-3 font-mono">{filename}</p>
      <div className="flex items-center text-xs text-blue-600 font-medium">
        <ExternalLink className="w-3 h-3 mr-1" />
        Click to view
      </div>
    </Card>
  )
}
