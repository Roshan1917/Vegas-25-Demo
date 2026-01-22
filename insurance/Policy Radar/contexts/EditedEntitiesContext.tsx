"use client"

import { createContext, useContext, useState, useEffect, ReactNode } from "react"

interface EditableEntity {
  field: string
  value: string
  editable: boolean
  dataKey?: string
  type?: 'text' | 'number' | 'date'
}

interface EditedEntitiesContextType {
  originalEntities: EditableEntity[]
  editedEntities: EditableEntity[]
  isEditing: boolean
  validationErrors: { [key: string]: string }
  setOriginalEntities: (entities: EditableEntity[]) => void
  setEditedEntities: (entities: EditableEntity[]) => void
  setIsEditing: (editing: boolean) => void
  updateEntity: (index: number, newValue: string) => void
  resetToOriginal: () => void
  setValidationErrors: (errors: { [key: string]: string }) => void
  clearValidationErrors: () => void
}

const EditedEntitiesContext = createContext<EditedEntitiesContextType | undefined>(undefined)

export function EditedEntitiesProvider({ children }: { children: ReactNode }) {
  const [originalEntities, setOriginalEntities] = useState<EditableEntity[]>([])
  const [editedEntities, setEditedEntities] = useState<EditableEntity[]>([])
  const [isEditing, setIsEditing] = useState(false)
  const [validationErrors, setValidationErrors] = useState<{ [key: string]: string }>({})

  // Load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('editedEntities')
    if (stored) {
      try {
        const parsed = JSON.parse(stored)
        setEditedEntities(parsed)
      } catch (error) {
        console.error('Failed to parse stored entities:', error)
      }
    }
  }, [])

  // Save to localStorage when edited entities change
  useEffect(() => {
    if (editedEntities.length > 0) {
      localStorage.setItem('editedEntities', JSON.stringify(editedEntities))
    }
  }, [editedEntities])

  const updateEntity = (index: number, newValue: string) => {
    setEditedEntities(prev => 
      prev.map((entity, idx) => 
        idx === index 
          ? { ...entity, value: newValue }
          : entity
      )
    )
  }

  const resetToOriginal = () => {
    setEditedEntities([...originalEntities])
    setValidationErrors({})
    setIsEditing(false)
  }

  const clearValidationErrors = () => {
    setValidationErrors({})
  }

  const value = {
    originalEntities,
    editedEntities,
    isEditing,
    validationErrors,
    setOriginalEntities,
    setEditedEntities,
    setIsEditing,
    updateEntity,
    resetToOriginal,
    setValidationErrors,
    clearValidationErrors
  }

  return (
    <EditedEntitiesContext.Provider value={value}>
      {children}
    </EditedEntitiesContext.Provider>
  )
}

export function useEditedEntities() {
  const context = useContext(EditedEntitiesContext)
  if (context === undefined) {
    throw new Error('useEditedEntities must be used within an EditedEntitiesProvider')
  }
  return context
}
