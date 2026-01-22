"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Textarea } from "@/components/ui/textarea"
import { AlertTriangle, Shield, TrendingUp, RefreshCw, ArrowRight } from "lucide-react"

interface RiskScoreStepProps {
  claimData: any
  setClaimData: (data: any) => void
  onComplete: () => void
  onNext: () => void
}

export function RiskScoreStep({ claimData, setClaimData, onComplete, onNext }: RiskScoreStepProps) {
  const [riskScore, setRiskScore] = useState(0)
  const [isComputing, setIsComputing] = useState(true)
  const [overrideReason, setOverrideReason] = useState("")
  const [showOverride, setShowOverride] = useState(false)

  const testScenario = claimData.testScenario || "clean"

  const riskScores = {
    clean: 18,
    "coverage-lapse": 85,
    "high-fraud": 72,
    "medical-overlap": 45,
  }

  const riskFactors = {
    clean: [
      { factor: "Policy tenure", impact: "+2", description: "Long-standing customer (2+ years)" },
      { factor: "Claim frequency", impact: "+3", description: "First claim in 3 years" },
      { factor: "Loss location", impact: "+5", description: "High-traffic area, common accident spot" },
      { factor: "Damage consistency", impact: "+2", description: "Damage consistent with reported incident" },
      { factor: "Photo metadata", impact: "+1", description: "Photo timestamps align with loss date" },
      { factor: "Repair estimate", impact: "+5", description: "Estimate within market range" },
    ],
    "coverage-lapse": [
      { factor: "Policy status", impact: "+45", description: "Policy lapsed before loss date" },
      { factor: "Payment history", impact: "+15", description: "Multiple missed payments" },
      { factor: "Timing", impact: "+12", description: "Loss occurred during lapse period" },
      { factor: "Reinstatement attempt", impact: "+8", description: "Attempted to reinstate after loss" },
      { factor: "Prior lapses", impact: "+5", description: "History of coverage gaps" },
    ],
    "high-fraud": [
      { factor: "Recent policy start", impact: "+12", description: "Policy started 13 days before loss" },
      { factor: "High cost estimate vs peer", impact: "+18", description: "Estimate 40% above market average" },
      { factor: "IP distance from loss location", impact: "+10", description: "Claim filed from different state" },
      { factor: "Claimant prior frequency", impact: "+8", description: "3 claims in past 12 months" },
      { factor: "Photo metadata mismatch", impact: "+7", description: "Photo dates don't match loss date" },
      { factor: "Repair shop pattern", impact: "+9", description: "Same shop used in previous claims" },
      { factor: "Damage inconsistency", impact: "+8", description: "Damage pattern unusual for reported impact" },
    ],
    "medical-overlap": [
      { factor: "Multiple providers", impact: "+15", description: "Treatment at 4 different facilities" },
      { factor: "Treatment duration", impact: "+12", description: "Extended treatment period (6+ months)" },
      { factor: "Billing patterns", impact: "+8", description: "Unusual billing frequency" },
      { factor: "Provider network", impact: "+6", description: "Some providers flagged previously" },
      { factor: "Symptom progression", impact: "+4", description: "Symptoms don't match typical recovery" },
    ],
  }

  const fraudSignals = {
    "high-fraud": [
      { signal: "Velocity", description: "Multiple claims in short timeframe" },
      { signal: "Provider anomaly", description: "Repair shop has high fraud rate" },
      { signal: "Repair pattern", description: "Similar damage patterns across claims" },
      { signal: "Inconsistent statement", description: "Story details changed between reports" },
    ],
    "medical-overlap": [
      { signal: "Provider network", description: "Connected providers with fraud history" },
      { signal: "Billing anomaly", description: "Unusual billing patterns detected" },
    ],
  }

  const currentScore = riskScores[testScenario] || riskScores.clean
  const currentFactors = riskFactors[testScenario] || riskFactors.clean
  const currentSignals = fraudSignals[testScenario] || []

  useEffect(() => {
    setIsComputing(true)
    const timer = setTimeout(() => {
      setRiskScore(currentScore)
      setIsComputing(false)
    }, 2000)
    return () => clearTimeout(timer)
  }, [currentScore, testScenario])

  const getRiskStatus = (score: number) => {
    if (score < 30) return { status: "Clean", color: "green", bgColor: "bg-green-50", textColor: "text-green-700" }
    if (score < 60) return { status: "Review", color: "yellow", bgColor: "bg-yellow-50", textColor: "text-yellow-700" }
    return { status: "Suspect", color: "red", bgColor: "bg-red-50", textColor: "text-red-700" }
  }

  const riskStatus = getRiskStatus(riskScore)

  const handleRecompute = () => {
    setIsComputing(true)
    setTimeout(() => {
      setRiskScore(currentScore + Math.floor(Math.random() * 10) - 5)
      setIsComputing(false)
    }, 1500)
  }

  const handleAcceptScore = () => {
    setClaimData({
      ...claimData,
      riskScore,
      riskFactors: currentFactors,
      fraudSignals: currentSignals,
      riskStatus: riskStatus.status.toLowerCase(),
    })
    onComplete()
    onNext()
  }

  const handleOverride = () => {
    if (overrideReason.trim()) {
      setClaimData({
        ...claimData,
        riskScore: 15, // Override to clean
        riskFactors: currentFactors,
        fraudSignals: currentSignals,
        riskStatus: "clean",
        overrideReason,
      })
      onComplete()
      onNext()
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Claim Normalization & Risk Score</h2>
        <p className="text-slate-600 mt-1">AI-powered risk assessment and fraud detection</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Risk Score Gauge */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-blue-600" />
                Risk Score
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                {isComputing ? (
                  <div className="space-y-4">
                    <RefreshCw className="w-12 h-12 text-blue-600 mx-auto animate-spin" />
                    <p className="text-sm text-slate-600">Computing risk score...</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="text-4xl font-bold text-slate-900">{riskScore}</div>
                    <Progress value={riskScore} className="w-full" />
                    <div
                      className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${riskStatus.bgColor} ${riskStatus.textColor}`}
                    >
                      {riskStatus.status}
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>0-29</span>
                  <Badge className="bg-green-100 text-green-700">Clean</Badge>
                </div>
                <div className="flex justify-between">
                  <span>30-59</span>
                  <Badge className="bg-yellow-100 text-yellow-700">Review</Badge>
                </div>
                <div className="flex justify-between">
                  <span>60+</span>
                  <Badge className="bg-red-100 text-red-700">Suspect</Badge>
                </div>
              </div>

              {riskScore >= 60 && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-red-600 mt-0.5" />
                    <div className="text-sm text-red-700">
                      <strong>Pattern deviates from peer cohort;</strong> escalate to SIU for deeper review.
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Risk Factors */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-orange-600" />
                Explain Score
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {currentFactors.map((factor, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div className="flex-1">
                      <div className="font-medium text-sm">{factor.factor}</div>
                      <div className="text-xs text-slate-600">{factor.description}</div>
                    </div>
                    <Badge
                      variant={
                        factor.impact.startsWith("+") && Number.parseInt(factor.impact.slice(1)) > 10
                          ? "destructive"
                          : "secondary"
                      }
                      className="text-xs"
                    >
                      {factor.impact}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Fraud Signals */}
          {currentSignals.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                  Fraud Signals
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {currentSignals.map((signal, index) => (
                    <div key={index} className="p-3 bg-red-50 border border-red-200 rounded-lg">
                      <div className="font-medium text-sm text-red-900">{signal.signal}</div>
                      <div className="text-xs text-red-700 mt-1">{signal.description}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Normalization Panel */}
          <Card>
            <CardHeader>
              <CardTitle>Claim Normalization</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="font-medium text-slate-700 mb-2">Canonical Mapping</div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Loss Type:</span>
                      <span className="font-medium">ISO-COL-001 (Collision)</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Severity:</span>
                      <span className="font-medium">Moderate ($4K-$8K)</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Location Code:</span>
                      <span className="font-medium">CA-SCL-101</span>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="font-medium text-slate-700 mb-2">Classification</div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Complexity:</span>
                      <Badge variant="outline">Standard</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Priority:</span>
                      <Badge variant="outline">Normal</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>SLA:</span>
                      <span className="font-medium">5 business days</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-between pt-6">
        <div className="flex gap-3">
          <Button variant="outline" onClick={handleRecompute} disabled={isComputing}>
            <RefreshCw className="w-4 h-4 mr-2" />
            Recompute
          </Button>
          <Button variant="outline" onClick={() => setShowOverride(!showOverride)}>
            Override
          </Button>
        </div>

        <Button
          onClick={handleAcceptScore}
          disabled={isComputing}
          className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700"
        >
          Accept Score
          <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
      </div>

      {/* Override Panel */}
      {showOverride && (
        <Card className="border-orange-200 bg-orange-50">
          <CardHeader>
            <CardTitle className="text-orange-900">Override Risk Score</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium text-orange-900">Reason for Override</label>
              <Textarea
                value={overrideReason}
                onChange={(e) => setOverrideReason(e.target.value)}
                placeholder="Provide detailed justification for overriding the AI risk score..."
                className="mt-1"
                rows={3}
              />
            </div>
            <div className="flex gap-3">
              <Button
                onClick={handleOverride}
                disabled={!overrideReason.trim()}
                className="bg-orange-600 hover:bg-orange-700"
              >
                Override to Clean
              </Button>
              <Button variant="outline" onClick={() => setShowOverride(false)}>
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
