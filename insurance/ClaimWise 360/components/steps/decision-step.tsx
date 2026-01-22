"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, XCircle, DollarSign, FileText, CreditCard, ArrowRight, AlertCircle } from "lucide-react"

interface DecisionStepProps {
  claimData: any
  setClaimData: (data: any) => void
  onComplete: () => void
  onNext: () => void
}

export function DecisionStep({ claimData, setClaimData, onComplete, onNext }: DecisionStepProps) {
  const [paymentMethod, setPaymentMethod] = useState("ach")
  const [settlementStep, setSettlementStep] = useState(0)
  const [isExecuting, setIsExecuting] = useState(false)

  const recommendedRoute = claimData.recommendedRoute || "STP (Straight-Through Processing)"
  const riskScore = claimData.riskScore || 0
  const eligibilityStatus = claimData.eligibilityStatus || "pass"

  const getDecisionRecommendation = () => {
    if (eligibilityStatus === "fail") {
      return {
        decision: "Deny",
        reason: "Policy lapsed before loss date",
        amount: 0,
        color: "red",
      }
    }

    if (recommendedRoute.includes("SIU") || riskScore >= 60) {
      return {
        decision: "Pending Investigation",
        reason: "High fraud indicators require SIU review",
        amount: 0,
        color: "yellow",
      }
    }

    const baseAmount = 4250
    const deductible = 1000
    const netAmount = baseAmount - deductible

    if (riskScore < 30) {
      return {
        decision: "Approve",
        reason: "Clean claim with active coverage",
        amount: netAmount,
        color: "green",
      }
    }

    return {
      decision: "Partial Approve",
      reason: "Some concerns identified, reduced settlement",
      amount: Math.floor(netAmount * 0.8),
      color: "yellow",
    }
  }

  const decision = getDecisionRecommendation()

  const settlementLetter = `
SETTLEMENT OFFER

Claim Number: ${claimData.claimId}
Policy Number: ${claimData.policyId}
Date: ${new Date().toLocaleDateString()}

Dear Valued Customer,

${
  decision.decision === "Approve"
    ? `We have completed our review of your claim and are pleased to inform you that your claim has been approved for settlement.

Settlement Amount: $${decision.amount.toLocaleString()}
Less Deductible: $1,000
Net Payment: $${decision.amount.toLocaleString()}

Rationale: Coverage active, consistent evidence, low risk score (${riskScore}). All policy terms and conditions have been satisfied.`
    : decision.decision === "Deny"
      ? `After careful review of your claim, we regret to inform you that we must deny coverage for this loss.

Reason for Denial: ${decision.reason}

You have the right to appeal this decision within 30 days of receiving this notice. Please contact our appeals department for more information.`
      : `Your claim is currently under review and requires additional investigation before a final decision can be made.

Status: ${decision.decision}
Reason: ${decision.reason}

We will contact you within 10 business days with an update on the investigation status.`
}

Sincerely,
ClaimWise 360 Claims Department
  `.trim()

  const handleExecuteSettlement = async () => {
    setIsExecuting(true)

    // Step 1: Final validation
    setSettlementStep(1)
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Step 2: Create payment record
    setSettlementStep(2)
    const paymentId = `PAY-${Math.floor(Math.random() * 999999)
      .toString()
      .padStart(6, "0")}`
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Step 3: Notify claimant
    setSettlementStep(3)
    await new Promise((resolve) => setTimeout(resolve, 1000))

    setClaimData({
      ...claimData,
      decision: decision.decision,
      settlementAmount: decision.amount,
      paymentId,
      paymentMethod,
      status: decision.decision.toLowerCase().replace(" ", "-"),
      settlementComplete: true,
    })

    setIsExecuting(false)
    onComplete()
  }

  const settlementSteps = [
    "Initialize Settlement",
    "Final validation (coverage, limits, fraud status)",
    `Create payment record (ID: ${claimData.paymentId || "PAY-XXXXXX"})`,
    "Notify claimant (email stub)",
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Decision & Payout</h2>
        <p className="text-slate-600 mt-1">Final claim decision and settlement processing</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Decision Recommendation */}
        <Card className={`border-${decision.color}-200 bg-${decision.color}-50`}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {decision.decision === "Approve" && <CheckCircle className="w-5 h-5 text-green-600" />}
              {decision.decision === "Deny" && <XCircle className="w-5 h-5 text-red-600" />}
              {decision.decision.includes("Partial") && <AlertCircle className="w-5 h-5 text-yellow-600" />}
              {decision.decision.includes("Pending") && <AlertCircle className="w-5 h-5 text-yellow-600" />}
              Decision Recommendation
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-white rounded-lg">
              <div className="flex items-center gap-3 mb-3">
                <Badge className={`bg-${decision.color}-100 text-${decision.color}-700`}>{decision.decision}</Badge>
                {decision.amount > 0 && (
                  <div className="text-2xl font-bold text-slate-900">${decision.amount.toLocaleString()}</div>
                )}
              </div>
              <p className="text-sm text-slate-700 mb-3">{decision.reason}</p>

              {decision.decision === "Approve" && (
                <div className="text-sm space-y-1">
                  <div className="flex justify-between">
                    <span>Damage Estimate:</span>
                    <span>$4,250</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Less Deductible:</span>
                    <span>-$1,000</span>
                  </div>
                  <div className="flex justify-between font-medium border-t pt-1">
                    <span>Net Settlement:</span>
                    <span>${decision.amount.toLocaleString()}</span>
                  </div>
                </div>
              )}
            </div>

            {decision.decision !== "Pending Investigation" && (
              <div className="space-y-3">
                <div className="text-sm font-medium">Rationale Summary:</div>
                <div className="text-sm text-slate-600 space-y-1">
                  <div>
                    • Risk Score: {riskScore} ({riskScore < 30 ? "Low" : riskScore < 60 ? "Medium" : "High"})
                  </div>
                  <div>• Coverage Status: {eligibilityStatus}</div>
                  <div>• Policy Active: {eligibilityStatus !== "fail" ? "Yes" : "No"}</div>
                  <div>• Evidence Quality: {riskScore < 30 ? "Consistent" : "Requires Review"}</div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Settlement Letter Preview */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-600" />
              Settlement Letter Generator
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-slate-50 p-4 rounded-lg h-80 overflow-y-auto">
              <pre className="text-xs text-slate-700 whitespace-pre-wrap font-mono">{settlementLetter}</pre>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Payment Options */}
      {decision.decision === "Approve" ||
        (decision.decision.includes("Partial") && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-green-600" />
                Payment Options
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div
                  className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                    paymentMethod === "ach" ? "border-blue-500 bg-blue-50" : "border-slate-200 hover:border-slate-300"
                  }`}
                  onClick={() => setPaymentMethod("ach")}
                >
                  <div className="font-medium text-sm mb-1">ACH Transfer</div>
                  <div className="text-xs text-slate-600">Direct deposit to bank account</div>
                  <div className="text-xs text-green-600 mt-1">2-3 business days</div>
                </div>

                <div
                  className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                    paymentMethod === "check" ? "border-blue-500 bg-blue-50" : "border-slate-200 hover:border-slate-300"
                  }`}
                  onClick={() => setPaymentMethod("check")}
                >
                  <div className="font-medium text-sm mb-1">Check</div>
                  <div className="text-xs text-slate-600">Mailed to address on file</div>
                  <div className="text-xs text-yellow-600 mt-1">5-7 business days</div>
                </div>

                <div
                  className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                    paymentMethod === "direct"
                      ? "border-blue-500 bg-blue-50"
                      : "border-slate-200 hover:border-slate-300"
                  }`}
                  onClick={() => setPaymentMethod("direct")}
                >
                  <div className="font-medium text-sm mb-1">Repair Shop Direct</div>
                  <div className="text-xs text-slate-600">Payment sent directly to repair facility</div>
                  <div className="text-xs text-blue-600 mt-1">1-2 business days</div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

      {/* Execute Settlement Wizard */}
      {(decision.decision === "Approve" || decision.decision.includes("Partial")) && (
        <Card>
          <CardHeader>
            <CardTitle>Execute Settlement Wizard</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {!isExecuting && !claimData.settlementComplete ? (
              <Button
                onClick={handleExecuteSettlement}
                className="w-full bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700"
                size="lg"
              >
                <DollarSign className="w-4 h-4 mr-2" />
                Execute Settlement (${decision.amount.toLocaleString()})
              </Button>
            ) : claimData.settlementComplete ? (
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-green-700">
                  <CheckCircle className="w-5 h-5" />
                  <span className="font-medium">Settlement Completed Successfully</span>
                </div>
                <div className="bg-green-50 p-4 rounded-lg space-y-2 text-sm">
                  <div>✓ Payment record {claimData.paymentId} created</div>
                  <div>✓ Notification email queued</div>
                  <div>✓ Claim status updated to {decision.decision}</div>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                {settlementSteps.map((step, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                        index < settlementStep
                          ? "bg-green-500 text-white"
                          : index === settlementStep
                            ? "bg-blue-500 text-white animate-pulse"
                            : "bg-slate-200 text-slate-500"
                      }`}
                    >
                      {index < settlementStep ? "✓" : index + 1}
                    </div>
                    <span
                      className={`text-sm ${
                        index < settlementStep
                          ? "text-green-700"
                          : index === settlementStep
                            ? "text-blue-700 font-medium"
                            : "text-slate-500"
                      }`}
                    >
                      {step}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Integration Endpoints */}
      <Card className="bg-slate-50">
        <CardHeader>
          <CardTitle className="text-sm text-slate-700">Integration Endpoints</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-xs font-mono">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-xs">
                POST
              </Badge>
              <span className="text-slate-600">/hooks/payments/issue</span>
              <Badge
                className={
                  claimData.settlementComplete ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                }
                className="text-xs"
              >
                {claimData.settlementComplete ? "Success" : "Ready"}
              </Badge>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-xs">
                POST
              </Badge>
              <span className="text-slate-600">/hooks/notifications/email</span>
              <Badge
                className={
                  claimData.settlementComplete ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                }
                className="text-xs"
              >
                {claimData.settlementComplete ? "Sent" : "Ready"}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action Button */}
      <div className="flex justify-end pt-6">
        <Button
          onClick={() => {
            onComplete()
            onNext()
          }}
          disabled={
            !claimData.settlementComplete &&
            decision.decision !== "Deny" &&
            decision.decision !== "Pending Investigation"
          }
          className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700"
        >
          Continue to Audit & Reports
          <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
      </div>
    </div>
  )
}
