import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

// Type definitions
interface Persona {
  id: number;
  documento: string;
  nombre: string;
  apellido: string;
  cargo: string;
  estado_actual: "adentro" | "afuera";
  fecha_creacion: string;
  fecha_actualizacion: string;
}

interface Movimiento {
  id: number;
  tipo: "entrada" | "salida";
  fecha_hora: string;
  personaId: number;
}

interface DatabaseStats {
  personas: number;
  movimientos: number;
  personasAdentro: number;
}

interface DatabaseInstance {
  // Direct SQL execution
  prepare: (sql: string) => {
    run: (...params: any[]) => {
      lastInsertRowid: number | bigint;
      changes: number;
    };
    get: <T = any>(...params: any[]) => T;
    all: <T = any[]>(...params: any[]) => T[];
  };

  // Persona operations
  findPersonaByDocumento: (documento: string) => Persona | undefined;
  getAllPersonas: () => Persona[];
  createPersona: (data: {
    documento: string;
    nombre: string;
    apellido: string;
    cargo: string;
  }) => { id: number | bigint };
  updatePersonaEstado: (
    id: number,
    estado: "adentro" | "afuera"
  ) => { changes: number };

  // Movimiento operations
  createMovimiento: (
    personaId: number,
    tipo: "entrada" | "salida"
  ) => { lastInsertRowid: number | bigint };
  getLastMovimiento: (personaId: number) => Movimiento | undefined;
  getAllMovimientos: () => (Movimiento & {
    nombre: string;
    apellido: string;
    documento: string;
  })[];
  getPersonaWithMovimientos: (
    documento: string
  ) => (Persona & { movimientos: Movimiento[] }) | null;

  // Utility methods
  close: () => void;
  getStats: () => DatabaseStats;
  getTableInfo: (tableName: string) => any[];
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Initialize SQLite database
const db = new Database(path.join(__dirname, "../../prisma/dev.db"));

// Enable better-sqlite3 WAL mode for better concurrency
db.pragma("journal_mode = WAL");

// Create tables if they don't exist
function initializeDatabase() {
  // Enable foreign keys
  db.pragma("foreign_keys = ON");

  // Create Persona table
  db.exec(`
    CREATE TABLE IF NOT EXISTS Persona (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      documento TEXT NOT NULL UNIQUE,
      nombre TEXT NOT NULL,
      apellido TEXT NOT NULL,
      cargo TEXT NOT NULL,
      estado_actual TEXT NOT NULL DEFAULT 'afuera',
      fecha_creacion DATETIME DEFAULT CURRENT_TIMESTAMP,
      fecha_actualizacion DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Create Movimiento table
  db.exec(`
    CREATE TABLE IF NOT EXISTS Movimiento (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      tipo TEXT NOT NULL CHECK (tipo IN ('entrada', 'salida')),
      fecha_hora DATETIME DEFAULT CURRENT_TIMESTAMP,
      personaId INTEGER NOT NULL,
      FOREIGN KEY (personaId) REFERENCES Persona (id) ON DELETE CASCADE
    )
  `);

  // Create indexes
  db.exec(
    "CREATE INDEX IF NOT EXISTS idx_persona_documento ON Persona(documento)"
  );
  db.exec(
    "CREATE INDEX IF NOT EXISTS idx_movimiento_personaId ON Movimiento(personaId)"
  );
  db.exec(
    "CREATE INDEX IF NOT EXISTS idx_movimiento_fecha ON Movimiento(fecha_hora)"
  );
}

// Initialize the database when this module is imported
initializeDatabase();

// Export the database instance and utility functions
const dbInstance: DatabaseInstance = {
  // Persona operations
  findPersonaByDocumento: (documento: string) => {
    return db
      .prepare("SELECT * FROM Persona WHERE documento = ?")
      .get(documento) as Persona | undefined;
  },

  getAllPersonas: () => {
    return db
      .prepare("SELECT * FROM Persona ORDER BY apellido, nombre")
      .all() as Persona[];
  },

  createPersona: (data: {
    documento: string;
    nombre: string;
    apellido: string;
    cargo: string;
  }) => {
    const stmt = db.prepare(
      "INSERT INTO Persona (documento, nombre, apellido, cargo, estado_actual) VALUES (?, ?, ?, ?, ?)"
    );
    const result = stmt.run(
      data.documento,
      data.nombre,
      data.apellido,
      data.cargo,
      "adentro"
    );
    return { id: Number(result.lastInsertRowid) };
  },

  updatePersonaEstado: (id: number, estado: "adentro" | "afuera") => {
    const stmt = db.prepare(
      "UPDATE Persona SET estado_actual = ? WHERE id = ?"
    );
    return stmt.run(estado, id);
  },

  // Movimiento operations
  createMovimiento: (personaId: number, tipo: "entrada" | "salida") => {
    const stmt = db.prepare(
      "INSERT INTO Movimiento (tipo, personaId) VALUES (?, ?)"
    );
    const result = stmt.run(tipo, personaId);
    return { lastInsertRowid: Number(result.lastInsertRowid) };
  },

  getAllMovimientos: () => {
    return db
      .prepare(
        `
      SELECT m.*, p.nombre, p.apellido, p.documento 
      FROM Movimiento m
      JOIN Persona p ON m.personaId = p.id
      ORDER BY m.fecha_hora DESC
    `
      )
      .all() as (Movimiento & {
      nombre: string;
      apellido: string;
      documento: string;
    })[];
  },

  getLastMovimiento: (personaId: number) => {
    return db
      .prepare(
        "SELECT * FROM Movimiento WHERE personaId = ? ORDER BY fecha_hora DESC LIMIT 1"
      )
      .get(personaId) as Movimiento | undefined;
  },

  // Utility functions
  getPersonaWithMovimientos: (documento: string) => {
    const persona = db
      .prepare("SELECT * FROM Persona WHERE documento = ?")
      .get(documento) as Persona | undefined;
    if (!persona) return null;

    const movimientos = db
      .prepare(
        "SELECT * FROM Movimiento WHERE personaId = ? ORDER BY fecha_hora DESC"
      )
      .all(persona.id) as Movimiento[];

    return { ...persona, movimientos };
  },

  // Close the database connection
  close: () => db.close(),

  // Get database statistics
  getStats: (): DatabaseStats => {
    const personasResult = db
      .prepare("SELECT COUNT(*) as count FROM Persona")
      .get() as { count: number };
    const movimientosResult = db
      .prepare("SELECT COUNT(*) as count FROM Movimiento")
      .get() as { count: number };
    const personasAdentroResult = db
      .prepare(
        "SELECT COUNT(*) as count FROM Persona WHERE estado_actual = 'adentro'"
      )
      .get() as { count: number };

    return {
      personas: personasResult.count,
      movimientos: movimientosResult.count,
      personasAdentro: personasAdentroResult.count,
    };
  },
};

export default dbInstance;
