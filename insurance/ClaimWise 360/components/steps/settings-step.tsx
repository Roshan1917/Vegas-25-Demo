"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import { Upload, Palette, Shield, Database, RotateCcw, Settings } from "lucide-react"

export function SettingsStep() {
  const [primaryColor, setPrimaryColor] = useState("#0ea5e9")
  const [cleanThreshold, setCleanThreshold] = useState([30])
  const [reviewThreshold, setReviewThreshold] = useState([60])
  const [dataRetention, setDataRetention] = useState("30")
  const [demoMode, setDemoMode] = useState(false)
  const [autoInject, setAutoInject] = useState("5")

  const coverageRules = [
    { id: "collision", name: "Collision Coverage Validation", enabled: true },
    { id: "comprehensive", name: "Comprehensive Coverage Check", enabled: true },
    { id: "liability", name: "Liability Limits Verification", enabled: true },
    { id: "deductible", name: "Deductible Application", enabled: true },
    { id: "rental", name: "Rental Coverage Assessment", enabled: false },
    { id: "gap", name: "Gap Coverage Analysis", enabled: false },
  ]

  const [rules, setRules] = useState(coverageRules)

  const toggleRule = (ruleId: string) => {
    setRules(rules.map((rule) => (rule.id === ruleId ? { ...rule, enabled: !rule.enabled } : rule)))
  }

  const handleLogoUpload = () => {
    // Simulate logo upload
    alert("Logo upload functionality would be implemented here")
  }

  const handleResetDemo = () => {
    // Reset all demo data
    alert("Demo data has been reset")
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Settings</h2>
        <p className="text-slate-600 mt-1">Configure system preferences and operational parameters</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Branding */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Palette className="w-5 h-5 text-purple-600" />
              Branding
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Company Logo</Label>
              <div className="mt-2 border-2 border-dashed border-slate-300 rounded-lg p-4 text-center">
                <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                <p className="text-sm text-slate-600 mb-2">Upload company logo</p>
                <Button onClick={handleLogoUpload} variant="outline" size="sm">
                  Browse Files
                </Button>
              </div>
              <p className="text-xs text-slate-500 mt-1">Replaces placeholder logo throughout the application</p>
            </div>

            <div>
              <Label htmlFor="primaryColor">Primary Color</Label>
              <div className="flex items-center gap-3 mt-2">
                <Input
                  id="primaryColor"
                  type="color"
                  value={primaryColor}
                  onChange={(e) => setPrimaryColor(e.target.value)}
                  className="w-16 h-10 p-1 border rounded"
                />
                <Input
                  value={primaryColor}
                  onChange={(e) => setPrimaryColor(e.target.value)}
                  placeholder="#0ea5e9"
                  className="flex-1"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Scoring Thresholds */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-orange-600" />
              Scoring Thresholds
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <Label>Clean/Review Cutoff</Label>
              <div className="mt-2">
                <Slider
                  value={cleanThreshold}
                  onValueChange={setCleanThreshold}
                  max={100}
                  step={1}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-1">
                  <span>0 (Clean)</span>
                  <span className="font-medium">{cleanThreshold[0]}</span>
                  <span>100</span>
                </div>
              </div>
            </div>

            <div>
              <Label>Review/Suspect Cutoff</Label>
              <div className="mt-2">
                <Slider
                  value={reviewThreshold}
                  onValueChange={setReviewThreshold}
                  max={100}
                  step={1}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-1">
                  <span>0</span>
                  <span className="font-medium">{reviewThreshold[0]}</span>
                  <span>100 (Suspect)</span>
                </div>
              </div>
            </div>

            <div className="p-3 bg-slate-50 rounded-lg text-sm">
              <div className="font-medium mb-2">Current Ranges:</div>
              <div className="space-y-1">
                <div>Clean: 0 - {cleanThreshold[0] - 1}</div>
                <div>
                  Review: {cleanThreshold[0]} - {reviewThreshold[0] - 1}
                </div>
                <div>Suspect: {reviewThreshold[0]} - 100</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Coverage Rules */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="w-5 h-5 text-blue-600" />
              Coverage Rules
            </CardTitle>
            <p className="text-sm text-slate-600">Toggle validation rules (cosmetic only)</p>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {rules.map((rule) => (
                <div key={rule.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div>
                    <div className="font-medium text-sm">{rule.name}</div>
                  </div>
                  <Switch checked={rule.enabled} onCheckedChange={() => toggleRule(rule.id)} />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Data Retention */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="w-5 h-5 text-green-600" />
              Data Retention
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Retention Period</Label>
              <Select value={dataRetention} onValueChange={setDataRetention}>
                <SelectTrigger className="mt-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7">7 days</SelectItem>
                  <SelectItem value="30">30 days</SelectItem>
                  <SelectItem value="90">90 days</SelectItem>
                  <SelectItem value="365">1 year</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="text-sm text-blue-900 font-medium mb-1">Current Policy</div>
              <div className="text-sm text-blue-700">
                Claim data and AI model outputs are retained for {dataRetention} days after case closure.
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Demo Mode */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <RotateCcw className="w-5 h-5 text-indigo-600" />
            Demo Mode
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Auto-inject Scenarios</div>
              <div className="text-sm text-slate-600">Automatically create new demo claims for testing</div>
            </div>
            <Switch checked={demoMode} onCheckedChange={setDemoMode} />
          </div>

          {demoMode && (
            <div>
              <Label>Injection Interval (minutes)</Label>
              <Select value={autoInject} onValueChange={setAutoInject}>
                <SelectTrigger className="mt-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Every minute</SelectItem>
                  <SelectItem value="5">Every 5 minutes</SelectItem>
                  <SelectItem value="10">Every 10 minutes</SelectItem>
                  <SelectItem value="30">Every 30 minutes</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

          <div className="flex gap-3">
            <Button onClick={handleResetDemo} variant="outline">
              <RotateCcw className="w-4 h-4 mr-2" />
              Reset Demo Data
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Save Settings */}
      <div className="flex justify-end pt-6">
        <Button className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700">
          Save Settings
        </Button>
      </div>
    </div>
  )
}
