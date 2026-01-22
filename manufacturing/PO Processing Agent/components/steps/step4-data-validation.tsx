import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Check, AlertTriangle } from 'lucide-react'

interface Step4Props {
  onNext: () => void
}

export default function Step4DataValidation({ onNext }: Step4Props) {
  const validations = [
    { label: "Vendor name match", status: "success", icon: Check },
    { label: "Address verified", status: "success", icon: Check },
    { label: "Vendor Email Valid", status: "success", icon: Check },
    { label: "PO Date mismatch", status: "warning", icon: AlertTriangle },
    { label: "Item overlap detected", status: "success", icon: Check },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Data Validation</h1>
        <p className="text-gray-600">AI-powered validation of extracted data</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Validation Results</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {validations.map((validation, index) => {
              const Icon = validation.icon
              return (
                <div
                  key={index}
                  className={`flex items-center gap-3 p-3 rounded-lg ${
                    validation.status === 'success' 
                      ? 'bg-green-50 border border-green-200' 
                      : validation.status === 'warning'
                      ? 'bg-yellow-50 border border-yellow-200'
                      : 'bg-red-50 border border-red-200'
                  }`}
                >
                  <Icon className={`h-5 w-5 ${
                    validation.status === 'success' 
                      ? 'text-green-600' 
                      : validation.status === 'warning'
                      ? 'text-yellow-600'
                      : 'text-red-600'
                  }`} />
                  <span className={`font-medium ${
                    validation.status === 'success' 
                      ? 'text-green-800' 
                      : validation.status === 'warning'
                      ? 'text-yellow-800'
                      : 'text-red-800'
                  }`}>
                    {validation.label}
                  </span>
                  {validation.status === 'warning' && (
                    <span className="text-sm text-yellow-700 ml-auto">
                      Quote Date ≠ PO Date
                    </span>
                  )}
                </div>
              )
            })}
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <h3 className="font-medium text-blue-900 mb-2">Validation Summary</h3>
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">4</div>
                <div className="text-gray-600">Passed</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-600">1</div>
                <div className="text-gray-600">Warnings</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-600">0</div>
                <div className="text-gray-600">Errors</div>
              </div>
            </div>
          </div>

          <Button onClick={onNext} className="bg-green-600 hover:bg-green-700 mt-4">
            Continue to Next Step
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
