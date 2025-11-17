export function DashboardView() {
  return (
    <div className="max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold text-foreground mb-8">
        Panel de Control
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-medium text-foreground">Bienvenido</h3>
          <p className="text-muted-foreground mt-2">
            Selecciona una opción del menú para comenzar
          </p>
        </div>
      </div>
    </div>
  );
}
