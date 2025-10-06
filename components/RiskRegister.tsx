'use client'

import { useState } from 'react'
import { Search, Filter, Download, ChevronDown, ChevronUp } from 'lucide-react'

interface Risk {
  id: string
  title: string
  category: string
  owner: string
  likelihood: number
  impact: number
  score: number
  status: string
  lastReview: string
}

const initialRisks: Risk[] = [
  {
    id: 'RISK-001',
    title: 'Interest Rate Volatility',
    category: 'Market Risk',
    owner: 'Treasury Department',
    likelihood: 4,
    impact: 5,
    score: 20,
    status: 'Active',
    lastReview: '2025-09-28'
  },
  {
    id: 'RISK-002',
    title: 'Counterparty Default',
    category: 'Credit Risk',
    owner: 'Credit Risk Team',
    likelihood: 2,
    impact: 5,
    score: 10,
    status: 'Monitoring',
    lastReview: '2025-09-25'
  },
  {
    id: 'RISK-003',
    title: 'System Outage',
    category: 'Operational Risk',
    owner: 'IT Operations',
    likelihood: 3,
    impact: 4,
    score: 12,
    status: 'Mitigating',
    lastReview: '2025-10-01'
  },
  {
    id: 'RISK-004',
    title: 'Regulatory Changes',
    category: 'Compliance Risk',
    owner: 'Legal & Compliance',
    likelihood: 4,
    impact: 3,
    score: 12,
    status: 'Active',
    lastReview: '2025-09-30'
  },
  {
    id: 'RISK-005',
    title: 'Liquidity Crunch',
    category: 'Liquidity Risk',
    owner: 'Treasury Department',
    likelihood: 2,
    impact: 5,
    score: 10,
    status: 'Monitoring',
    lastReview: '2025-09-27'
  },
  {
    id: 'RISK-006',
    title: 'Cyber Security Breach',
    category: 'Operational Risk',
    owner: 'Information Security',
    likelihood: 3,
    impact: 5,
    score: 15,
    status: 'Mitigating',
    lastReview: '2025-10-02'
  },
  {
    id: 'RISK-007',
    title: 'Foreign Exchange Exposure',
    category: 'Market Risk',
    owner: 'Trading Desk',
    likelihood: 3,
    impact: 3,
    score: 9,
    status: 'Active',
    lastReview: '2025-09-29'
  },
  {
    id: 'RISK-008',
    title: 'Key Personnel Loss',
    category: 'Operational Risk',
    owner: 'Human Resources',
    likelihood: 2,
    impact: 3,
    score: 6,
    status: 'Monitoring',
    lastReview: '2025-09-26'
  },
]

export default function RiskRegister() {
  const [risks, setRisks] = useState<Risk[]>(initialRisks)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterCategory, setFilterCategory] = useState('all')
  const [sortConfig, setSortConfig] = useState<{ key: keyof Risk; direction: 'asc' | 'desc' } | null>(null)

  const getRiskLevelColor = (score: number) => {
    if (score >= 16) return 'bg-red-100 text-red-800 border-red-300'
    if (score >= 10) return 'bg-orange-100 text-orange-800 border-orange-300'
    if (score >= 5) return 'bg-yellow-100 text-yellow-800 border-yellow-300'
    return 'bg-green-100 text-green-800 border-green-300'
  }

  const getRiskLevel = (score: number) => {
    if (score >= 16) return 'Critical'
    if (score >= 10) return 'High'
    if (score >= 5) return 'Medium'
    return 'Low'
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-blue-100 text-blue-800'
      case 'Monitoring': return 'bg-gray-100 text-gray-800'
      case 'Mitigating': return 'bg-purple-100 text-purple-800'
      case 'Closed': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const handleSort = (key: keyof Risk) => {
    let direction: 'asc' | 'desc' = 'asc'
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc'
    }
    setSortConfig({ key, direction })

    const sorted = [...risks].sort((a, b) => {
      if (a[key] < b[key]) return direction === 'asc' ? -1 : 1
      if (a[key] > b[key]) return direction === 'asc' ? 1 : -1
      return 0
    })
    setRisks(sorted)
  }

  const filteredRisks = risks.filter(risk => {
    const matchesSearch = risk.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          risk.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          risk.owner.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = filterCategory === 'all' || risk.category === filterCategory
    return matchesSearch && matchesCategory
  })

  const categories = ['all', ...Array.from(new Set(risks.map(r => r.category)))]

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Risk Register</h1>
        <p className="text-gray-600 mt-2">Centralized repository of identified risks</p>
      </div>

      {/* Filters and Actions */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search risks..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div className="flex gap-4">
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>
                    {cat === 'all' ? 'All Categories' : cat}
                  </option>
                ))}
              </select>
            </div>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
              <Download size={20} />
              Export
            </button>
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow p-4 border-l-4 border-red-500">
          <p className="text-sm text-gray-600">Critical</p>
          <p className="text-2xl font-bold text-gray-900">
            {filteredRisks.filter(r => r.score >= 16).length}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-4 border-l-4 border-orange-500">
          <p className="text-sm text-gray-600">High</p>
          <p className="text-2xl font-bold text-gray-900">
            {filteredRisks.filter(r => r.score >= 10 && r.score < 16).length}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-4 border-l-4 border-yellow-500">
          <p className="text-sm text-gray-600">Medium</p>
          <p className="text-2xl font-bold text-gray-900">
            {filteredRisks.filter(r => r.score >= 5 && r.score < 10).length}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-4 border-l-4 border-green-500">
          <p className="text-sm text-gray-600">Low</p>
          <p className="text-2xl font-bold text-gray-900">
            {filteredRisks.filter(r => r.score < 5).length}
          </p>
        </div>
      </div>

      {/* Risk Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100" onClick={() => handleSort('id')}>
                  <div className="flex items-center gap-2">
                    ID
                    {sortConfig?.key === 'id' && (
                      sortConfig.direction === 'asc' ? <ChevronUp size={16} /> : <ChevronDown size={16} />
                    )}
                  </div>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100" onClick={() => handleSort('title')}>
                  <div className="flex items-center gap-2">
                    Risk Title
                    {sortConfig?.key === 'title' && (
                      sortConfig.direction === 'asc' ? <ChevronUp size={16} /> : <ChevronDown size={16} />
                    )}
                  </div>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Owner</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100" onClick={() => handleSort('score')}>
                  <div className="flex items-center gap-2">
                    Risk Score
                    {sortConfig?.key === 'score' && (
                      sortConfig.direction === 'asc' ? <ChevronUp size={16} /> : <ChevronDown size={16} />
                    )}
                  </div>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Review</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredRisks.map((risk) => (
                <tr key={risk.id} className="hover:bg-gray-50 cursor-pointer">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {risk.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {risk.title}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {risk.category}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {risk.owner}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${getRiskLevelColor(risk.score)}`}>
                      {risk.score} - {getRiskLevel(risk.score)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(risk.status)}`}>
                      {risk.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {risk.lastReview}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-4 text-sm text-gray-600">
        Showing {filteredRisks.length} of {risks.length} risks
      </div>
    </div>
  )
}
