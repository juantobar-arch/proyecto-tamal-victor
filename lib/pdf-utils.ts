import { jsPDF } from "jspdf";
import "jspdf-autotable";
import db from "./db-sqlite";

export async function generateStudentReport() {
  const doc = new jsPDF();

  // Add title
  doc.setFontSize(20);
  doc.text("Reporte de Estudiantes", 14, 22);
  doc.setFontSize(12);
  doc.setTextColor(100);
  doc.text(`Generado el: ${new Date().toLocaleDateString()}`, 14, 30);

  // Get student data
  const personas = db.getAllPersonas();

  // Prepare data for the table
  const tableData = personas.map((persona) => [
    persona.documento,
    `${persona.nombre} ${persona.apellido}`,
    persona.cargo,
    persona.estado_actual,
    new Date(persona.fecha_creacion).toLocaleDateString(),
  ]);

  // Add table
  (doc as any).autoTable({
    head: [["Documento", "Nombre", "Cargo", "Estado", "Fecha de Registro"]],
    body: tableData,
    startY: 40,
    headStyles: {
      fillColor: [255, 204, 0],
      textColor: 0,
      fontStyle: "bold",
    },
    styles: {
      fontSize: 10,
      cellPadding: 3,
    },
  });

  return doc.output("blob");
}

export async function generateMovementReport() {
  const doc = new jsPDF();

  // Add title
  doc.setFontSize(20);
  doc.text("Reporte de Ingresos y Salidas", 14, 22);
  doc.setFontSize(12);
  doc.setTextColor(100);
  doc.text(`Generado el: ${new Date().toLocaleDateString()}`, 14, 30);

  // Get movement data
  const movimientos = db.getAllMovimientos();
  const personas = db.getAllPersonas();

  // Prepare data for the table
  const tableData = movimientos.map((mov) => {
    const persona = personas.find((p) => p.id === mov.personaId);
    return [
      persona ? `${persona.nombre} ${persona.apellido}` : "N/A",
      persona?.documento || "N/A",
      mov.tipo === "entrada" ? "Entrada" : "Salida",
      new Date(mov.fecha_hora).toLocaleString(),
    ];
  });

  // Add table
  (doc as any).autoTable({
    head: [["Nombre", "Documento", "Tipo", "Fecha y Hora"]],
    body: tableData,
    startY: 40,
    headStyles: {
      fillColor: [255, 204, 0],
      textColor: 0,
      fontStyle: "bold",
    },
    styles: {
      fontSize: 10,
      cellPadding: 3,
    },
  });

  return doc.output("blob");
}
