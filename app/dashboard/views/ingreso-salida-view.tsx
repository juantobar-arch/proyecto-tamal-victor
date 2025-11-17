// app/dashboard/views/ingreso-salida-view.tsx
"use client";

import { useState, useEffect } from "react";
import { RegistroForm } from "./ingreso-salida/components/registro-form";

type Registro = {
  id: string;
  tipo: "entrada" | "salida";
  documento: string;
  nombre: string;
  apellido: string;
  cargo: string;
  fecha: string;
  hora: string;
};

export function IngresoSalidaView() {
  const [registros, setRegistros] = useState<Registro[]>([]);
  const [loading, setLoading] = useState(false);
  const [mensaje, setMensaje] = useState("");

  // Cargar registros guardados al iniciar
  useEffect(() => {
    const guardados = localStorage.getItem("registros");
    if (guardados) {
      setRegistros(JSON.parse(guardados));
    }
  }, []);

  const handleNuevoRegistro = async (registro: {
    tipo: string;
    documento: string;
    cargo: string;
  }) => {
    setLoading(true);
    setMensaje("");

    try {
      // Dividir el nombre completo en nombre y apellido
      // Asumimos que el primer nombre es nombre y el resto apellido
      const nombres = registro.documento.split(" ");
      const nombre = nombres[0] || "";
      const apellido =
        nombres.length > 1 ? nombres.slice(1).join(" ") : "Sin apellido";

      const response = await fetch("/api/registro", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          documento: registro.documento,
          nombre: nombre,
          apellido: apellido,
          cargo: registro.cargo,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.mensaje || "Error al procesar el registro");
      }

      if (data.success) {
        const tipoMovimiento = data.data?.tipoMovimiento || registro.tipo;
        setMensaje(
          `✅ ${data.mensaje || `Registro de ${tipoMovimiento} exitoso`}`
        );

        // Actualizar la lista de registros
        const nuevoRegistro = {
          id: Date.now().toString(),
          tipo: tipoMovimiento as "entrada" | "salida",
          documento: registro.documento,
          nombre: data.data?.persona?.nombre || nombre,
          apellido: data.data?.persona?.apellido || apellido,
          cargo: registro.cargo,
          fecha: new Date().toLocaleDateString(),
          hora: new Date().toLocaleTimeString(),
        };

        const nuevosRegistros = [nuevoRegistro, ...registros];
        setRegistros(nuevosRegistros);
        localStorage.setItem("registros", JSON.stringify(nuevosRegistros));
      } else {
        setMensaje(`❌ ${data.mensaje || "Error en el registro"}`);
      }
    } catch (error) {
      console.error("Error:", error);
      setMensaje(
        `❌ ${
          error instanceof Error
            ? error.message
            : "Error al procesar el registro"
        }`
      );
    } finally {
      setLoading(false);
    }
  };

  // Calcular resumen
  const totalEntradas = registros.filter((r) => r.tipo === "entrada").length;
  const totalSalidas = registros.filter((r) => r.tipo === "salida").length;
  const personasActivas = totalEntradas - totalSalidas;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Control de Ingreso y Salida</h1>
        <p className="text-muted-foreground">
          Registra las entradas del personal (solo local)
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div className="space-y-4 p-4 border rounded-lg">
          <h2 className="text-lg font-semibold">Resumen</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 bg-green-50 rounded-lg">
              <p className="text-sm text-green-600">Entradas</p>
              <p className="text-2xl font-bold">{totalEntradas}</p>
            </div>
            <div className="p-3 bg-red-50 rounded-lg">
              <p className="text-sm text-red-600">Salidas</p>
              <p className="text-2xl font-bold">{totalSalidas}</p>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg col-span-2">
              <p className="text-sm text-blue-600">Personas activas</p>
              <p className="text-2xl font-bold">{personasActivas}</p>
            </div>
          </div>
        </div>

        <div className="space-y-4 md:col-span-1 lg:col-span-2">
          <RegistroForm
            onRegistro={handleNuevoRegistro}
            loading={loading}
            mensaje={mensaje}
          />

          {/* Lista de registros recientes */}
          <div className="space-y-2">
            <h2 className="text-lg font-semibold">Registros Recientes</h2>
            <div className="rounded-md border max-h-96 overflow-y-auto">
              <table className="w-full">
                <thead className="sticky top-0 bg-white">
                  <tr className="border-b bg-muted/50">
                    <th className="p-2 text-left">Hora</th>
                    <th className="p-2 text-left">Documento</th>
                    <th className="p-2 text-left">Nombre</th>
                    <th className="p-2 text-left">Tipo</th>
                  </tr>
                </thead>
                <tbody>
                  {registros.map((registro) => (
                    <tr key={registro.id} className="border-b hover:bg-gray-50">
                      <td className="p-2">{registro.hora}</td>
                      <td className="p-2">{registro.documento}</td>
                      <td className="p-2">{`${registro.nombre} ${registro.apellido}`}</td>
                      <td className="p-2">
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                            registro.tipo === "entrada"
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {registro.tipo === "entrada" ? "Entrada" : "Salida"}
                        </span>
                      </td>
                    </tr>
                  ))}
                  {registros.length === 0 && (
                    <tr>
                      <td
                        colSpan={4}
                        className="p-4 text-center text-muted-foreground"
                      >
                        No hay registros aún
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
