"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

type TipoRegistro = "entrada" | "salida";

type RegistroFormProps = {
  onRegistro: (registro: {
    tipo: TipoRegistro;
    documento: string;
    cargo: string;
  }) => void;
  loading?: boolean;
  mensaje?: string;
};

export function RegistroForm({
  onRegistro,
  loading = false,
  mensaje = "",
}: RegistroFormProps) {
  const [tipo, setTipo] = useState<TipoRegistro>("entrada");
  const [documento, setDocumento] = useState("");
  const [cargo, setCargo] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (documento.trim() && cargo.trim()) {
      onRegistro({ tipo, documento, cargo });
      setDocumento("");
      setCargo("");
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow mb-6">
      <h2 className="text-xl font-semibold mb-4">Registrar {tipo}</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="tipo">Tipo de registro</Label>
          <Select
            value={tipo}
            onValueChange={(value: TipoRegistro) => setTipo(value)}
          >
            <SelectTrigger className="w-full mt-1">
              <SelectValue placeholder="Selecciona un tipo" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="entrada">Entrada</SelectItem>
              <SelectItem value="salida">Salida</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="documento">Número de documento</Label>
          <Input
            id="documento"
            type="text"
            value={documento}
            onChange={(e) => setDocumento(e.target.value)}
            placeholder="Ingrese el número de documento"
            required
          />
        </div>

        <div>
          <Label htmlFor="cargo">Cargo</Label>
          <Input
            id="cargo"
            type="text"
            value={cargo}
            onChange={(e) => setCargo(e.target.value)}
            placeholder="Ingrese el cargo"
            required
          />
        </div>

        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? "Procesando..." : `Registrar ${tipo}`}
        </Button>
        {mensaje && (
          <p
            className={`text-sm mt-2 ${
              mensaje.includes("Error") ? "text-red-600" : "text-green-600"
            }`}
          >
            {mensaje}
          </p>
        )}
      </form>
    </div>
  );
}
