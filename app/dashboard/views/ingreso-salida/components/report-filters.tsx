'use client'

import { ChevronDown, Filter } from 'lucide-react'

interface FilterState {
  month: string
  dayOfWeek: string
  user: string
  role: string
}

export default function ReportFilters({
  filters,
  setFilters,
}: {
  filters: FilterState
  setFilters: (filters: FilterState) => void
}) {
  const months = [
    'Enero',
    'Febrero',
    'Marzo',
    'Abril',
    'Mayo',
    'Junio',
    'Julio',
    'Agosto',
    'Septiembre',
    'Octubre',
    'Noviembre',
    'Diciembre',
  ]
  const daysOfWeek = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo']
  const users = ['Usuario 1', 'Usuario 2', 'Usuario 3', 'Usuario 4']
  const roles = ['Admin', 'Supervisor', 'Operador', 'Auditor']

  const FilterSelect = ({
    label,
    options,
    value,
    onChange,
  }: {
    label: string
    options: string[]
    value: string
    onChange: (val: string) => void
  }) => (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium text-[#0A1A2F]">{label}</label>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full appearance-none bg-white border border-gray-200 rounded-lg px-4 py-2 text-sm text-gray-700 pr-10 focus:outline-none focus:ring-2 focus:ring-[#1B4FFF] focus:border-transparent transition-all cursor-pointer"
        >
          <option value="">{`Selecciona ${label.toLowerCase()}`}</option>
          {options.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        <ChevronDown
          size={16}
          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"
        />
      </div>
    </div>
  )

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-6">
        <Filter size={20} className="text-[#1B4FFF]" />
        <h2 className="text-lg font-semibold text-[#0A1A2F]">Filtros</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <FilterSelect
          label="Mes"
          options={months}
          value={filters.month}
          onChange={(val) => setFilters({ ...filters, month: val })}
        />
        <FilterSelect
          label="Día de la Semana"
          options={daysOfWeek}
          value={filters.dayOfWeek}
          onChange={(val) => setFilters({ ...filters, dayOfWeek: val })}
        />
        <FilterSelect
          label="Usuario"
          options={users}
          value={filters.user}
          onChange={(val) => setFilters({ ...filters, user: val })}
        />
        <FilterSelect
          label="Rol"
          options={roles}
          value={filters.role}
          onChange={(val) => setFilters({ ...filters, role: val })}
        />
      </div>

      <div className="flex gap-3 mt-6">
        <button className="px-6 py-2 bg-[#1B4FFF] text-white rounded-lg font-medium hover:shadow-lg transition-shadow">
          Filtrar
        </button>
        <button className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors">
          Limpiar
        </button>
      </div>
    </div>
  )
}
