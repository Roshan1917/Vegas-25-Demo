import { NextRequest, NextResponse } from 'next/server'
import { PDFProcessor } from '@/lib/pdf-processor'

export async function POST(request: NextRequest) {
  try {
    const { filePath } = await request.json()
    
    if (!filePath) {
      return NextResponse.json({ error: 'File path required' }, { status: 400 })
    }

    // Extract text from PDF using the improved PDF processor
    const extractedText = await PDFProcessor.extractTextFromPDF(filePath)
    
    if (!extractedText) {
      return NextResponse.json({ error: 'Failed to extract text' }, { status: 500 })
    }

    return NextResponse.json({ 
      success: true, 
      extractedText,
      fileName: filePath.split('/').pop() || filePath.split('\\').pop()
    })
  } catch (error) {
    console.error('Extraction error:', error)
    return NextResponse.json({ 
      error: 'Text extraction failed. The document may be corrupted or in an unsupported format.',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}
