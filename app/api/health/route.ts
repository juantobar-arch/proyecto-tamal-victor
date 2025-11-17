import { NextResponse } from "next/server";
import db from "@/lib/db-sqlite";

export async function GET() {
  try {
    // Test the database connection
    const stats = db.getStats();

    return NextResponse.json({
      status: "ok",
      database: "connected",
      stats,
    });
  } catch (error: any) {
    console.error("Health check error:", error);

    return NextResponse.json(
      {
        status: "error",
        message: "Health check failed",
        error: error?.message || "Unknown error",
        errorDetails:
          process.env.NODE_ENV === "development" ? error?.stack : undefined,
      },
      {
        status: 500,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
  }
}
