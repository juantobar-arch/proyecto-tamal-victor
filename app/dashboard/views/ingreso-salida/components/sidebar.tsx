'use client'

import { BarChart3, Settings, LogOut, Home } from 'lucide-react'

export default function Sidebar() {
  return (
    <aside className="w-64 bg-[#0A1A2F] text-white flex flex-col h-screen fixed left-0 top-0 shadow-lg">
      {/* Logo */}
      <div className="p-6 border-b border-[#1B4FFF]/20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-[#1B4FFF] flex items-center justify-center">
            <BarChart3 size={24} className="text-white" />
          </div>
          <span className="text-xl font-bold">DoF</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <div className="space-y-2">
          <NavItem icon={<Home size={20} />} label="Dashboard" active />
          <NavItem icon={<BarChart3 size={20} />} label="Reportes" />
          <NavItem icon={<Settings size={20} />} label="Configuración" />
        </div>
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-[#1B4FFF]/20">
        <button className="w-full flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-[#1B4FFF]/10 transition-colors text-white">
          <LogOut size={20} />
          <span>Salir</span>
        </button>
      </div>
    </aside>
  )
}

function NavItem({
  icon,
  label,
  active,
}: {
  icon: React.ReactNode
  label: string
  active?: boolean
}) {
  return (
    <button
      className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors ${
        active
          ? 'bg-[#1B4FFF] text-white'
          : 'text-gray-300 hover:bg-[#1B4FFF]/10'
      }`}
    >
      {icon}
      <span className="text-sm font-medium">{label}</span>
    </button>
  )
}
