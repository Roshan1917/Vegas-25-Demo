"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Loader2, FileText, X } from "lucide-react"

interface PDFPreviewModalProps {
  isOpen: boolean
  onClose: () => void
  file: {
    name: string
    path: string
    type: string
  } | null
}

export function PDFPreviewModal({ isOpen, onClose, file }: PDFPreviewModalProps) {
  const [extractedText, setExtractedText] = useState<string>("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string>("")

  useEffect(() => {
    if (isOpen && file) {
      extractText()
    }
  }, [isOpen, file])

  const extractText = async () => {
    if (!file) return

    setIsLoading(true)
    setError("")
    setExtractedText("")

    try {
      const response = await fetch('/api/extract', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ filePath: file.path })
      })

      if (response.ok) {
        const result = await response.json()
        setExtractedText(result.extractedText || "No text could be extracted from this document.")
      } else {
        const errorData = await response.json()
        setError(errorData.error || "Failed to extract text from document")
      }
    } catch (err) {
      setError("Failed to process document. Please try again.")
      console.error('Extraction error:', err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleClose = () => {
    setExtractedText("")
    setError("")
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-4xl max-h-[80vh]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5" />
            {file?.name || "Document Preview"}
          </DialogTitle>
        </DialogHeader>

        <div className="flex-1 min-h-0">
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <div className="text-center">
                <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-blue-600" />
                <p className="text-gray-600">Extracting text from document...</p>
                <p className="text-sm text-gray-500 mt-2">This may take a few moments</p>
              </div>
            </div>
          ) : error ? (
            <div className="flex items-center justify-center py-12">
              <div className="text-center">
                <X className="w-8 h-8 mx-auto mb-4 text-red-500" />
                <p className="text-red-600 font-medium">Error processing document</p>
                <p className="text-gray-600 mt-2">{error}</p>
                <Button 
                  onClick={extractText} 
                  variant="outline" 
                  className="mt-4"
                >
                  Try Again
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-600">
                  {extractedText ? `Extracted ${extractedText.length} characters` : "No content available"}
                </p>
                <Button 
                  onClick={extractText} 
                  variant="outline" 
                  size="sm"
                >
                  Refresh
                </Button>
              </div>
              
              <ScrollArea className="h-96 w-full border rounded-lg p-4">
                <div className="whitespace-pre-wrap text-sm leading-relaxed">
                  {extractedText || "No text content available for this document."}
                </div>
              </ScrollArea>
            </div>
          )}
        </div>

        <div className="flex justify-end gap-2 pt-4 border-t">
          <Button variant="outline" onClick={handleClose}>
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
