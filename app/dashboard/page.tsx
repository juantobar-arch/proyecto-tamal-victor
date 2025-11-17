"use client";

import {
  LogOut,
  Clock,
  FileText,
  Home,
  ArrowLeft,
} from "lucide-react";
import { useState } from "react";
import { ReportSelection } from "@/components/report-selection";
import { IngresoSalidaView } from "./views/ingreso-salida-view";

type ViewType = "dashboard" | "ingreso-salida" | "reportes";

export default function DashboardPage() {
  const [userName] = useState("Juan García");
  const [lastActivity] = useState("Hoy, 09:30 AM");
  const [currentView, setCurrentView] = useState<ViewType>("dashboard");

  return (
    <div className="flex h-screen bg-background">
      <aside className="w-64 bg-sidebar text-sidebar-foreground flex flex-col border-r border-sidebar-border">
        
        {/* Sidebar Header */}
        <div className="p-6 border-b border-sidebar-border">
          <h1 className="text-2xl font-bold text-sidebar-accent">DoF</h1>
          <p className="text-sm text-sidebar-foreground/70 mt-1">
            Door of Funlam
          </p>
        </div>

        {/* MENU */}
        <nav className="flex-1 p-6 space-y-2">
          
          <button
            onClick={() => setCurrentView("dashboard")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              currentView === "dashboard"
                ? "bg-sidebar-primary text-sidebar-primary-foreground"
                : "text-sidebar-foreground hover:bg-sidebar-hover"
            }`}
          >
            <Home size={20} />
            <span>Panel Principal</span>
          </button>

          <button
            onClick={() => setCurrentView("ingreso-salida")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              currentView === "ingreso-salida"
                ? "bg-sidebar-primary text-sidebar-primary-foreground"
                : "text-sidebar-foreground hover:bg-sidebar-hover"
            }`}
          >
            <Clock size={20} />
            <span>Entrada/Salida</span>
          </button>

          <button
            onClick={() => setCurrentView("reportes")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              currentView === "reportes"
                ? "bg-sidebar-primary text-sidebar-primary-foreground"
                : "text-sidebar-foreground hover:bg-sidebar-hover"
            }`}
          >
            <FileText size={20} />
            <span>Reportes</span>
          </button>

        </nav>

        {/* Footer del Sidebar */}
        <div className="p-4 border-t border-sidebar-border">
          <button className="w-full flex items-center justify-between px-3 py-2 text-sm font-medium rounded-lg hover:bg-sidebar-hover transition-colors">
            <span>Cerrar sesión</span>
            <LogOut className="h-5 w-5" />
          </button>
        </div>
      </aside>

      {/* CONTENIDO PRINCIPAL */}
      <main className="flex-1 overflow-y-auto">
        <div className="p-8">

          {/* DASHBOARD */}
          {currentView === "dashboard" && (
            <div className="max-w-7xl mx-auto">
              <h1 className="text-3xl font-bold text-foreground mb-8">
                Panel de Control
              </h1>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-lg shadow">
                  <h3 className="text-lg font-medium text-foreground">
                    Bienvenido, {userName}
                  </h3>
                  <p className="text-muted-foreground mt-2">
                    Última actividad: {lastActivity}
                  </p>
                </div>

                {/* Acciones Rápidas */}
                <div className="bg-white p-6 rounded-lg shadow">
                  <h3 className="text-lg font-medium text-foreground">
                    Acciones Rápidas
                  </h3>
                  <div className="mt-4 space-y-3">

                    <button
                      onClick={() => setCurrentView("ingreso-salida")}
                      className="w-full text-left p-3 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors"
                    >
                      Registrar Entrada/Salida
                    </button>

                    <button
                      onClick={() => setCurrentView("reportes")}
                      className="w-full text-left p-3 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors"
                    >
                      Ver Reportes
                    </button>

                  </div>
                </div>
              </div>
            </div>
          )}

          {/* INGRESO / SALIDA */}
          {currentView === "ingreso-salida" && (
            <div className="max-w-4xl mx-auto">

              <div className="flex items-center gap-4 mb-8">
                <button
                  onClick={() => setCurrentView("dashboard")}
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  <ArrowLeft size={16} /> Volver al panel
                </button>
                <h1 className="text-2xl font-bold text-foreground">
                  Registro de Asistencia
                </h1>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6">
                {/* Aquí va tu vista real */}
                <IngresoSalidaView />
              </div>
              
            </div>
          )}

          {/* REPORTES */}
          {currentView === "reportes" && (
            <div className="max-w-6xl mx-auto">

              <div className="flex items-center gap-4 mb-8">
                <button
                  onClick={() => setCurrentView("dashboard")}
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  <ArrowLeft size={16} /> Volver al panel
                </button>
                <h1 className="text-2xl font-bold text-foreground">Reportes</h1>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6">
                <ReportSelection />
              </div>

            </div>
          )}

        </div>
      </main>
    </div>
  );
}
