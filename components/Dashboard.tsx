'use client'

import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { AlertTriangle, TrendingUp, TrendingDown, Shield } from 'lucide-react'

const riskData = [
  { name: 'Market Risk', value: 35, color: '#ef4444' },
  { name: 'Credit Risk', value: 25, color: '#f59e0b' },
  { name: 'Operational Risk', value: 20, color: '#3b82f6' },
  { name: 'Liquidity Risk', value: 12, color: '#8b5cf6' },
  { name: 'Compliance Risk', value: 8, color: '#10b981' },
]

const trendData = [
  { month: 'Jan', risk: 65, target: 70 },
  { month: 'Feb', risk: 68, target: 70 },
  { month: 'Mar', risk: 72, target: 70 },
  { month: 'Apr', risk: 69, target: 70 },
  { month: 'May', risk: 71, target: 70 },
  { month: 'Jun', risk: 67, target: 70 },
]

const exposureData = [
  { category: 'Equities', exposure: 450 },
  { category: 'Fixed Income', exposure: 320 },
  { category: 'Derivatives', exposure: 180 },
  { category: 'Commodities', exposure: 95 },
  { category: 'FX', exposure: 140 },
]

export default function Dashboard() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Risk Dashboard</h1>
        <p className="text-gray-600 mt-2">Real-time overview of enterprise risk metrics</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Risk Score</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">68.5</p>
              <p className="text-sm text-red-600 mt-1 flex items-center gap-1">
                <TrendingUp size={16} /> +2.3% from last month
              </p>
            </div>
            <div className="bg-red-100 p-3 rounded-full">
              <AlertTriangle className="text-red-600" size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Critical Risks</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">12</p>
              <p className="text-sm text-green-600 mt-1 flex items-center gap-1">
                <TrendingDown size={16} /> -3 from last month
              </p>
            </div>
            <div className="bg-orange-100 p-3 rounded-full">
              <AlertTriangle className="text-orange-600" size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">VaR (95%)</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">$8.2M</p>
              <p className="text-sm text-gray-600 mt-1">Daily exposure</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-full">
              <TrendingUp className="text-blue-600" size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Compliance Rate</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">94.2%</p>
              <p className="text-sm text-green-600 mt-1 flex items-center gap-1">
                <TrendingUp size={16} /> +1.5%
              </p>
            </div>
            <div className="bg-green-100 p-3 rounded-full">
              <Shield className="text-green-600" size={24} />
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Risk Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={riskData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {riskData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Risk Score Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="risk" stroke="#ef4444" strokeWidth={2} name="Actual Risk" />
              <Line type="monotone" dataKey="target" stroke="#10b981" strokeWidth={2} strokeDasharray="5 5" name="Target" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Risk Exposure by Asset Class ($M)</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={exposureData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="category" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="exposure" fill="#3b82f6" name="Exposure ($M)" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
