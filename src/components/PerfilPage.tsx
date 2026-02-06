/* ================= PERFIL ================= */

import React from "react";

/* ================= TIPOS ================= */

interface Cuenta {
  id: number;
  banco: string;
  numeroCuenta: string;
  beneficiario: string;
  rut: string;
  email: string;
}

interface User {
  id: number;
  user: string;
  pass: string;
  role: "ADMIN" | "ASSISTANT" | "USER";
  name: string;
  ministerio: string;
  cuentas: Cuenta[];
}

/* ================= PROPS ================= */

interface PerfilPageProps {
  user: User;
}

/* ================= COMPONENT ================= */

export const PerfilPage: React.FC<PerfilPageProps> = ({ user }) => {
  return (
    <div className="max-w-3xl bg-white p-6 rounded-xl shadow">
      <h2 className="text-2xl font-black mb-4">Perfil</h2>

      <p>
        <b>Nombre:</b> {user.name}
      </p>
      <p>
        <b>Rol:</b> {user.role}
      </p>
      <p>
        <b>Ministerio:</b> {user.ministerio}
      </p>

      <h3 className="font-bold mt-6 mb-2">Cuentas bancarias</h3>

      {user.cuentas.length === 0 && (
        <p className="text-sm text-gray-400">
          No hay cuentas registradas
        </p>
      )}

      {user.cuentas.map((c) => (
        <div key={c.id} className="border rounded p-4 mb-2">
          <p className="font-bold">{c.banco}</p>
          <p className="text-xs">
            {c.beneficiario} – ••••{c.numeroCuenta.slice(-4)}
          </p>
        </div>
      ))}
    </div>
  );
};
