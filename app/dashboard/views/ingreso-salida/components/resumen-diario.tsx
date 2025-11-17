"use client";

type ResumenDiarioProps = {
  totalEntradas: number;
  totalSalidas: number;
  personasActivas: number;
};

export function ResumenDiario({
  totalEntradas = 0,
  totalSalidas = 0,
  personasActivas = 0,
}: ResumenDiarioProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <div className="bg-white p-4 rounded-lg shadow">
        <h3 className="text-sm font-medium text-gray-500">Total Entradas</h3>
        <p className="text-2xl font-bold text-green-600">{totalEntradas}</p>
      </div>
      <div className="bg-white p-4 rounded-lg shadow">
        <h3 className="text-sm font-medium text-gray-500">Total Salidas</h3>
        <p className="text-2xl font-bold text-blue-600">{totalSalidas}</p>
      </div>
      <div className="bg-white p-4 rounded-lg shadow">
        <h3 className="text-sm font-medium text-gray-500">Personas Activas</h3>
        <p className="text-2xl font-bold text-purple-600">{personasActivas}</p>
      </div>
    </div>
  );
}
