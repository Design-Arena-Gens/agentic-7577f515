'use client'

import { AreaChart, Area, ScatterChart, Scatter, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { TrendingUp, DollarSign, Activity, AlertTriangle } from 'lucide-react'

const varData = [
  { date: '2025-09-01', var95: 7.2, var99: 9.8 },
  { date: '2025-09-05', var95: 7.5, var99: 10.2 },
  { date: '2025-09-10', var95: 8.1, var99: 11.0 },
  { date: '2025-09-15', var95: 7.8, var99: 10.5 },
  { date: '2025-09-20', var95: 8.3, var99: 11.3 },
  { date: '2025-09-25', var95: 8.0, var99: 10.8 },
  { date: '2025-09-30', var95: 8.2, var99: 11.1 },
  { date: '2025-10-05', var95: 7.9, var99: 10.6 },
]

const stressTestData = [
  { scenario: 'Base Case', portfolioValue: 0 },
  { scenario: 'Recession', portfolioValue: -15.2 },
  { scenario: 'Market Crash', portfolioValue: -28.5 },
  { scenario: 'Interest Rate Spike', portfolioValue: -12.8 },
  { scenario: 'Credit Crisis', portfolioValue: -22.3 },
  { scenario: 'Liquidity Shock', portfolioValue: -18.7 },
]

const riskMetricsData = [
  { metric: 'Market Risk', score: 78 },
  { metric: 'Credit Risk', score: 65 },
  { metric: 'Operational Risk', score: 72 },
  { metric: 'Liquidity Risk', score: 58 },
  { metric: 'Concentration Risk', score: 82 },
]

const correlationData = [
  { asset1: 'Equities', asset2: 'Fixed Income', correlation: -0.3 },
  { asset1: 'Equities', asset2: 'Commodities', correlation: 0.4 },
  { asset1: 'Equities', asset2: 'FX', correlation: 0.2 },
  { asset1: 'Fixed Income', asset2: 'Commodities', correlation: -0.1 },
  { asset1: 'Fixed Income', asset2: 'FX', correlation: 0.1 },
  { asset1: 'Commodities', asset2: 'FX', correlation: 0.5 },
]

export default function PortfolioAnalytics() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Portfolio Risk Analytics</h1>
        <p className="text-gray-600 mt-2">Advanced risk metrics and scenario analysis</p>
      </div>

      {/* Key Risk Indicators */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Value at Risk (95%)</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">$8.2M</p>
              <p className="text-sm text-gray-600 mt-1">1-day horizon</p>
            </div>
            <div className="bg-red-100 p-3 rounded-full">
              <TrendingUp className="text-red-600" size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Expected Shortfall</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">$11.5M</p>
              <p className="text-sm text-gray-600 mt-1">Conditional VaR</p>
            </div>
            <div className="bg-orange-100 p-3 rounded-full">
              <AlertTriangle className="text-orange-600" size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Portfolio Beta</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">1.18</p>
              <p className="text-sm text-gray-600 mt-1">Market exposure</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-full">
              <Activity className="text-blue-600" size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Sharpe Ratio</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">1.85</p>
              <p className="text-sm text-gray-600 mt-1">Risk-adjusted return</p>
            </div>
            <div className="bg-green-100 p-3 rounded-full">
              <DollarSign className="text-green-600" size={24} />
            </div>
          </div>
        </div>
      </div>

      {/* VaR Trends */}
      <div className="bg-white rounded-lg shadow p-6 mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Value at Risk Trends ($M)</h3>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={varData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Area type="monotone" dataKey="var95" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} name="VaR 95%" />
            <Area type="monotone" dataKey="var99" stroke="#ef4444" fill="#ef4444" fillOpacity={0.3} name="VaR 99%" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Risk Metrics Radar */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Risk Category Exposure</h3>
          <ResponsiveContainer width="100%" height={350}>
            <RadarChart data={riskMetricsData}>
              <PolarGrid />
              <PolarAngleAxis dataKey="metric" />
              <PolarRadiusAxis angle={90} domain={[0, 100]} />
              <Radar name="Risk Score" dataKey="score" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
              <Tooltip />
              <Legend />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Asset Correlation Matrix</h3>
          <ResponsiveContainer width="100%" height={350}>
            <ScatterChart>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="category" dataKey="asset1" name="Asset 1" />
              <YAxis type="category" dataKey="asset2" name="Asset 2" />
              <Tooltip cursor={{ strokeDasharray: '3 3' }} />
              <Scatter name="Correlation" data={correlationData} fill="#8b5cf6">
                {correlationData.map((entry, index) => (
                  <circle key={index} r={Math.abs(entry.correlation) * 30} fill={entry.correlation > 0 ? '#10b981' : '#ef4444'} />
                ))}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
          <div className="mt-4 flex items-center justify-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-500 rounded-full"></div>
              <span>Positive Correlation</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-500 rounded-full"></div>
              <span>Negative Correlation</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stress Testing */}
      <div className="bg-white rounded-lg shadow p-6 mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Stress Testing Scenarios</h3>
        <div className="space-y-4">
          {stressTestData.map((scenario, index) => (
            <div key={index} className="flex items-center">
              <div className="w-48 text-sm font-medium text-gray-700">
                {scenario.scenario}
              </div>
              <div className="flex-1">
                <div className="flex items-center">
                  <div className="flex-1 bg-gray-200 rounded-full h-8 relative">
                    <div
                      className={`h-8 rounded-full flex items-center justify-end pr-3 text-white text-sm font-semibold ${
                        scenario.portfolioValue === 0 ? 'bg-gray-400' : 'bg-red-500'
                      }`}
                      style={{ width: `${Math.abs(scenario.portfolioValue) * 3.5}%` }}
                    >
                      {scenario.portfolioValue === 0 ? 'Baseline' : `${scenario.portfolioValue}%`}
                    </div>
                  </div>
                  <div className="ml-4 w-20 text-right text-sm font-semibold text-gray-900">
                    {scenario.portfolioValue === 0 ? '$1.2B' : `$${(1200 + (1200 * scenario.portfolioValue / 100)).toFixed(0)}M`}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Additional Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h4 className="text-sm font-semibold text-gray-600 mb-3">Concentration Risk</h4>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Top 10 Holdings</span>
              <span className="font-semibold">42.5%</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Single Largest</span>
              <span className="font-semibold">8.2%</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Sector Concentration</span>
              <span className="font-semibold text-orange-600">High</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h4 className="text-sm font-semibold text-gray-600 mb-3">Liquidity Metrics</h4>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Liquidity Coverage Ratio</span>
              <span className="font-semibold">125%</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Days to Liquidate</span>
              <span className="font-semibold">3.5</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Bid-Ask Spread</span>
              <span className="font-semibold">0.08%</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h4 className="text-sm font-semibold text-gray-600 mb-3">Credit Exposure</h4>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Investment Grade</span>
              <span className="font-semibold">78.3%</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">High Yield</span>
              <span className="font-semibold">15.2%</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Unrated</span>
              <span className="font-semibold">6.5%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
