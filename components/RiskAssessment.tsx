'use client'

import { useState } from 'react'
import { Save, AlertCircle } from 'lucide-react'

export default function RiskAssessment() {
  const [formData, setFormData] = useState({
    riskTitle: '',
    category: '',
    description: '',
    likelihood: '',
    impact: '',
    owner: '',
    mitigation: '',
  })

  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({
        riskTitle: '',
        category: '',
        description: '',
        likelihood: '',
        impact: '',
        owner: '',
        mitigation: '',
      })
    }, 3000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const getRiskScore = () => {
    if (!formData.likelihood || !formData.impact) return 0
    const likelihood = parseInt(formData.likelihood)
    const impact = parseInt(formData.impact)
    return likelihood * impact
  }

  const getRiskLevel = (score: number) => {
    if (score >= 16) return { label: 'Critical', color: 'red' }
    if (score >= 10) return { label: 'High', color: 'orange' }
    if (score >= 5) return { label: 'Medium', color: 'yellow' }
    return { label: 'Low', color: 'green' }
  }

  const score = getRiskScore()
  const riskLevel = getRiskLevel(score)

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Risk Assessment</h1>
        <p className="text-gray-600 mt-2">Evaluate and document new risks</p>
      </div>

      {submitted && (
        <div className="mb-6 bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg flex items-center gap-2">
          <AlertCircle size={20} />
          <span>Risk assessment submitted successfully!</span>
        </div>
      )}

      <div className="bg-white rounded-lg shadow">
        <form onSubmit={handleSubmit} className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="lg:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Risk Title *
              </label>
              <input
                type="text"
                name="riskTitle"
                value={formData.riskTitle}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter a clear, concise risk title"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Risk Category *
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select category</option>
                <option value="market">Market Risk</option>
                <option value="credit">Credit Risk</option>
                <option value="operational">Operational Risk</option>
                <option value="liquidity">Liquidity Risk</option>
                <option value="compliance">Compliance Risk</option>
                <option value="strategic">Strategic Risk</option>
                <option value="reputational">Reputational Risk</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Risk Owner *
              </label>
              <input
                type="text"
                name="owner"
                value={formData.owner}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Name or department"
              />
            </div>

            <div className="lg:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Risk Description *
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Provide a detailed description of the risk, including potential causes and consequences"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Likelihood (1-5) *
              </label>
              <select
                name="likelihood"
                value={formData.likelihood}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select likelihood</option>
                <option value="1">1 - Rare (&lt;10%)</option>
                <option value="2">2 - Unlikely (10-30%)</option>
                <option value="3">3 - Possible (30-50%)</option>
                <option value="4">4 - Likely (50-80%)</option>
                <option value="5">5 - Almost Certain (&gt;80%)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Impact (1-5) *
              </label>
              <select
                name="impact"
                value={formData.impact}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select impact</option>
                <option value="1">1 - Insignificant (&lt;$100K)</option>
                <option value="2">2 - Minor ($100K-$500K)</option>
                <option value="3">3 - Moderate ($500K-$2M)</option>
                <option value="4">4 - Major ($2M-$10M)</option>
                <option value="5">5 - Severe (&gt;$10M)</option>
              </select>
            </div>

            {score > 0 && (
              <div className="lg:col-span-2">
                <div className={`p-4 rounded-lg border-2 bg-${riskLevel.color}-50 border-${riskLevel.color}-300`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-700">Risk Score</p>
                      <p className="text-2xl font-bold text-gray-900">{score}</p>
                    </div>
                    <div className={`px-4 py-2 rounded-lg bg-${riskLevel.color}-500 text-white font-semibold`}>
                      {riskLevel.label}
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="lg:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Mitigation Strategy *
              </label>
              <textarea
                name="mitigation"
                value={formData.mitigation}
                onChange={handleChange}
                required
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Describe planned actions to mitigate or manage this risk"
              />
            </div>
          </div>

          <div className="mt-6 flex justify-end gap-4">
            <button
              type="button"
              onClick={() => setFormData({
                riskTitle: '',
                category: '',
                description: '',
                likelihood: '',
                impact: '',
                owner: '',
                mitigation: '',
              })}
              className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Reset
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
            >
              <Save size={20} />
              Submit Assessment
            </button>
          </div>
        </form>
      </div>

      {/* Risk Matrix Reference */}
      <div className="mt-8 bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Risk Assessment Matrix</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr>
                <th className="border border-gray-300 px-4 py-2 bg-gray-100">Impact →<br/>Likelihood ↓</th>
                <th className="border border-gray-300 px-4 py-2 bg-gray-100">1 - Insignificant</th>
                <th className="border border-gray-300 px-4 py-2 bg-gray-100">2 - Minor</th>
                <th className="border border-gray-300 px-4 py-2 bg-gray-100">3 - Moderate</th>
                <th className="border border-gray-300 px-4 py-2 bg-gray-100">4 - Major</th>
                <th className="border border-gray-300 px-4 py-2 bg-gray-100">5 - Severe</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 px-4 py-2 font-medium">5 - Almost Certain</td>
                <td className="border border-gray-300 px-4 py-2 bg-yellow-200">5</td>
                <td className="border border-gray-300 px-4 py-2 bg-orange-200">10</td>
                <td className="border border-gray-300 px-4 py-2 bg-orange-300">15</td>
                <td className="border border-gray-300 px-4 py-2 bg-red-300">20</td>
                <td className="border border-gray-300 px-4 py-2 bg-red-500">25</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2 font-medium">4 - Likely</td>
                <td className="border border-gray-300 px-4 py-2 bg-green-200">4</td>
                <td className="border border-gray-300 px-4 py-2 bg-yellow-200">8</td>
                <td className="border border-gray-300 px-4 py-2 bg-orange-200">12</td>
                <td className="border border-gray-300 px-4 py-2 bg-red-300">16</td>
                <td className="border border-gray-300 px-4 py-2 bg-red-400">20</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2 font-medium">3 - Possible</td>
                <td className="border border-gray-300 px-4 py-2 bg-green-200">3</td>
                <td className="border border-gray-300 px-4 py-2 bg-yellow-200">6</td>
                <td className="border border-gray-300 px-4 py-2 bg-yellow-300">9</td>
                <td className="border border-gray-300 px-4 py-2 bg-orange-200">12</td>
                <td className="border border-gray-300 px-4 py-2 bg-orange-300">15</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2 font-medium">2 - Unlikely</td>
                <td className="border border-gray-300 px-4 py-2 bg-green-100">2</td>
                <td className="border border-gray-300 px-4 py-2 bg-green-200">4</td>
                <td className="border border-gray-300 px-4 py-2 bg-yellow-200">6</td>
                <td className="border border-gray-300 px-4 py-2 bg-yellow-300">8</td>
                <td className="border border-gray-300 px-4 py-2 bg-orange-200">10</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2 font-medium">1 - Rare</td>
                <td className="border border-gray-300 px-4 py-2 bg-green-100">1</td>
                <td className="border border-gray-300 px-4 py-2 bg-green-100">2</td>
                <td className="border border-gray-300 px-4 py-2 bg-green-200">3</td>
                <td className="border border-gray-300 px-4 py-2 bg-green-200">4</td>
                <td className="border border-gray-300 px-4 py-2 bg-yellow-200">5</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
