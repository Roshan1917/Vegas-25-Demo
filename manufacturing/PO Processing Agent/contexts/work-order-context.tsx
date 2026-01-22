"use client"

import { createContext, useContext, useState, ReactNode } from 'react'

interface WorkOrderData {
  id: string
  itemName: string
  itemCode: string
  quantity: number
  unitPrice: number
  category: string
  budget: number
  deliveryTimeline: number
  paymentTerms: string
  attachments?: File[]
  emailTemplate: string
  selectedVendors: string[]
  emailsSent: string[]  // Add this to track which vendors received emails
  quotations: any[]
  selectedQuote?: any
  financeTicket?: string
  erpSyncId?: string
}

interface WorkOrderContextType {
  workOrder: WorkOrderData
  updateWorkOrder: (data: Partial<WorkOrderData>) => void
  generateId: (prefix: string) => string
}

const WorkOrderContext = createContext<WorkOrderContextType | undefined>(undefined)

export function WorkOrderProvider({ children }: { children: ReactNode }) {
  const [workOrder, setWorkOrder] = useState<WorkOrderData>({
    id: '',
    itemName: '',
    itemCode: '',
    quantity: 0,
    unitPrice: 0,
    category: '',
    budget: 0,
    deliveryTimeline: 0,
    paymentTerms: '',
    emailTemplate: '',
    selectedVendors: [],
    emailsSent: [],  // Add this
    quotations: []
  })

  const generateId = (prefix: string) => {
    const num = Math.floor(Math.random() * 9000) + 1000
    return `${prefix}-${num}`
  }

  const updateWorkOrder = (data: Partial<WorkOrderData>) => {
    setWorkOrder(prev => ({ ...prev, ...data }))
  }

  return (
    <WorkOrderContext.Provider value={{ workOrder, updateWorkOrder, generateId }}>
      {children}
    </WorkOrderContext.Provider>
  )
}

export function useWorkOrder() {
  const context = useContext(WorkOrderContext)
  if (context === undefined) {
    throw new Error('useWorkOrder must be used within a WorkOrderProvider')
  }
  return context
}
