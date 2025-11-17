'use client'

import { Bell, User } from 'lucide-react'

export default function ReportHeader() {
  return (
    <header className="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between">
      <div></div>
      <div className="flex items-center gap-6">
        <button className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
          <Bell size={20} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-[#FFCC00] rounded-full"></span>
        </button>
        <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
          <User size={20} />
        </button>
      </div>
    </header>
  )
}
