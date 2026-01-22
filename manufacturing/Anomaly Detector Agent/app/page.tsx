"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTab } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
} from "recharts"
import {
  Play,
  CheckCircle,
  Circle,
  Bell,
  Download,
  HelpCircle,
  Activity,
  Zap,
  Volume2,
  AlertTriangle,
  Pause,
  ArrowDown,
  Wrench,
  FileText,
  Upload,
  Save,
  RotateCcw,
  TrendingUp,
  Cpu,
  Wifi,
  ChevronRight,
  MicOffIcon as Mute,
  Home,
  Check,
} from "lucide-react"
import Image from "next/image"

// Types
interface DataPoint {
  timestamp: number
  spindlePower: number
  vibrationRMS: number
  acousticEmission: number
  anomalyScore: number
  cycleId?: string
}

interface CycleData {
  cycleId: string
  avgPower: number
  vibrationRMS: number
  aePeak: number
  anomalyScore: number
  status: "OK" | "Watch" | "Alert"
  timestamp: string
}

interface AlertData {
  id: string
  message: string
  severity: "low" | "medium" | "high"
  timestamp: number
  acknowledged: boolean
}

// Utility functions
const generateRealisticData = (baseTime: number, anomalyType?: string): DataPoint => {
  const time = baseTime
  let spindlePower = 8 + Math.random() * 4 + Math.sin(time / 10000) * 2
  let vibrationRMS = 0.3 + Math.random() * 0.2 + Math.sin(time / 8000) * 0.1
  let acousticEmission = 45 + Math.random() * 10 + Math.sin(time / 12000) * 5

  // Apply anomaly patterns
  if (anomalyType === "tool-break") {
    spindlePower *= 1.3
    vibrationRMS *= 2.5
    acousticEmission += 25
  } else if (anomalyType === "tool-wear") {
    const wearFactor = 1 + ((time % 300000) / 300000) * 0.2
    spindlePower *= wearFactor
    vibrationRMS *= wearFactor
    acousticEmission += ((time % 300000) / 300000) * 10
  } else if (anomalyType === "bearing-defect") {
    vibrationRMS += Math.sin(time / 1000) * 0.3
    acousticEmission += Math.sin(time / 1000) * 15
    spindlePower += Math.sin(time / 1000) * 1
  }

  // Calculate anomaly score
  const powerZ = Math.abs(spindlePower - 10) / 2
  const vibrationZ = Math.abs(vibrationRMS - 0.4) / 0.15
  const aeZ = Math.abs(acousticEmission - 50) / 8

  const anomalyScore = Math.min(100, (powerZ * 0.4 + vibrationZ * 0.4 + aeZ * 0.2) * 25)

  return {
    timestamp: time,
    spindlePower: Math.max(0, spindlePower),
    vibrationRMS: Math.max(0, vibrationRMS),
    acousticEmission: Math.max(0, acousticEmission),
    anomalyScore: Math.max(0, anomalyScore),
  }
}

const getStatusFromScore = (score: number): "OK" | "Watch" | "Alert" => {
  if (score < 35) return "OK"
  if (score < 60) return "Watch"
  return "Alert"
}

const getStatusColor = (status: "OK" | "Watch" | "Alert") => {
  switch (status) {
    case "OK":
      return "bg-green-100 text-green-800"
    case "Watch":
      return "bg-yellow-100 text-yellow-800"
    case "Alert":
      return "bg-red-100 text-red-800"
  }
}

// Main App Component
export default function CNCMonitoringApp() {
  const [currentStep, setCurrentStep] = useState(0)
  const [isStarted, setIsStarted] = useState(false)
  const [dataStream, setDataStream] = useState<DataPoint[]>([])
  const [isStreaming, setIsStreaming] = useState(false)
  const [cycles, setCycles] = useState<CycleData[]>([])
  const [alerts, setAlerts] = useState<AlertData[]>([])
  const [activeAnomalyType, setActiveAnomalyType] = useState<string | null>(null)
  const [sensitivity, setSensitivity] = useState([50])
  const [rollingWindow, setRollingWindow] = useState(30)
  const [selectedMachine, setSelectedMachine] = useState("CNC-001")
  const [selectedShift, setSelectedShift] = useState("Day")
  const [companyLogo, setCompanyLogo] = useState("/trigent-logo.svg")
  const [primaryColor, setPrimaryColor] = useState("#0891b2")
  const [alertsCount, setAlertsCount] = useState(2)
  const [showDiagnosisDrawer, setShowDiagnosisDrawer] = useState(false)
  const [remediationProgress, setRemediationProgress] = useState<{ [key: string]: number }>({})
  const [showRemediationModal, setShowRemediationModal] = useState<string | null>(null)

  const streamInterval = useRef<NodeJS.Timeout | null>(null)
  const cycleInterval = useRef<NodeJS.Timeout | null>(null)

  // Steps configuration
  const steps = [
    { id: 0, title: "Overview", completed: false },
    { id: 1, title: "Data Connect", completed: false },
    { id: 2, title: "Baseline & Sensitivity", completed: false },
    { id: 3, title: "Live Monitor", completed: false },
    { id: 4, title: "AI Diagnosis", completed: false },
    { id: 5, title: "Auto-Remediation", completed: false },
    { id: 6, title: "Incident Review", completed: false },
    { id: 7, title: "Settings", completed: false },
  ]

  // Data streaming effect
  useEffect(() => {
    if (isStreaming) {
      streamInterval.current = setInterval(() => {
        const newPoint = generateRealisticData(Date.now(), activeAnomalyType || undefined)
        setDataStream((prev) => [...prev.slice(-299), newPoint])

        // Check for alerts
        if (newPoint.anomalyScore > 60 && !alerts.some((a) => !a.acknowledged && Date.now() - a.timestamp < 60000)) {
          const newAlert: AlertData = {
            id: `alert-${Date.now()}`,
            message: "AI detected abnormal spindle load pattern (possible tool wear/bearing play).",
            severity: newPoint.anomalyScore > 80 ? "high" : "medium",
            timestamp: Date.now(),
            acknowledged: false,
          }
          setAlerts((prev) => [newAlert, ...prev.slice(0, 9)])
          setAlertsCount((prev) => prev + 1)
        }
      }, 1000)

      cycleInterval.current = setInterval(
        () => {
          const cycleId = `C${String(cycles.length + 1).padStart(4, "0")}`
          const recentData = dataStream.slice(-60)
          if (recentData.length > 0) {
            const avgPower = recentData.reduce((sum, d) => sum + d.spindlePower, 0) / recentData.length
            const avgVibration = recentData.reduce((sum, d) => sum + d.vibrationRMS, 0) / recentData.length
            const maxAE = Math.max(...recentData.map((d) => d.acousticEmission))
            const avgScore = recentData.reduce((sum, d) => sum + d.anomalyScore, 0) / recentData.length

            const newCycle: CycleData = {
              cycleId,
              avgPower: Number(avgPower.toFixed(2)),
              vibrationRMS: Number(avgVibration.toFixed(3)),
              aePeak: Number(maxAE.toFixed(1)),
              anomalyScore: Number(avgScore.toFixed(1)),
              status: getStatusFromScore(avgScore),
              timestamp: new Date().toLocaleTimeString(),
            }

            setCycles((prev) => [newCycle, ...prev.slice(0, 19)])
          }
        },
        Math.random() * 30000 + 60000,
      ) // 60-90 seconds
    }

    return () => {
      if (streamInterval.current) clearInterval(streamInterval.current)
      if (cycleInterval.current) clearInterval(cycleInterval.current)
    }
  }, [isStreaming, activeAnomalyType, dataStream, cycles.length, alerts])

  // Remediation simulation
  const simulateRemediation = async (action: string) => {
    setShowRemediationModal(action)
    const steps = [
      "Validate production window",
      "Generate maintenance ticket",
      "Push CNC command",
      "Verify signal stabilization",
    ]

    for (let i = 0; i < steps.length; i++) {
      await new Promise((resolve) => setTimeout(resolve, 2000))
      setRemediationProgress((prev) => ({ ...prev, [action]: ((i + 1) / steps.length) * 100 }))
    }

    // Simulate recovery
    setActiveAnomalyType(null)
    setTimeout(() => {
      setShowRemediationModal(null)
      setRemediationProgress((prev) => ({ ...prev, [action]: 0 }))
    }, 2000)
  }

  // Landing Page Component
  const LandingPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center py-16 px-4">
      <div className="text-center space-y-8 max-w-2xl">
        <div className="space-y-6">
          <Image
            src={companyLogo || "/placeholder.svg"}
            alt="Company Logo"
            width={300}
            height={100}
            className="mx-auto"
          />
          <h1 className="text-4xl md:text-5xl font-bold text-slate-800 max-w-3xl mx-auto leading-tight">
            Smart Anomaly Detection for CNC Operations.
          </h1>
        </div>

        <Button
          size="lg"
          className="px-12 py-6 text-lg bg-cyan-600 hover:bg-cyan-700 transition-all duration-300 transform hover:scale-105"
          onClick={() => setIsStarted(true)}
        >
          <Play className="mr-2 h-5 w-5" />
          Start
        </Button>

        <div className="mt-12 space-y-4">
          <h2 className="text-2xl font-bold text-slate-800">Operational Gains</h2>
          <ul className="text-lg text-slate-600 space-y-2">
            <li className="flex items-center justify-center md:justify-start">
              <CheckCircle className="mr-2 h-5 w-5 text-green-500" />
              Reduce unplanned downtime by 60-70%
            </li>
            <li className="flex items-center justify-center md:justify-start">
              <CheckCircle className="mr-2 h-5 w-5 text-green-500" />
              Improve maintenance response time by 40–50%
            </li>
          </ul>
        </div>
      </div>
    </div>
  )

  // Navigation Component
  const Navigation = () => (
    <div className="w-64 bg-white border-r border-slate-200 h-screen flex flex-col">
      <div className="p-4 border-b border-slate-200 flex items-center justify-between">
        <Image
          src={companyLogo || "/placeholder.svg"}
          alt="Company Logo"
          width={120}
          height={40}
          className="cursor-pointer"
          onClick={() => setCurrentStep(0)}
        />
        {currentStep !== 0 && ( // Conditionally render the Home button
          <Button variant="ghost" size="icon" onClick={() => setCurrentStep(0)} aria-label="Home">
            <Home className="h-5 w-5 text-slate-600" />
          </Button>
        )}
      </div>

      <nav className="flex-1 p-4">
        <div className="space-y-2">
          {steps.map((step, index) => (
            <button
              key={step.id}
              onClick={() => setCurrentStep(index)}
              className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                currentStep === index
                  ? "bg-cyan-50 text-cyan-700 border border-cyan-200"
                  : "hover:bg-slate-50 text-slate-600"
              }`}
            >
              <div className="flex-shrink-0">
                {step.completed ? (
                  <CheckCircle className="h-5 w-5 text-green-500" />
                ) : currentStep === index ? (
                  <Circle className="h-5 w-5 text-cyan-500 fill-cyan-500" />
                ) : (
                  <Circle className="h-5 w-5 text-slate-300" />
                )}
              </div>
              <span className="text-sm font-medium">{step.title}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  )

  // Top Bar Component
  const TopBar = () => (
    <div className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center space-x-4">
        <h1 className="text-xl font-bold text-slate-800">Anomaly Detector Agent</h1>
        <Badge variant="outline" className="bg-purple-50 border-purple-200 text-purple-700">
          <Cpu className="mr-1 h-3 w-3" />
          Model: Adaptive Learning
        </Badge>
      </div>

      <div className="flex items-center space-x-3">
        <Button variant="ghost" size="sm" className="relative">
          <Bell className="h-4 w-4" />
          {alertsCount > 0 && (
            <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center text-xs bg-red-500">
              {alertsCount}
            </Badge>
          )}
        </Button>
        <Button variant="ghost" size="sm">
          <Download className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="sm">
          <HelpCircle className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )

  // Step Components
  const OverviewStep = () => (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Overview</h2>
        <p className="text-slate-600">Real-time spindle & vibration monitoring with advanced anomaly detection.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Machines Monitored</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-800">12</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Active Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">2</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">MTBF (hrs)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-800">182</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Projected Downtime Reduction</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">65%</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>24h Anomaly Score Trend</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart
              data={Array.from({ length: 24 }, (_, i) => ({
                hour: i,
                score: Math.random() * 40 + 10 + Math.sin(i / 4) * 15,
              }))}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="hour" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="score" stroke="#0891b2" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Button onClick={() => setCurrentStep(1)} className="bg-cyan-600 hover:bg-cyan-700">
        Go to Data Connect
        <ChevronRight className="ml-2 h-4 w-4" />
      </Button>
    </div>
  )

  const DataConnectStep = () => (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Data Connect</h2>
        <p className="text-slate-600">Configure incoming signals and establish data connections.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span className="flex items-center">
                <Zap className="mr-2 h-4 w-4" />
                Spindle Power (kW)
              </span>
              <Switch defaultChecked />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Badge className="bg-green-100 text-green-800">Connected</Badge>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span className="flex items-center">
                <Activity className="mr-2 h-4 w-4" />
                Vibration RMS (g)
              </span>
              <Switch defaultChecked />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Badge className="bg-green-100 text-green-800">Connected</Badge>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span className="flex items-center">
                <Volume2 className="mr-2 h-4 w-4" />
                Acoustic Emission (dB)
              </span>
              <Switch defaultChecked />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Badge className="bg-green-100 text-green-800">Connected</Badge>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Configuration</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="machine-id">Machine ID</Label>
              <Select value={selectedMachine} onValueChange={setSelectedMachine}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="CNC-001">CNC-001</SelectItem>
                  <SelectItem value="CNC-002">CNC-002</SelectItem>
                  <SelectItem value="CNC-003">CNC-003</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="shift">Shift Pattern</Label>
              <Select value={selectedShift} onValueChange={setSelectedShift}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Day">Day</SelectItem>
                  <SelectItem value="Evening">Evening</SelectItem>
                  <SelectItem value="Night">Night</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="date-range">Date Range</Label>
              <Input type="date" defaultValue={new Date().toISOString().split("T")[0]} />
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Switch checked={isStreaming} onCheckedChange={setIsStreaming} />
            <Label>Simulate Stream</Label>
            {isStreaming && <Badge className="bg-green-100 text-green-800">Streaming</Badge>}
          </div>
        </CardContent>
      </Card>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-center">
          <Wifi className="mr-2 h-4 w-4 text-blue-600" />
          <span className="text-blue-800 font-medium">OPC/MTConnect source connected</span>
        </div>
      </div>

      <Button onClick={() => setCurrentStep(2)} className="bg-cyan-600 hover:bg-cyan-700">
        Next: Baseline & Sensitivity
        <ChevronRight className="ml-2 h-4 w-4" />
      </Button>
    </div>
  )

  const BaselineStep = () => (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Baseline & Sensitivity</h2>
        <p className="text-slate-600">Configure AI sensitivity and establish normal operating baselines.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Spindle Power (kW)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={150}>
              <AreaChart
                data={Array.from({ length: 50 }, (_, i) => ({
                  x: i,
                  value: 8 + Math.random() * 4,
                  baseline: 10,
                }))}
              >
                <Area type="monotone" dataKey="value" stroke="#0891b2" fill="#0891b2" fillOpacity={0.3} />
                <Area type="monotone" dataKey="baseline" stroke="#10b981" fill="#10b981" fillOpacity={0.1} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Vibration RMS (g)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={150}>
              <AreaChart
                data={Array.from({ length: 50 }, (_, i) => ({
                  x: i,
                  value: 0.3 + Math.random() * 0.2,
                  baseline: 0.4,
                }))}
              >
                <Area type="monotone" dataKey="value" stroke="#0891b2" fill="#0891b2" fillOpacity={0.3} />
                <Area type="monotone" dataKey="baseline" stroke="#10b981" fill="#10b981" fillOpacity={0.1} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Acoustic Emission (dB)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={150}>
              <AreaChart
                data={Array.from({ length: 50 }, (_, i) => ({
                  x: i,
                  value: 45 + Math.random() * 10,
                  baseline: 50,
                }))}
              >
                <Area type="monotone" dataKey="value" stroke="#0891b2" fill="#0891b2" fillOpacity={0.3} />
                <Area type="monotone" dataKey="baseline" stroke="#10b981" fill="#10b981" fillOpacity={0.1} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Detection Configuration</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <Label>AI Sensitivity: {sensitivity[0]}%</Label>
            <Slider value={sensitivity} onValueChange={setSensitivity} max={100} step={1} className="mt-2" />
            <p className="text-xs text-slate-500 mt-1">Higher = more anomalies flagged</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label>Seasonality</Label>
              <Select defaultValue="shift">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">None</SelectItem>
                  <SelectItem value="shift">Shift-wise</SelectItem>
                  <SelectItem value="daily">Daily</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Rolling Window (sec)</Label>
              <Input type="number" value={rollingWindow} onChange={(e) => setRollingWindow(Number(e.target.value))} />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Model Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline">Autoencoder-like</Badge>
            <Badge variant="outline">Change-point aware</Badge>
          </div>
        </CardContent>
      </Card>

      <div className="flex space-x-4">
        <Button variant="outline">
          <Save className="mr-2 h-4 w-4" />
          Save Baseline
        </Button>
        <Button onClick={() => setCurrentStep(3)} className="bg-cyan-600 hover:bg-cyan-700">
          Next: Live Monitor
          <ChevronRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  )

  const LiveMonitorStep = () => {
    const currentData = dataStream.slice(-60)
    const currentScore = currentData.length > 0 ? currentData[currentData.length - 1].anomalyScore : 0
    const currentStatus = getStatusFromScore(currentScore)

    return (
      <div className="p-6 space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Live Monitor</h2>
          <p className="text-slate-600">Real-time monitoring with anomaly detection and alerting.</p>
        </div>

        {currentScore > 60 && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <AlertTriangle className="mr-2 h-4 w-4" />
                <span className="text-red-800 font-medium">
                  Abnormal spindle load pattern detected (possible tool wear/bearing play).
                </span>
              </div>
              <div className="flex space-x-2">
                <Button size="sm" variant="outline">
                  <Mute className="mr-1 h-3 w-3" />
                  Mute 10min
                </Button>
                <Button size="sm" variant="outline">
                  <Check className="mr-1 h-3 w-3" />
                  Acknowledge
                </Button>
                <Button size="sm" onClick={() => setCurrentStep(4)}>
                  Send to Diagnosis
                </Button>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          <div className="lg:col-span-3">
            <Card>
              <CardHeader>
                <CardTitle>Real-time Signals</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={currentData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="timestamp" tickFormatter={(value) => new Date(value).toLocaleTimeString()} />
                    <YAxis yAxisId="power" orientation="left" />
                    <YAxis yAxisId="vibration" orientation="right" />
                    <Tooltip
                      labelFormatter={(value) => new Date(value).toLocaleTimeString()}
                      formatter={(value: any, name: string) => [
                        typeof value === "number" ? value.toFixed(2) : value,
                        name,
                      ]}
                    />
                    <Line
                      yAxisId="power"
                      type="monotone"
                      dataKey="spindlePower"
                      stroke="#0891b2"
                      name="Spindle Power (kW)"
                      strokeWidth={2}
                    />
                    <Line
                      yAxisId="vibration"
                      type="monotone"
                      dataKey="vibrationRMS"
                      stroke="#10b981"
                      name="Vibration RMS (g)"
                      strokeWidth={2}
                    />
                    <Line
                      yAxisId="vibration"
                      type="monotone"
                      dataKey="acousticEmission"
                      stroke="#f59e0b"
                      name="Acoustic Emission (dB)"
                      strokeWidth={2}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <div>
            <Card>
              <CardHeader>
                <CardTitle className="text-center">Anomaly Score</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className="relative w-32 h-32 mx-auto mb-4">
                  <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 36 36">
                    <path
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="#e5e7eb"
                      strokeWidth="2"
                    />
                    <path
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke={currentScore > 60 ? "#ef4444" : currentScore > 35 ? "#f59e0b" : "#10b981"}
                      strokeWidth="2"
                      strokeDasharray={`${currentScore}, 100`}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-2xl font-bold">{Math.round(currentScore)}</span>
                  </div>
                </div>
                <Badge className={getStatusColor(currentStatus)}>{currentStatus}</Badge>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Test Anomaly Injection</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button
                variant="outline"
                className="w-full justify-start bg-transparent"
                onClick={() => setActiveAnomalyType(activeAnomalyType === "tool-break" ? null : "tool-break")}
              >
                <AlertTriangle className="mr-2 h-4 w-4" />
                Sudden Tool Break
                {activeAnomalyType === "tool-break" && <Badge className="ml-auto">Active</Badge>}
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start bg-transparent"
                onClick={() => setActiveAnomalyType(activeAnomalyType === "tool-wear" ? null : "tool-wear")}
              >
                <TrendingUp className="mr-2 h-4 w-4" />
                Gradual Tool Wear
                {activeAnomalyType === "tool-wear" && <Badge className="ml-auto">Active</Badge>}
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start bg-transparent"
                onClick={() => setActiveAnomalyType(activeAnomalyType === "bearing-defect" ? null : "bearing-defect")}
              >
                <Activity className="mr-2 h-4 w-4" />
                Bearing Defect
                {activeAnomalyType === "bearing-defect" && <Badge className="ml-auto">Active</Badge>}
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Cycles</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {cycles.map((cycle) => (
                  <div key={cycle.cycleId} className="flex items-center justify-between p-2 bg-slate-50 rounded">
                    <div className="text-sm">
                      <div className="font-medium">{cycle.cycleId}</div>
                      <div className="text-slate-500">{cycle.timestamp}</div>
                    </div>
                    <div className="text-right text-sm">
                      <div>Score: {cycle.anomalyScore}</div>
                      <Badge className={getStatusColor(cycle.status)} size="sm">
                        {cycle.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <Button onClick={() => setCurrentStep(4)} className="bg-cyan-600 hover:bg-cyan-700">
          Next: AI Diagnosis
          <ChevronRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    )
  }

  const DiagnosisStep = () => (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Diagnosis</h2>
        <p className="text-slate-600">Automated root cause analysis and recommendations.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Tabs defaultValue="signals" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTab value="signals">Signals</TabsTab>
              <TabsTab value="spectral">Spectral</TabsTab>
              <TabsTab value="timeline">Timeline</TabsTab>
            </TabsList>

            <TabsContent value="signals" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Signal Analysis</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={dataStream.slice(-100)}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="timestamp" tickFormatter={(value) => new Date(value).toLocaleTimeString()} />
                      <YAxis />
                      <Tooltip />
                      <Line type="monotone" dataKey="spindlePower" stroke="#0891b2" name="Power" />
                      <Line type="monotone" dataKey="vibrationRMS" stroke="#10b981" name="Vibration" />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="spectral" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Frequency Analysis</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart
                      data={Array.from({ length: 20 }, (_, i) => ({
                        freq: i * 50,
                        magnitude: Math.random() * 100 + (i === 8 ? 150 : 0),
                      }))}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="freq" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="magnitude" fill="#0891b2" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="timeline" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Event Timeline</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm">Stream started - {new Date().toLocaleTimeString()}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="text-sm">Baseline applied - {new Date().toLocaleTimeString()}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                      <span className="text-sm">Anomaly detected - {new Date().toLocaleTimeString()}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>Root-Cause Hypothesis</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-3 bg-blue-50 rounded-lg">
                <h4 className="font-medium text-blue-800">Likely tool wear</h4>
                <p className="text-sm text-blue-600 mt-1">Due to increasing Power & Vibration coherence</p>
              </div>

              <div>
                <Label className="text-sm font-medium">Confidence</Label>
                <div className="flex items-center space-x-2 mt-1">
                  <Progress value={78} className="flex-1" />
                  <span className="text-sm font-medium">0.78</span>
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium">Contributing Signals</Label>
                <div className="space-y-2 mt-2">
                  <div className="flex justify-between text-sm">
                    <span>Power</span>
                    <span className="text-red-600">+12%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Vibration RMS</span>
                    <span className="text-red-600">+18%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>AE Spikes</span>
                    <span className="text-yellow-600">Detected</span>
                  </div>
                </div>
              </div>

              <Badge className="bg-yellow-100 text-yellow-800">Parts-Quality Risk: Medium</Badge>
              <p className="text-xs text-slate-500">Surface finish drift likely; consider QC pull.</p>
            </CardContent>
          </Card>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Diagnosis Report</CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea
            readOnly
            value="Hypothesis: Progressive tool wear indicated by correlated rise in spindle power (+12%) and vibration RMS (+18%) relative to the 30-day baseline. AE spikes coincide with load transitions. Recommendation: Reduce feedrate by 10% and schedule tool change at next feasible downtime window."
            className="min-h-[100px]"
          />
          <Button className="mt-4 bg-transparent" variant="outline">
            <FileText className="mr-2 h-4 w-4" />
            Generate Diagnosis Note
          </Button>
        </CardContent>
      </Card>

      <Button onClick={() => setCurrentStep(5)} className="bg-cyan-600 hover:bg-cyan-700">
        Next: Auto-Remediation
        <ChevronRight className="ml-2 h-4 w-4" />
      </Button>
    </div>
  )

  const RemediationStep = () => (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Auto-Remediation</h2>
        <p className="text-slate-600">Automated corrective actions and maintenance scheduling.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Pause className="mr-2 h-4 w-4" />
              Auto-Pause Machine
            </CardTitle>
            <CardDescription>Safely pause machine operation to prevent damage</CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              className="w-full"
              onClick={() => simulateRemediation("pause")}
              disabled={remediationProgress["pause"] > 0}
            >
              {remediationProgress["pause"] > 0 ? "Processing..." : "Execute"}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <ArrowDown className="mr-2 h-4 w-4" />
              Reduce Feedrate -10%
            </CardTitle>
            <CardDescription>Automatically adjust CNC parameters to reduce load</CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              className="w-full"
              onClick={() => simulateRemediation("feedrate")}
              disabled={remediationProgress["feedrate"] > 0}
            >
              {remediationProgress["feedrate"] > 0 ? "Processing..." : "Execute"}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Wrench className="mr-2 h-4 w-4" />
              Schedule Tool Change
            </CardTitle>
            <CardDescription>Create maintenance ticket for tool replacement</CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              className="w-full"
              onClick={() => simulateRemediation("tool-change")}
              disabled={remediationProgress["tool-change"] > 0}
            >
              {remediationProgress["tool-change"] > 0 ? "Processing..." : "Execute"}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <FileText className="mr-2 h-4 w-4" />
              Create Work Order
            </CardTitle>
            <CardDescription>Generate comprehensive maintenance work order</CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              className="w-full"
              onClick={() => simulateRemediation("work-order")}
              disabled={remediationProgress["work-order"] > 0}
            >
              {remediationProgress["work-order"] > 0 ? "Processing..." : "Execute"}
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Integration Endpoints</CardTitle>
          <CardDescription>Configured webhook endpoints for external systems</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="flex items-center justify-between p-2 bg-slate-50 rounded">
            <span className="text-sm font-mono">POST /hooks/maintenance</span>
            <Badge variant="outline">Ready</Badge>
          </div>
          <div className="flex items-center justify-between p-2 bg-slate-50 rounded">
            <span className="text-sm font-mono">POST /hooks/cnc/command</span>
            <Badge variant="outline">Ready</Badge>
          </div>
        </CardContent>
      </Card>

      <Button onClick={() => setCurrentStep(6)} className="bg-cyan-600 hover:bg-cyan-700">
        Next: Incident Review
        <ChevronRight className="ml-2 h-4 w-4" />
      </Button>

      {/* Remediation Progress Modal */}
      <Dialog open={!!showRemediationModal} onOpenChange={() => setShowRemediationModal(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Executing Remediation</DialogTitle>
            <DialogDescription>Processing automated remediation steps...</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Progress</span>
                <span>{Math.round(remediationProgress[showRemediationModal || ""] || 0)}%</span>
              </div>
              <Progress value={remediationProgress[showRemediationModal || ""] || 0} />
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4" />
                <span>Validate production window</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4" />
                <span>Generate maintenance ticket</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4" />
                <span>Push CNC command</span>
              </div>
              <div className="flex items-center space-x-2">
                <Circle className="h-4 w-4 text-slate-300" />
                <span>Verify signal stabilization</span>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )

  const IncidentReviewStep = () => (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Incident Review</h2>
        <p className="text-slate-600">Review completed incidents and generate reports.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Incident Timeline</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <div>
                  <div className="font-medium">Detection</div>
                  <div className="text-sm text-slate-500">Anomaly score exceeded threshold</div>
                  <div className="text-xs text-slate-400">{new Date().toLocaleString()}</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                <div>
                  <div className="font-medium">Diagnosis</div>
                  <div className="text-sm text-slate-500">AI identified tool wear pattern</div>
                  <div className="text-xs text-slate-400">{new Date().toLocaleString()}</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                <div>
                  <div className="font-medium">Remediation</div>
                  <div className="text-sm text-slate-500">Feedrate reduced, tool change scheduled</div>
                  <div className="text-xs text-slate-400">{new Date().toLocaleString()}</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <div>
                  <div className="font-medium">Verification</div>
                  <div className="text-sm text-slate-500">Signals stabilized, incident resolved</div>
                  <div className="text-xs text-slate-400">{new Date().toLocaleString()}</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Incident Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <Label>Machine</Label>
                <div className="font-medium">{selectedMachine}</div>
              </div>
              <div>
                <Label>Shift</Label>
                <div className="font-medium">{selectedShift}</div>
              </div>
              <div>
                <Label>Peak Score</Label>
                <div className="font-medium text-red-600">87.3</div>
              </div>
              <div>
                <Label>Root Cause</Label>
                <div className="font-medium">Tool Wear</div>
              </div>
              <div>
                <Label>Actions Taken</Label>
                <div className="font-medium">Feedrate Reduction</div>
              </div>
              <div>
                <Label>Downtime Avoided</Label>
                <div className="font-medium text-green-600">45 minutes</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex space-x-4">
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Download Anomaly Report (PDF)
        </Button>
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Export CSV Data
        </Button>
        <Button
          onClick={() => {
            setDataStream([])
            setCycles([])
            setAlerts([])
            setCurrentStep(0)
          }}
        >
          <RotateCcw className="mr-2 h-4 w-4" />
          Start New Session
        </Button>
      </div>

      <Button onClick={() => setCurrentStep(7)} className="bg-cyan-600 hover:bg-cyan-700">
        Next: Settings
        <ChevronRight className="ml-2 h-4 w-4" />
      </Button>
    </div>
  )

  const SettingsStep = () => (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Settings</h2>
        <p className="text-slate-600">Configure system settings and preferences.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Branding</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Company Logo</Label>
              <div className="flex items-center space-x-4 mt-2">
                <Image src={companyLogo || "/placeholder.svg"} alt="Logo" width={80} height={30} />
                <Button variant="outline" size="sm">
                  <Upload className="mr-2 h-4 w-4" />
                  Upload New
                </Button>
              </div>
            </div>
            <div>
              <Label>Primary Color</Label>
              <Input
                type="color"
                value={primaryColor}
                onChange={(e) => setPrimaryColor(e.target.value)}
                className="w-20 h-10 mt-2"
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Baseline Management</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Saved Baselines</Label>
              <Select defaultValue="july-day">
                <SelectTrigger className="mt-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="july-day">July-Day-Shift</SelectItem>
                  <SelectItem value="july-evening">July-Evening-Shift</SelectItem>
                  <SelectItem value="august-day">August-Day-Shift</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex space-x-2">
              <Button variant="outline" size="sm">
                Save Current
              </Button>
              <Button variant="outline" size="sm">
                Load Selected
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Alerting</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Alert Threshold</Label>
              <Slider defaultValue={[60]} max={100} step={1} className="mt-2" />
            </div>
            <div>
              <Label>Min Gap Between Alerts (minutes)</Label>
              <Input type="number" defaultValue="5" className="mt-2" />
            </div>
            <div>
              <Label>Email Recipients</Label>
              <Textarea placeholder="maintenance@company.com, operator@company.com" className="mt-2" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Data & Demo</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Data Retention Window</Label>
              <Select defaultValue="7d">
                <SelectTrigger className="mt-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="24h">24 Hours</SelectItem>
                  <SelectItem value="7d">7 Days</SelectItem>
                  <SelectItem value="30d">30 Days</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center space-x-2">
              <Switch defaultChecked />
              <Label>Demo Mode (Auto-inject anomalies)</Label>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )

  // Render current step
  const renderCurrentStep = () => {
    switch (currentStep) {
      case 0:
        return <OverviewStep />
      case 1:
        return <DataConnectStep />
      case 2:
        return <BaselineStep />
      case 3:
        return <LiveMonitorStep />
      case 4:
        return <DiagnosisStep />
      case 5:
        return <RemediationStep />
      case 6:
        return <IncidentReviewStep />
      case 7:
        return <SettingsStep />
      default:
        return <OverviewStep />
    }
  }

  if (!isStarted) {
    return <LandingPage />
  }

  return (
    <div className="flex h-screen bg-slate-50">
      <Navigation />
      <div className="flex-1 flex flex-col">
        <TopBar />
        <main className="flex-1 overflow-y-auto">{renderCurrentStep()}</main>
      </div>
    </div>
  )
}
