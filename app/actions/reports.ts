"use server";

import { jsPDF } from "jspdf";

export async function downloadReport(type: "students" | "movements") {
  try {
    console.log("Generating report:", type);

    // Create a new PDF document
    const doc = new jsPDF();

    // Add content to the PDF
    doc.setFontSize(20);
    doc.text(
      `Reporte de ${type === "students" ? "Estudiantes" : "Movimientos"}`,
      14,
      22
    );
    doc.setFontSize(12);
    doc.setTextColor(100);
    doc.text(`Generado el: ${new Date().toLocaleDateString()}`, 14, 30);

    // Add some sample content
    doc.setFontSize(14);
    doc.setTextColor(0, 0, 0);
    doc.text("Este es un reporte de prueba", 14, 50);

    // Convert to base64
    const pdfBuffer = doc.output("arraybuffer");
    const base64Pdf = Buffer.from(pdfBuffer).toString("base64");

    console.log("PDF generated successfully");
    return {
      success: true,
      data: base64Pdf,
    };
  } catch (error) {
    console.error("Error in downloadReport:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Error desconocido",
    };
  }
}
