import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Clock, TrendingUp, FileText, Upload, Check } from 'lucide-react'
import Image from "next/image"

interface DashboardProps {
  onStartNew: () => void
  onGoToMain: () => void
}

export default function Dashboard({ onStartNew, onGoToMain }: DashboardProps) {
  const recentActivities = [
    {
      id: 1,
      poNumber: "PO-20250801-001",
      vendor: "Global Supplies Ltd.",
      amount: "₹27,50,000",
      status: "Completed",
      date: "01-Aug-2025",
      time: "14:30",
      processedBy: "AI Agent",
      approver: "David Kumar"
    },
    {
      id: 2,
      poNumber: "PO-20250731-045",
      vendor: "Tech Components Inc.",
      amount: "₹15,75,000",
      status: "Pending Approval",
      date: "31-Jul-2025",
      time: "11:45",
      processedBy: "AI Agent",
      approver: "Sarah Johnson"
    },
    {
      id: 3,
      poNumber: "PO-20250730-032",
      vendor: "Industrial Parts Co.",
      amount: "₹8,25,000",
      status: "Completed",
      date: "30-Jul-2025",
      time: "16:20",
      processedBy: "AI Agent",
      approver: "Michael Chen"
    },
    {
      id: 4,
      poNumber: "PO-20250729-018",
      vendor: "Machinery Solutions",
      amount: "₹42,00,000",
      status: "Completed",
      date: "29-Jul-2025",
      time: "09:15",
      processedBy: "AI Agent",
      approver: "David Kumar"
    },
    {
      id: 5,
      poNumber: "PO-20250728-007",
      vendor: "Supply Chain Partners",
      amount: "₹19,80,000",
      status: "Rejected",
      date: "28-Jul-2025",
      time: "13:50",
      processedBy: "AI Agent",
      approver: "Sarah Johnson"
    },
    {
      id: 6,
      poNumber: "PO-20250727-063",
      vendor: "Global Supplies Ltd.",
      amount: "₹33,25,000",
      status: "Completed",
      date: "27-Jul-2025",
      time: "10:30",
      processedBy: "AI Agent",
      approver: "Michael Chen"
    },
    {
      id: 7,
      poNumber: "PO-20250726-041",
      vendor: "Electronics Hub",
      amount: "₹12,40,000",
      status: "Completed",
      date: "26-Jul-2025",
      time: "15:45",
      processedBy: "AI Agent",
      approver: "David Kumar"
    },
    {
      id: 8,
      poNumber: "PO-20250725-029",
      vendor: "Raw Materials Ltd.",
      amount: "₹21,60,000",
      status: "Pending Approval",
      date: "25-Jul-2025",
      time: "12:20",
      processedBy: "AI Agent",
      approver: "Sarah Johnson"
    }
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Completed':
        return <Badge className="bg-green-100 text-green-800">Completed</Badge>
      case 'Pending Approval':
        return <Badge className="bg-yellow-100 text-yellow-800">Pending Approval</Badge>
      case 'Rejected':
        return <Badge className="bg-red-100 text-red-800">Rejected</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Image
              src="/trigent-logo.svg"
              alt="Trigent Softwares"
              width={120}
              height={24}
              className="h-6 w-auto"
            />
            <div className="h-6 w-px bg-gray-300" />
            <h1 className="text-2xl font-bold text-gray-900">PO Processing Dashboard</h1>
          </div>
          <div className="flex gap-3">
            <Button 
              onClick={onGoToMain}
              variant="outline"
              className="border-gray-300 hover:bg-gray-50"
            >
              Back to Main Page
            </Button>
            <Button 
              onClick={onStartNew}
              className="bg-blue-600 hover:bg-blue-700"
            >
              Start New Process
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-8">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Success Message */}
          <Card className="bg-green-50 border-green-200">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <Check className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-green-900">Process Completed Successfully!</h2>
                  <p className="text-green-700">PO-20250801-001 has been processed and routed for final approval.</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Statistics Cards */}
          <div className="grid md:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <FileText className="h-5 w-5 text-blue-600" />
                  Total POs
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-gray-900">127</div>
                <p className="text-sm text-gray-600">This month</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  Completed
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-600">98</div>
                <p className="text-sm text-gray-600">77% success rate</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Clock className="h-5 w-5 text-yellow-600" />
                  Pending
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-yellow-600">23</div>
                <p className="text-sm text-gray-600">Awaiting approval</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-purple-600" />
                  Avg. Time
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-purple-600">2.4h</div>
                <p className="text-sm text-gray-600">45% faster</p>
              </CardContent>
            </Card>
          </div>

          {/* Recent Activities Table */}
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">Recent PO Processing Activities</CardTitle>
              <CardDescription>Latest purchase orders processed by the AI agent</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-medium text-gray-700">PO Number</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Vendor</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Amount</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Status</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Date & Time</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Processed By</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Approver</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentActivities.map((activity) => (
                      <tr key={activity.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4">
                          <span className="font-medium text-blue-600">{activity.poNumber}</span>
                        </td>
                        <td className="py-3 px-4 text-gray-900">{activity.vendor}</td>
                        <td className="py-3 px-4 font-medium text-gray-900">{activity.amount}</td>
                        <td className="py-3 px-4">{getStatusBadge(activity.status)}</td>
                        <td className="py-3 px-4 text-gray-600">
                          <div>{activity.date}</div>
                          <div className="text-sm text-gray-500">{activity.time}</div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                              <span className="text-xs font-medium text-blue-600">AI</span>
                            </div>
                            <span className="text-sm text-gray-600">{activity.processedBy}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-gray-600">{activity.approver}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                <Button 
                  onClick={onStartNew}
                  className="bg-blue-600 hover:bg-blue-700 h-12"
                >
                  <Upload className="h-4 w-4 mr-2" />
                  Process New PO
                </Button>
                <Button 
                  variant="outline"
                  className="h-12"
                >
                  <FileText className="h-4 w-4 mr-2" />
                  View All POs
                </Button>
                <Button 
                  variant="outline"
                  className="h-12"
                >
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Analytics Report
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
