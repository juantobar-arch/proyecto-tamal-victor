import { NextResponse } from "next/server";
import { jsPDF } from "jspdf";

export async function GET() {
  try {
    const doc = new jsPDF();
    doc.text("Test PDF Generation", 10, 10);
    doc.text("This is a test PDF to verify generation works", 10, 20);
    doc.text(`Generated at: ${new Date().toLocaleString()}`, 10, 30);

    const pdfBlob = doc.output("blob");

    return new NextResponse(pdfBlob, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'attachment; filename="test.pdf"',
      },
    });
  } catch (error: any) {
    console.error("PDF Generation Test Error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Error generating test PDF",
        details: error.message,
      },
      { status: 500 }
    );
  }
}
