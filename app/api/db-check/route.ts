import { NextResponse } from "next/server";
import db from "@/lib/db-sqlite";

export async function GET() {
  try {
    // Check if tables exist
    const tables = db
      .prepare(
        `
      SELECT name FROM sqlite_master 
      WHERE type='table' 
      AND name IN ('Persona', 'Movimiento')
    `
      )
      .all();

    // Check row counts
    const personaCount = db
      .prepare("SELECT COUNT(*) as count FROM Persona")
      .get();
    const movimientoCount = db
      .prepare("SELECT COUNT(*) as count FROM Movimiento")
      .get();

    return NextResponse.json({
      success: true,
      tables: tables.map((t: any) => t.name),
      counts: {
        personas: personaCount?.count || 0,
        movimientos: movimientoCount?.count || 0,
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: "Error checking database",
        details: error.message,
      },
      { status: 500 }
    );
  }
}
