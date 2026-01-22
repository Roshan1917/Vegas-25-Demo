"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Pencil, Check, X } from "lucide-react"
import { Card } from "@/components/ui/card"

interface EditableEntity {
  field: string
  value: string
  editable: boolean
  dataKey?: string
  type?: 'text' | 'number' | 'date'
}

interface EditableEntityCardProps {
  entity: EditableEntity
  index: number
  onSave: (index: number, newValue: string) => void
  onCancel: () => void
  validationErrors: { [key: string]: string }
}

export function EditableEntityCard({ 
  entity, 
  index, 
  onSave, 
  onCancel, 
  validationErrors 
}: EditableEntityCardProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editValue, setEditValue] = useState(entity.value)
  const [error, setError] = useState("")

  useEffect(() => {
    setEditValue(entity.value)
    setError("")
  }, [entity.value])

  const handleEdit = () => {
    setIsEditing(true)
    setEditValue(entity.value)
    setError("")
  }

  const handleSave = () => {
    // Validate based on field type
    const validationError = validateField(entity.field, editValue, entity.type)
    if (validationError) {
      setError(validationError)
      return
    }

    onSave(index, editValue)
    setIsEditing(false)
    setError("")
  }

  const handleCancel = () => {
    setEditValue(entity.value)
    setIsEditing(false)
    setError("")
    onCancel()
  }

  const validateField = (field: string, value: string, type?: string): string => {
    if (!value.trim()) {
      return "This field is required"
    }

    // Form number validation
    if (field.toLowerCase().includes('form') && field.toLowerCase().includes('number')) {
      const formPattern = /^(CG|CP)\s+\d{2}\s+\d{2}\s+\d{2}\s+\d{2}$/
      if (!formPattern.test(value)) {
        return "Form number must follow CG/CP pattern (e.g., CG 00 01 12 19)"
      }
    }

    // Date validation
    if (field.toLowerCase().includes('date') || type === 'date') {
      const dateFormats = [
        /^(January|February|March|April|May|June|July|August|September|October|November|December)\s+\d{1,2},\s+\d{4}$/,
        /^\d{1,2}\/\d{1,2}\/\d{4}$/,
        /^\d{4}-\d{2}-\d{2}$/,
        /^\d{1,2}-\d{1,2}-\d{4}$/
      ]
      
      const isValidDate = dateFormats.some(pattern => pattern.test(value))
      if (!isValidDate) {
        return "Date must be in valid format (e.g., September 1, 2024)"
      }
    }

    // Deductible validation
    if (field.toLowerCase().includes('deductible') || type === 'number') {
      const cleanValue = value.replace(/[$,]/g, '')
      if (isNaN(Number(cleanValue)) || Number(cleanValue) < 0) {
        return "Deductible must be a valid positive number"
      }
    }

    return ""
  }

  const getInputType = () => {
    if (entity.type === 'number' || entity.field.toLowerCase().includes('deductible')) {
      return 'number'
    }
    if (entity.type === 'date' || entity.field.toLowerCase().includes('date')) {
      return 'text'
    }
    return 'text'
  }

  const formatValue = (value: string) => {
    if (entity.field.toLowerCase().includes('deductible') && !value.startsWith('$')) {
      return `$${Number(value).toLocaleString()}`
    }
    return value
  }

  return (
    <Card className="p-3 border border-gray-200">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="text-sm font-medium text-gray-700 mb-1">
            {entity.field}
          </div>
          
          {isEditing ? (
            <div className="space-y-2">
              <Input
                type={getInputType()}
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
                className={`w-full ${error ? 'border-red-500' : ''}`}
                placeholder={`Enter ${entity.field.toLowerCase()}`}
              />
              {error && (
                <p className="text-sm text-red-600">{error}</p>
              )}
              {validationErrors[entity.dataKey || entity.field] && (
                <p className="text-sm text-red-600">
                  {validationErrors[entity.dataKey || entity.field]}
                </p>
              )}
              <div className="flex gap-2">
                <Button
                  size="sm"
                  onClick={handleSave}
                  className="bg-green-600 hover:bg-green-700 text-white"
                >
                  <Check className="w-3 h-3 mr-1" />
                  Save
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={handleCancel}
                >
                  <X className="w-3 h-3 mr-1" />
                  Cancel
                </Button>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-900">
                {formatValue(entity.value)}
              </p>
              {entity.editable && (
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={handleEdit}
                  className="text-blue-600 hover:text-blue-800"
                >
                  <Pencil className="w-3 h-3" />
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </Card>
  )
}
