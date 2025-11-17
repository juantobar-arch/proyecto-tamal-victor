import { NextResponse } from "next/server";
import { generateStudentReport, generateMovementReport } from "@/lib/pdf-utils";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type");

  try {
    let pdfBlob: Blob;
    let filename: string;

    switch (type) {
      case "students":
        pdfBlob = await generateStudentReport();
        filename = "reporte-estudiantes.pdf";
        break;
      case "movements":
        pdfBlob = await generateMovementReport();
        filename = "reporte-movimientos.pdf";
        break;
      default:
        return new NextResponse(
          JSON.stringify({
            success: false,
            error: "Tipo de reporte no válido",
          }),
          { status: 400 }
        );
    }

    const headers = new Headers();
    headers.set("Content-Type", "application/pdf");
    headers.set("Content-Disposition", `attachment; filename="${filename}"`);

    return new NextResponse(pdfBlob, { headers });
  } catch (error) {
    console.error("Error generating report:", error);
    return new NextResponse(
      JSON.stringify({
        success: false,
        error: "Error al generar el reporte",
      }),
      { status: 500 }
    );
  }
}
