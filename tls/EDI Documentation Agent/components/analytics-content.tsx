import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"
import { TrendingDown, Users, AlertCircle, BarChart3, PieChartIcon } from "lucide-react"

const kpiData = [
  { title: "Avg onboarding time", value: "5.6 days", trend: "down" },
  { title: "Missing-docs retries", value: "1.2 / carrier", trend: "down" },
  { title: "Post-go-live EDI error rate", value: "0.7%", trend: "down" },
]

const funnelData = [
  { step: "Profile Upload", carriers: 45, percentage: 100 },
  { step: "Extract & Validate", carriers: 42, percentage: 93 },
  { step: "Checklist Generated", carriers: 38, percentage: 84 },
  { step: "Invite Sent", carriers: 35, percentage: 78 },
  { step: "Smoke Test", carriers: 32, percentage: 71 },
  { step: "Onboarded", carriers: 30, percentage: 67 },
]

const errorData = [
  { transaction: "204 Load Tender", errors: 12 },
  { transaction: "214 Status", errors: 8 },
  { transaction: "210 Invoice", errors: 5 },
  { transaction: "997/999 Acks", errors: 3 },
]

const COLORS = ["#3B82F6", "#EF4444", "#10B981", "#F59E0B"]

export function AnalyticsContent() {
  return (
    <div className="max-w-6xl mx-auto p-8 space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {kpiData.map((kpi, index) => {
          const getIcon = (title: string) => {
            if (title.includes("onboarding")) return <Users className="w-5 h-5" />
            if (title.includes("retries")) return <AlertCircle className="w-5 h-5" />
            return <TrendingDown className="w-5 h-5" />
          }

          return (
            <Card key={index} className="border-blue-200 bg-blue-50/30">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-blue-700 flex items-center gap-2">
                  {getIcon(kpi.title)}
                  {kpi.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-blue-900 mb-2">{kpi.value}</div>
                <div className="flex items-center gap-1">
                  <TrendingDown className="w-4 h-4 text-green-600" />
                  <span className="text-sm text-green-600 font-medium">Trending {kpi.trend}</span>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-green-200 bg-green-50/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-green-900">
              <BarChart3 className="w-5 h-5" />
              Onboarding Funnel
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-white p-4 rounded-lg">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={funnelData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="step" angle={-45} textAnchor="end" height={80} />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="carriers" fill="#10B981" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <Card className="mt-4 p-3 bg-white">
              <div className="text-sm text-gray-600">
                <div className="flex justify-between">
                  <span>Conversion Rate:</span>
                  <span className="font-medium text-green-600">67%</span>
                </div>
                <div className="flex justify-between mt-1">
                  <span>Drop-off Rate:</span>
                  <span className="font-medium text-red-600">33%</span>
                </div>
              </div>
            </Card>
          </CardContent>
        </Card>

        <Card className="border-orange-200 bg-orange-50/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-orange-900">
              <PieChartIcon className="w-5 h-5" />
              Errors by Transaction
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-white p-4 rounded-lg">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={errorData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ transaction, percentage }) => `${transaction}: ${percentage}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="errors"
                  >
                    {errorData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <Card className="mt-4 p-3 bg-white">
              <div className="space-y-2">
                {errorData.map((error, index) => (
                  <div key={index} className="flex justify-between text-sm">
                    <span className="text-gray-600">{error.transaction}:</span>
                    <span className="font-medium" style={{ color: COLORS[index % COLORS.length] }}>
                      {error.errors} errors
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
