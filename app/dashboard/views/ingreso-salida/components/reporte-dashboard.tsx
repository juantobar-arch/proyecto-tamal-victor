"use client";

import { useState } from "react";

export default function ReporteDashboard() {
  const [filters, setFilters] = useState({
    month: "",
    dayOfWeek: "",
    user: "",
    role: "",
  });

  return (
    <div className="w-full h-screen bg-white flex flex-col p-4">
      <h1 className="text-2xl font-bold mb-4">Reportes</h1>
      <div className="bg-gray-50 p-4 rounded-lg">
        <p className="text-gray-600">Módulo de reportes en construcción</p>
      </div>

      {/* Content Area */}
      <main className="flex-1 overflow-auto p-8">
        <div className="max-w-7xl mx-auto">
          {/* Title */}
          <h1 className="text-3xl font-bold text-[#0A1A2F] mb-8">
            Reporte de Ingresos y Salidas
          </h1>

          {/* Filters Section */}
          <ReportFilters filters={filters} setFilters={setFilters} />

          {/* Table Section */}
          <div className="mt-8">
            <ReportTable />
          </div>
        </div>
      </main>
    </div>
  );
}
