"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Shield, CheckCircle, AlertTriangle, XCircle, ChevronDown, ChevronRight, ArrowRight } from "lucide-react"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"

interface PolicyCheckStepProps {
  claimData: any
  setClaimData: (data: any) => void
  onComplete: () => void
  onNext: () => void
}

export function PolicyCheckStep({ claimData, setClaimData, onComplete, onNext }: PolicyCheckStepProps) {
  const [expandedRules, setExpandedRules] = useState<string[]>([])

  const testScenario = claimData.testScenario || "clean"

  const policyData = {
    clean: {
      status: "Active",
      effectiveDate: "2023-06-15",
      expirationDate: "2024-06-15",
      limits: {
        liability: "$100,000/$300,000",
        collision: "$50,000",
        comprehensive: "$50,000",
        uninsured: "$100,000/$300,000",
      },
      deductible: "$1,000",
      endorsements: ["Rental Coverage", "Roadside Assistance"],
      eligibility: "pass",
    },
    "coverage-lapse": {
      status: "Lapsed",
      effectiveDate: "2023-06-15",
      expirationDate: "2024-02-10",
      limits: {
        liability: "$100,000/$300,000",
        collision: "$50,000",
        comprehensive: "$50,000",
        uninsured: "$100,000/$300,000",
      },
      deductible: "$1,000",
      endorsements: ["Rental Coverage", "Roadside Assistance"],
      eligibility: "fail",
    },
    "high-fraud": {
      status: "Active",
      effectiveDate: "2024-02-28",
      expirationDate: "2025-02-28",
      limits: {
        liability: "$50,000/$100,000",
        collision: "$25,000",
        comprehensive: "$25,000",
        uninsured: "$50,000/$100,000",
      },
      deductible: "$500",
      endorsements: ["Basic Coverage"],
      eligibility: "review",
    },
  }

  const coverageRules = {
    clean: [
      {
        rule: "Collision Coverage",
        status: "active",
        details: "Collision coverage active; deductible $1,000",
        explanation:
          "Policy includes collision coverage with $1,000 deductible. Claim amount $4,250 exceeds deductible.",
      },
      {
        rule: "Policy Status",
        status: "active",
        details: "Policy active at time of loss",
        explanation: "Policy was active on loss date (2024-03-12). No coverage gaps detected.",
      },
      {
        rule: "Rental Coverage",
        status: "active",
        details: "Rental coverage included up to 10 days",
        explanation: "Policy includes rental car coverage up to $30/day for maximum 10 days.",
      },
      {
        rule: "Deductible",
        status: "active",
        details: "Standard deductible applies: $1,000",
        explanation: "Collision deductible of $1,000 will be applied to settlement amount.",
      },
    ],
    "coverage-lapse": [
      {
        rule: "Policy Status",
        status: "failed",
        details: "Policy lapsed before loss date",
        explanation: "Policy expired on 2024-02-10, but loss occurred on 2024-02-15. No coverage available.",
      },
      {
        rule: "Grace Period",
        status: "failed",
        details: "Loss occurred outside grace period",
        explanation: "Loss date is beyond the 30-day grace period for policy renewal.",
      },
    ],
    "high-fraud": [
      {
        rule: "Policy Inception",
        status: "review",
        details: "Recent policy start date",
        explanation: "Policy started on 2024-02-28, only 13 days before loss. Requires additional review.",
      },
      {
        rule: "Coverage Limits",
        status: "active",
        details: "Minimum coverage limits",
        explanation: "Policy has minimum state-required coverage limits. Claim amount may exceed limits.",
      },
      {
        rule: "Prior Claims",
        status: "review",
        details: "Multiple recent claims detected",
        explanation: "Customer has filed 3 claims in the past 12 months. Pattern requires review.",
      },
    ],
  }

  const currentPolicy = policyData[testScenario] || policyData.clean
  const currentRules = coverageRules[testScenario] || coverageRules.clean

  const toggleRule = (ruleIndex: string) => {
    setExpandedRules((prev) =>
      prev.includes(ruleIndex) ? prev.filter((id) => id !== ruleIndex) : [...prev, ruleIndex],
    )
  }

  const getEligibilityBadge = () => {
    switch (currentPolicy.eligibility) {
      case "pass":
        return <Badge className="bg-green-100 text-green-700">Pass</Badge>
      case "review":
        return <Badge className="bg-yellow-100 text-yellow-700">Needs Review</Badge>
      case "fail":
        return <Badge className="bg-red-100 text-red-700">Fail (Lapsed)</Badge>
      default:
        return <Badge variant="outline">Unknown</Badge>
    }
  }

  const handleContinue = () => {
    setClaimData({
      ...claimData,
      policyData: currentPolicy,
      coverageRules: currentRules,
      eligibilityStatus: currentPolicy.eligibility,
    })
    onComplete()
    onNext()
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Policy & Coverage Check</h2>
        <p className="text-slate-600 mt-1">Validate policy status and coverage eligibility</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Policy Summary */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-blue-600" />
              Policy Summary
            </CardTitle>
            <p className="text-sm text-slate-600">Policy #{claimData.policyId}</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-sm text-slate-600">Status</div>
                <div className="flex items-center gap-2 mt-1">
                  <div className="font-medium">{currentPolicy.status}</div>
                  {currentPolicy.status === "Active" ? (
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  ) : (
                    <XCircle className="w-4 h-4 text-red-600" />
                  )}
                </div>
              </div>
              <div>
                <div className="text-sm text-slate-600">Effective Date</div>
                <div className="font-medium mt-1">{currentPolicy.effectiveDate}</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-sm text-slate-600">Expiration Date</div>
                <div className="font-medium mt-1">{currentPolicy.expirationDate}</div>
              </div>
              <div>
                <div className="text-sm text-slate-600">Deductible</div>
                <div className="font-medium mt-1">{currentPolicy.deductible}</div>
              </div>
            </div>

            <div>
              <div className="text-sm text-slate-600 mb-2">Coverage Limits</div>
              <div className="space-y-2">
                {Object.entries(currentPolicy.limits).map(([type, limit]) => (
                  <div key={type} className="flex justify-between text-sm">
                    <span className="capitalize">{type.replace(/([A-Z])/g, " $1")}</span>
                    <span className="font-medium">{limit}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="text-sm text-slate-600 mb-2">Endorsements</div>
              <div className="flex flex-wrap gap-2">
                {currentPolicy.endorsements.map((endorsement, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {endorsement}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Coverage Rules */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              Coverage Rules (Explainable)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {currentRules.map((rule, index) => (
              <Collapsible key={index}>
                <CollapsibleTrigger
                  onClick={() => toggleRule(index.toString())}
                  className="flex items-center justify-between w-full p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    {rule.status === "active" && <CheckCircle className="w-4 h-4 text-green-600" />}
                    {rule.status === "review" && <AlertTriangle className="w-4 h-4 text-yellow-600" />}
                    {rule.status === "failed" && <XCircle className="w-4 h-4 text-red-600" />}
                    <div className="text-left">
                      <div className="font-medium text-sm">{rule.rule}</div>
                      <div className="text-xs text-slate-600">{rule.details}</div>
                    </div>
                  </div>
                  {expandedRules.includes(index.toString()) ? (
                    <ChevronDown className="w-4 h-4" />
                  ) : (
                    <ChevronRight className="w-4 h-4" />
                  )}
                </CollapsibleTrigger>
                <CollapsibleContent className="px-3 pb-3">
                  <div className="mt-2 p-3 bg-white border border-slate-200 rounded-lg">
                    <p className="text-sm text-slate-700">{rule.explanation}</p>
                  </div>
                </CollapsibleContent>
              </Collapsible>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Eligibility Result */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5" />
            Eligibility Result
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-lg font-semibold">Coverage Status:</span>
                {getEligibilityBadge()}
              </div>
              {currentPolicy.eligibility === "fail" && (
                <p className="text-sm text-red-700">
                  Policy was not active at the time of loss. Coverage is not available for this claim.
                </p>
              )}
              {currentPolicy.eligibility === "review" && (
                <p className="text-sm text-yellow-700">
                  Policy requires additional review due to recent inception date and claim history.
                </p>
              )}
              {currentPolicy.eligibility === "pass" && (
                <p className="text-sm text-green-700">
                  Policy was active at time of loss. All coverage requirements met.
                </p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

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
              <span className="text-slate-600">/hooks/policy/validate</span>
              <Badge className="bg-green-100 text-green-700 text-xs">Success</Badge>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-xs">
                POST
              </Badge>
              <span className="text-slate-600">/hooks/customer/history</span>
              <Badge className="bg-green-100 text-green-700 text-xs">Success</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action Button */}
      <div className="flex justify-end pt-6">
        <Button
          onClick={handleContinue}
          className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700"
        >
          Continue to Risk Assessment
          <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
      </div>
    </div>
  )
}
