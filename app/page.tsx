'use client'

import { useState } from 'react'
import Dashboard from '@/components/Dashboard'
import RiskRegister from '@/components/RiskRegister'
import RiskAssessment from '@/components/RiskAssessment'
import PortfolioAnalytics from '@/components/PortfolioAnalytics'
import Sidebar from '@/components/Sidebar'

export default function Home() {
  const [activeTab, setActiveTab] = useState('dashboard')

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="flex-1 overflow-y-auto">
        <div className="p-8">
          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'register' && <RiskRegister />}
          {activeTab === 'assessment' && <RiskAssessment />}
          {activeTab === 'analytics' && <PortfolioAnalytics />}
        </div>
      </main>
    </div>
  )
}
