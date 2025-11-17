// lib/db.ts
import { PrismaClient } from "@prisma/client";

// Initialize Prisma Client
const prisma = new PrismaClient();

// Define types for better type safety
type Persona = {
  id: string;
  documento: string;
  nombre: string;
  apellido: string;
  cargo: string;
  estado_actual: string;
  fecha_creacion: Date;
  fecha_actualizacion: Date;
};

type Movimiento = {
  id: string;
  tipo: string;
  personaId: string;
  fecha_hora: Date;
  fecha_creacion: Date;
};

// Export types for convenience
export type { Persona, Movimiento };

export async function registrarIngresoSalida(
  documento: string,
  nombre: string,
  apellido: string,
  cargo: string
) {
  try {
    console.log("Iniciando registro de ingreso/salida para:", {
      documento,
      nombre,
      apellido,
      cargo,
    });

    // Validar datos de entrada
    if (!documento || !nombre || !apellido || !cargo) {
      throw new Error("Todos los campos son obligatorios");
    }

    // Buscar o crear la persona
    let persona;
    try {
      persona = await prisma.persona.upsert({
        where: { documento },
        update: {},
        create: {
          documento,
          nombre,
          apellido,
          cargo,
          estado_actual: "afuera", // Estado inicial para nuevos registros
        },
        include: {
          movimientos: {
            take: 1,
            orderBy: { fecha_hora: "desc" },
          },
        },
      });
      console.log("Persona encontrada/creada:", persona);
    } catch (error) {
      console.error("Error en operación upsert de persona:", error);
      throw new Error("Error al registrar la persona");
    }

    // Obtener el último movimiento de la persona
    const ultimoMovimiento =
      persona.movimientos && persona.movimientos.length > 0
        ? persona.movimientos[0]
        : null;

    // Determinar el tipo de movimiento basado en el último movimiento
    let tipoMovimiento;
    let nuevoEstado;

    if (!ultimoMovimiento) {
      // Si no hay movimientos previos, es una entrada
      tipoMovimiento = "entrada";
      nuevoEstado = "adentro";
    } else {
      // Si el último movimiento fue una entrada, el siguiente debe ser salida y viceversa
      if (ultimoMovimiento.tipo === "entrada") {
        tipoMovimiento = "salida";
        nuevoEstado = "afuera";
      } else {
        tipoMovimiento = "entrada";
        nuevoEstado = "adentro";
      }
    }

    // Actualizar el estado de la persona
    try {
      persona = await prisma.persona.update({
        where: { id: persona.id },
        data: { estado_actual: nuevoEstado },
      });
      console.log("Estado de persona actualizado:", persona);
    } catch (error) {
      console.error("Error al actualizar estado de persona:", error);
      throw new Error("Error al actualizar el estado de la persona");
    }

    // Registrar el movimiento
    let movimiento;
    try {
      movimiento = await prisma.movimiento.create({
        data: {
          tipo: tipoMovimiento,
          personaId: persona.id,
        },
      });
      console.log("Movimiento registrado:", movimiento);
    } catch (error) {
      console.error("Error al registrar movimiento:", error);
      throw new Error("Error al registrar el movimiento");
    }

    return {
      success: true,
      data: {
        persona,
        movimiento,
        tipoMovimiento,
      },
      mensaje: `Registro de ${tipoMovimiento} exitoso para ${persona.nombre} ${persona.apellido}`,
    };
  } catch (error) {
    console.error("Error en registrarIngresoSalida:", error);
    return {
      success: false,
      mensaje:
        error instanceof Error
          ? error.message
          : "Error al procesar el registro",
      error: error instanceof Error ? error.message : "Error desconocido",
    };
  }
}

export async function obtenerResumen() {
  try {
    const totalEntradas = await prisma.movimiento.count({
      where: { tipo: "entrada" },
    });

    const totalSalidas = await prisma.movimiento.count({
      where: { tipo: "salida" },
    });

    const personasActivas = await prisma.persona.count({
      where: { estado_actual: "adentro" },
    });

    return {
      totalEntradas,
      totalSalidas,
      personasActivas,
    };
  } catch (error) {
    console.error("Error al obtener el resumen:", error);
    return {
      totalEntradas: 0,
      totalSalidas: 0,
      personasActivas: 0,
    };
  }
}
