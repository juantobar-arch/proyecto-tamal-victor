// app/api/registro/route.ts
import { NextResponse } from "next/server";
import db from "@/lib/db-sqlite";

export async function POST(request: Request) {
  const headers = {
    "Content-Type": "application/json",
  };

  try {
    // Parse the request body
    let body;
    try {
      body = await request.json();
    } catch (error) {
      console.error("Error parsing request body:", error);
      return new NextResponse(
        JSON.stringify({
          success: false,
          mensaje: "Formato de solicitud inválido",
          error: "Invalid JSON body",
        }),
        { status: 400, headers }
      );
    }

    const { documento, nombre, apellido, cargo } = body;

    // Validate required fields
    if (!documento || !nombre || !apellido || !cargo) {
      return new NextResponse(
        JSON.stringify({
          success: false,
          mensaje: "Faltan campos obligatorios",
          requiredFields: {
            documento: !!documento,
            nombre: !!nombre,
            apellido: !!apellido,
            cargo: !!cargo,
          },
        }),
        { status: 400, headers }
      );
    }

    try {
      // Check if person exists and get their current status
      const existingPerson = db.findPersonaByDocumento(documento);
      const lastMovimiento = existingPerson
        ? db.getLastMovimiento(existingPerson.id)
        : null;

      // Determine the next movement type based on last movement
      let tipoMovimiento: "entrada" | "salida" = "entrada";
      if (lastMovimiento?.tipo === "entrada") {
        tipoMovimiento = "salida";
      }

      // Validate movement - Prevent duplicate states
      if (existingPerson) {
        if (
          existingPerson.estado_actual === "adentro" &&
          tipoMovimiento === "entrada"
        ) {
          return new NextResponse(
            JSON.stringify({
              success: false,
              mensaje: "La persona ya se encuentra dentro del establecimiento",
              error: "PERSONA_YA_DENTRO",
            }),
            { status: 400, headers }
          );
        }

        if (
          existingPerson.estado_actual === "afuera" &&
          tipoMovimiento === "salida"
        ) {
          return new NextResponse(
            JSON.stringify({
              success: false,
              mensaje: "La persona no ha ingresado al establecimiento",
              error: "PERSONA_NO_HA_INGRESADO",
            }),
            { status: 400, headers }
          );
        }

        // Additional check: Prevent duplicate consecutive movements
        if (lastMovimiento?.tipo === tipoMovimiento) {
          return new NextResponse(
            JSON.stringify({
              success: false,
              mensaje: `No se puede registrar otra ${tipoMovimiento} consecutiva`,
              error: "MOVIMIENTO_DUPLICADO",
            }),
            { status: 400, headers }
          );
        }
      }

      // Create or update person
      let personaId: number;
      if (!existingPerson) {
        const result = db.createPersona({ documento, nombre, apellido, cargo });
        personaId = Number(result.id);
      } else {
        personaId = existingPerson.id;
      }

      // Create movement
      const movimiento = db.createMovimiento(personaId, tipoMovimiento);

      // Update person's status
      db.updatePersonaEstado(
        personaId,
        tipoMovimiento === "entrada" ? "adentro" : "afuera"
      );

      // Get updated person data
      const updatedPerson = db.findPersonaByDocumento(documento);

      // Return success response
      return new NextResponse(
        JSON.stringify({
          success: true,
          mensaje: `Registro de ${tipoMovimiento} exitoso`,
          data: {
            persona: updatedPerson,
            movimiento: {
              id: movimiento.lastInsertRowid,
              tipo: tipoMovimiento,
            },
            tipoMovimiento,
          },
        }),
        { status: 200, headers }
      );
    } catch (error: any) {
      console.error("Error processing registration:", error);

      // Handle specific error cases
      if (
        error.message === "PERSONA_YA_DENTRO" ||
        error.message === "PERSONA_NO_HA_INGRESADO" ||
        error.message === "MOVIMIENTO_DUPLICADO"
      ) {
        return new NextResponse(
          JSON.stringify({
            success: false,
            mensaje:
              error.message === "PERSONA_YA_DENTRO"
                ? "La persona ya se encuentra dentro"
                : error.message === "PERSONA_NO_HA_INGRESADO"
                ? "La persona no ha ingresado aún"
                : "Movimiento duplicado detectado",
            error: error.message,
          }),
          { status: 400, headers }
        );
      }

      // Handle other errors
      return new NextResponse(
        JSON.stringify({
          success: false,
          mensaje: "Error al procesar el registro",
          error: error instanceof Error ? error.message : "Error desconocido",
        }),
        { status: 500, headers }
      );
    }
  } catch (error) {
    console.error("Error in POST /api/registro:", error);
    return new NextResponse(
      JSON.stringify({
        success: false,
        mensaje: "Error interno del servidor",
        error: error instanceof Error ? error.message : "Error desconocido",
      }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}

export async function GET() {
  const headers = {
    "Content-Type": "application/json",
  };

  try {
    const stats = db.getStats();

    return new NextResponse(
      JSON.stringify({
        success: true,
        data: {
          personasAdentro: stats.personasAdentro,
          totalMovimientos: stats.movimientos,
          totalPersonas: stats.personas,
        },
      }),
      { status: 200, headers }
    );
  } catch (error) {
    console.error("Error in GET /api/registro:", error);
    return new NextResponse(
      JSON.stringify({
        success: false,
        mensaje: "Error al obtener el resumen",
        error: error instanceof Error ? error.message : "Error desconocido",
      }),
      { status: 500, headers }
    );
  }
}
