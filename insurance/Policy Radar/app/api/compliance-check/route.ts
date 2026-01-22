import { NextRequest, NextResponse } from 'next/server'
import { exec } from 'child_process'
import { promisify } from 'util'
import { writeFile, unlink } from 'fs/promises'
import { join } from 'path'

const execAsync = promisify(exec)

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Use data from request body, with fallback to hardcoded values
    const policyData = body.policy_data || {
      form_number: "CG 00 01 04 13",
      named_insured: "Acme Retail LLC (DBA: Acme Market)",
      effective_date: "September 1, 2024",
      property_deductible: 1000
    }
    
    const endorsementData = body.endorsement_data || {
      endorsements: ["CG 20 10 12 19"],
      named_insured: "Acme Market (DBA only)",
      effective_date: "August 15, 2024"
    }
    
    const sovData = body.sov_data || {
      uniform_deductible: 2500
    }
    
    // Check if this is a dynamic comparison request
    const isDynamicComparison = body.is_dynamic_comparison || false
    
    // Execute Python script with dynamic data
    const inputData = {
      policy_data: policyData,
      endorsement_data: endorsementData,
      sov_data: sovData
    }
    
    // console.log('Sending data to Python script:', JSON.stringify(inputData, null, 2))
    
    // Write data to temporary file to avoid command line issues
    const tempFile = join(process.cwd(), 'temp_compliance_data.json')
    await writeFile(tempFile, JSON.stringify(inputData))
    
    const { stdout, stderr } = await execAsync(`python lib/run_compliance_check.py "${tempFile}"`)
    
    // Clean up temp file
    try {
      await unlink(tempFile)
    } catch (error) {
      console.warn('Failed to delete temp file:', error)
    }
    
    if (stderr) {
      console.error('Python error:', stderr)
    }
    
    try {
      const result = JSON.parse(stdout)
      
      if (result.error) {
        console.error('Python execution error:', result.error)
        return NextResponse.json({ error: 'Compliance check failed: ' + result.error }, { status: 500 })
      }
      
      // Handle validation errors
      if (result.validation_errors && result.validation_errors.length > 0) {
        return NextResponse.json({
          success: false,
          validation_errors: result.validation_errors,
          error: 'Validation failed'
        }, { status: 400 })
      }
      
      // Store results in localStorage for dynamic updates
      if (isDynamicComparison) {
        // Store updated results for other pages to use
        const response = NextResponse.json({
          success: true,
          findings: result.findings,
          summary: result.summary,
          is_dynamic: true
        })
        
        // Add headers to indicate this is a dynamic update
        response.headers.set('X-Dynamic-Update', 'true')
        return response
      }
      
      return NextResponse.json({
        success: true,
        findings: result.findings,
        summary: result.summary
      })
    } catch (parseError) {
      console.error('JSON parse error:', parseError)
      console.error('Raw stdout:', stdout)
      return NextResponse.json({ error: 'Failed to parse compliance check results' }, { status: 500 })
    }
    
  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
