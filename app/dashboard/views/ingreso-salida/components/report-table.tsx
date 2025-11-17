'use client'

import { ChevronDown, Download } from 'lucide-react'

export default function ReportTable() {
  const reportData = [
    {
      id: 1,
      date: '15/11/2024',
      time: '09:30 AM',
      user: 'Carlos López',
      role: 'Supervisor',
      amount: '$5,234.50',
      type: 'Ingreso',
    },
    {
      id: 2,
      date: '15/11/2024',
      time: '10:15 AM',
      user: 'Ana García',
      role: 'Operador',
      amount: '$1,200.00',
      type: 'Salida',
    },
    {
      id: 3,
      date: '14/11/2024',
      time: '02:45 PM',
      user: 'Miguel Rodríguez',
      role: 'Admin',
      amount: '$8,900.75',
      type: 'Ingreso',
    },
    {
      id: 4,
      date: '14/11/2024',
      time: '04:20 PM',
      user: 'Laura Martínez',
      role: 'Auditor',
      amount: '$3,450.25',
      type: 'Salida',
    },
    {
      id: 5,
      date: '13/11/2024',
      time: '11:00 AM',
      user: 'Diego Fernández',
      role: 'Operador',
      amount: '$2,100.00',
      type: 'Ingreso',
    },
  ]

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      {/* Table Header with Title and Export */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-[#1B4FFF]">Registro de Transacciones</h3>
        <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors">
          <Download size={16} />
          <span>Exportar</span>
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-6 py-4 text-left">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-[#1B4FFF]">Fecha</span>
                  <ChevronDown size={14} className="text-gray-400" />
                </div>
              </th>
              <th className="px-6 py-4 text-left">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-[#1B4FFF]">Hora</span>
                  <ChevronDown size={14} className="text-gray-400" />
                </div>
              </th>
              <th className="px-6 py-4 text-left">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-[#1B4FFF]">Usuario</span>
                  <ChevronDown size={14} className="text-gray-400" />
                </div>
              </th>
              <th className="px-6 py-4 text-left">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-[#1B4FFF]">Rol</span>
                  <ChevronDown size={14} className="text-gray-400" />
                </div>
              </th>
              <th className="px-6 py-4 text-left">
                <span className="text-sm font-semibold text-[#1B4FFF]">Monto</span>
              </th>
              <th className="px-6 py-4 text-left">
                <span className="text-sm font-semibold text-[#1B4FFF]">Tipo</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {reportData.map((row, index) => (
              <tr
                key={row.id}
                className={`border-b border-gray-100 hover:bg-gray-50 transition-colors ${
                  index % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'
                }`}
              >
                <td className="px-6 py-4">
                  <span className="text-sm text-gray-700 font-medium">{row.date}</span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-gray-600">{row.time}</span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-gray-700 font-medium">{row.user}</span>
                </td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-[#1B4FFF]">
                    {row.role}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`text-sm font-semibold ${
                      row.type === 'Ingreso' ? 'text-green-600' : 'text-red-600'
                    }`}
                  >
                    {row.amount}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                      row.type === 'Ingreso'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {row.type}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200 bg-gray-50">
        <span className="text-sm text-gray-600">
          Mostrando <span className="font-semibold text-gray-900">1</span> a{' '}
          <span className="font-semibold text-gray-900">5</span> de{' '}
          <span className="font-semibold text-gray-900">127</span> registros
        </span>
        <div className="flex gap-2">
          <button className="px-3 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors text-sm">
            ← Anterior
          </button>
          <button className="px-3 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors text-sm">
            Siguiente →
          </button>
        </div>
      </div>
    </div>
  )
}
