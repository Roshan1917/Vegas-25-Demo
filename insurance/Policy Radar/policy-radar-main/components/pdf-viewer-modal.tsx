"use client"

import { Button } from "@/components/ui/button"
import { Download, X, Maximize2 } from "lucide-react"

interface PDFViewerModalProps {
  isOpen: boolean
  onClose: () => void
  pdfPath: string
  title: string
}

export function PDFViewerModal({ isOpen, onClose, pdfPath, title }: PDFViewerModalProps) {
  if (!isOpen) return null

  const handleDownload = () => {
    const link = document.createElement('a')
    link.href = pdfPath
    link.download = title
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handleFullscreen = () => {
    window.open(pdfPath, '_blank')
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-[95vw] h-[95vh] flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b bg-gray-50 rounded-t-lg">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <h2 className="text-lg font-semibold ml-4">{title}</h2>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={handleDownload}>
              <Download className="w-4 h-4 mr-1" />
              Download
            </Button>
            <Button variant="outline" size="sm" onClick={handleFullscreen}>
              <Maximize2 className="w-4 h-4 mr-1" />
              Fullscreen
            </Button>
            <Button variant="outline" size="sm" onClick={onClose}>
              <X className="w-4 h-4 mr-1" />
              Close
            </Button>
          </div>
        </div>
        
        {/* PDF Viewer */}
        <div className="flex-1 p-4 bg-gray-100">
          <div className="w-full h-full border rounded-lg overflow-hidden bg-white shadow-inner">
            <iframe 
              src={`${pdfPath}#toolbar=1&navpanes=1&scrollbar=1&view=FitH`}
              className="w-full h-full"
              title={title}
              style={{ border: 'none' }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
