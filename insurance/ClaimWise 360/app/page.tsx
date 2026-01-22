"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowRight, TrendingUp, Clock, Shield, Target } from "lucide-react"
import Image from "next/image"
import { ClaimWiseApp } from "@/components/claimwise-app"

export default function HomePage() {
  const [started, setStarted] = useState(false)

  if (started) {
    return <ClaimWiseApp />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full text-center space-y-8">
        {/* Company Logo */}
        <div className="flex justify-center mb-8">
          <div className="w-80 h-20 relative">
            <Image src="/trigent-logo.svg" alt="Company Logo" fill className="object-contain" />
          </div>
        </div>

        {/* App Title */}
        <div className="space-y-4">
          <h1 className="text-5xl font-bold text-slate-900 mb-4">ClaimWise 360</h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Automates claims intake-to-resolution: extract, validate, enrich, triage, and flag suspicious patterns — in
            real time.
          </p>
        </div>

        {/* KPI Chips */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <Card className="px-6 py-4 bg-white/80 backdrop-blur-sm border-blue-200">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-full">
                <Clock className="w-5 h-5 text-blue-600" />
              </div>
              <div className="text-left">
                <div className="text-sm text-slate-600">Processing Time Reduction</div>
                <div className="text-lg font-semibold text-slate-900">60–70% (target)</div>
              </div>
            </div>
          </Card>

          <Card className="px-6 py-4 bg-white/80 backdrop-blur-sm border-teal-200">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-teal-100 rounded-full">
                <Target className="w-5 h-5 text-teal-600" />
              </div>
              <div className="text-left">
                <div className="text-sm text-slate-600">Resolution Accuracy</div>
                <div className="text-lg font-semibold text-slate-900">35–40% (target)</div>
              </div>
            </div>
          </Card>

          <Card className="px-6 py-4 bg-white/80 backdrop-blur-sm border-green-200">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-full">
                <Shield className="w-5 h-5 text-green-600" />
              </div>
              <div className="text-left">
                <div className="text-sm text-slate-600">Fraud Detection</div>
                <div className="text-lg font-semibold text-slate-900">Real-time AI</div>
              </div>
            </div>
          </Card>
        </div>

        {/* Start Button */}
        <div className="pt-8">
          <Button
            onClick={() => setStarted(true)}
            size="lg"
            className="px-12 py-6 text-lg bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            Start Claims Processing
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>

        {/* Features Preview */}
        <div className="pt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
              <TrendingUp className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="font-semibold text-slate-900">AI-Powered Intake</h3>
            <p className="text-sm text-slate-600">Automated document extraction and validation</p>
          </div>
          <div className="text-center space-y-2">
            <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center mx-auto">
              <Shield className="w-6 h-6 text-teal-600" />
            </div>
            <h3 className="font-semibold text-slate-900">Fraud Detection</h3>
            <p className="text-sm text-slate-600">Real-time risk scoring and pattern analysis</p>
          </div>
          <div className="text-center space-y-2">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto">
              <Target className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="font-semibold text-slate-900">Smart Routing</h3>
            <p className="text-sm text-slate-600">Intelligent triage and decision automation</p>
          </div>
        </div>
      </div>
    </div>
  )
}
