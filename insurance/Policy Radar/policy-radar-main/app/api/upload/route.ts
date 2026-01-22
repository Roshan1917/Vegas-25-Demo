import { NextRequest, NextResponse } from 'next/server'
import { writeFile, mkdir } from 'fs/promises'
import { join } from 'path'
import { config } from '@/config'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const files = formData.getAll('files') as File[]
    
    if (!files || files.length === 0) {
      return NextResponse.json({ error: 'No files uploaded' }, { status: 400 })
    }

    // Create upload directory if it doesn't exist
    await mkdir(config.storage.uploadDir, { recursive: true })

    const uploadedFiles = []
    
    for (const file of files) {
      const bytes = await file.arrayBuffer()
      const buffer = Buffer.from(bytes)
      
      const fileName = `${Date.now()}-${file.name}`
      const filePath = join(config.storage.uploadDir, fileName)
      
      await writeFile(filePath, buffer)
      
      uploadedFiles.push({
        name: file.name,
        fileName: fileName,
        size: file.size,
        type: file.type,
        path: filePath
      })
    }

    return NextResponse.json({ 
      success: true, 
      files: uploadedFiles 
    })
  } catch (error) {
    console.error('Upload error:', error)
    return NextResponse.json({ error: 'Upload failed' }, { status: 500 })
  }
}
