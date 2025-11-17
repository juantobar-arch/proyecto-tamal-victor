"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

type Registro = {
  id: string;
  tipo: "entrada" | "salida";
  documento: string;
  cargo: string;
  fecha: string;
  hora: string;
};

export function ListaRegistros() {
  // Datos de ejemplo - en una aplicación real, estos vendrían de una API
  const registros: Registro[] = [
    {
      id: "1",
      tipo: "entrada",
      documento: "12345678",
      cargo: "Docente",
      fecha: "16/11/2023",
      hora: "08:15 AM",
    },
    {
      id: "2",
      tipo: "salida",
      documento: "12345678",
      cargo: "Docente",
      fecha: "16/11/2023",
      hora: "12:30 PM",
    },
  ];

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h2 className="text-xl font-semibold mb-4">Registros del día</h2>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Documento</TableHead>
              <TableHead>Cargo</TableHead>
              <TableHead>Tipo</TableHead>
              <TableHead>Hora</TableHead>
              <TableHead>Fecha</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {registros.map((registro) => (
              <TableRow key={registro.id}>
                <TableCell>{registro.documento}</TableCell>
                <TableCell>{registro.cargo}</TableCell>
                <TableCell>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      registro.tipo === "entrada"
                        ? "bg-green-100 text-green-800"
                        : "bg-blue-100 text-blue-800"
                    }`}
                  >
                    {registro.tipo === "entrada" ? "Entrada" : "Salida"}
                  </span>
                </TableCell>
                <TableCell>{registro.hora}</TableCell>
                <TableCell>{registro.fecha}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
