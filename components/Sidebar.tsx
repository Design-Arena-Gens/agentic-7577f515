import { LayoutDashboard, FileText, ClipboardCheck, TrendingUp } from 'lucide-react'

interface SidebarProps {
  activeTab: string
  setActiveTab: (tab: string) => void
}

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
    { id: 'register', name: 'Risk Register', icon: FileText },
    { id: 'assessment', name: 'Risk Assessment', icon: ClipboardCheck },
    { id: 'analytics', name: 'Portfolio Analytics', icon: TrendingUp },
  ]

  return (
    <div className="w-64 bg-slate-900 text-white flex flex-col">
      <div className="p-6 border-b border-slate-700">
        <h1 className="text-2xl font-bold">Risk Manager</h1>
        <p className="text-sm text-slate-400 mt-1">Enterprise Risk Platform</p>
      </div>

      <nav className="flex-1 p-4">
        {menuItems.map((item) => {
          const Icon = item.icon
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-colors ${
                activeTab === item.id
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </button>
          )
        })}
      </nav>

      <div className="p-4 border-t border-slate-700 text-sm text-slate-400">
        <p>© 2025 Risk Management Platform</p>
      </div>
    </div>
  )
}
