"use client";

import { Users, BarChart3 } from "lucide-react";
import { ReportCard } from "./report-card";

export function ReportSelection() {
  const reports = [
    {
      id: "usuarios",
      title: "Reporte de Usuarios",
      description:
        "Visualiza datos de usuarios registrados, actividad y estadísticas de uso.",
      icon: Users,
      color: "text-[#FFCC00]",
    },
    {
      id: "ingresos",
      title: "Reporte de Ingresos y Salidas",
      description:
        "Accede a información sobre transacciones, flujos de capital y análisis financiero.",
      icon: BarChart3,
      color: "text-[#FFCC00]",
    },
  ];

  return (
    <div className="w-full max-w-4xl">
      <div className="mb-12 text-center">
        <h2 className="text-3xl font-bold text-foreground mb-3">
          Selecciona un Reporte
        </h2>
        <p className="text-muted-foreground text-base">
          Elige el tipo de reporte que deseas visualizar
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {reports.map((report) => (
          <ReportCard
            key={report.id}
            title={report.title}
            description={report.description}
            icon={report.icon}
            iconColor={report.color}
          />
        ))}
      </div>
    </div>
  );
}
