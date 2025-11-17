import { ReportSelection } from "@/components/report-selection";

export function ReportesView() {
  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-foreground mb-8">
        Módulo de Reportes
      </h1>
      <div className="bg-white p-6 rounded-lg shadow">
        <ReportSelection />
      </div>
    </div>
  );
}
