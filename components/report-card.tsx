"use client";

import { useState } from "react";
import { type LucideIcon, Download } from "lucide-react";
import { downloadReport } from "@/app/actions/reports";

interface ReportCardProps {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  iconColor: string;
}

export function ReportCard({
  id,
  title,
  description,
  icon: Icon,
  iconColor,
}: ReportCardProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleDownload = async () => {
    try {
      setIsLoading(true);
      // Determine the report type based on the ID
      const reportType = id === "usuarios" ? "students" : "movements";

      // Use the server action to generate the report
      const result = await downloadReport(reportType);

      if (!result.success) {
        throw new Error(result.error || "Error al generar el reporte");
      }

      // Convert base64 to blob
      const byteCharacters = atob(result.data);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray], { type: "application/pdf" });

      // Create download link
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `reporte-${reportType}-${
        new Date().toISOString().split("T")[0]
      }.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (error: any) {
      console.error("Download error:", error);
      alert(`Error al descargar el reporte: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="group">
      <div className="bg-white border-2 border-[#1B4FFF] rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 h-full flex flex-col">
        <div className="mb-6 inline-flex">
          <div className="bg-[#1B4FFF] bg-opacity-10 rounded-xl p-4">
            <Icon className={`w-8 h-8 ${iconColor}`} />
          </div>
        </div>

        <h3 className="text-xl font-bold text-foreground mb-3">{title}</h3>

        <p className="text-muted-foreground text-sm leading-relaxed flex-grow mb-6">
          {description}
        </p>

        <button
          onClick={handleDownload}
          disabled={isLoading}
          className={`bg-[#1B4FFF] text-white font-semibold py-3 px-6 rounded-lg hover:bg-opacity-90 transition-colors w-full flex items-center justify-center gap-2 ${
            isLoading ? "opacity-70 cursor-not-allowed" : ""
          }`}
        >
          {isLoading ? (
            "Generando..."
          ) : (
            <>
              <Download size={18} />
              Descargar PDF
            </>
          )}
        </button>
      </div>
    </div>
  );
}
