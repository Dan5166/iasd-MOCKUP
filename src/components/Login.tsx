import { useState } from "react";
import { USERS } from "../db/hardCode";
import type { Usuario } from "../db/hardCode";

interface Props {
  onLogin: (user: Usuario) => void;
}

export const Login = ({ onLogin }: Props) => {
  const [u, setU] = useState("");
  const [p, setP] = useState("");
  const [error, setError] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const found = USERS.find(
            (x) => x.user === u && x.pass === p
          );
          if (found) onLogin(found);
          else setError(true);
        }}
        className="bg-white p-10 rounded-3xl shadow-xl w-full max-w-md"
      >
        <h1 className="text-3xl font-black text-center">
          Expense App Iglesia
        </h1>

        {error && (
          <p className="bg-red-100 text-red-600 p-2 rounded mt-4 text-center">
            Error de acceso
          </p>
        )}

        <input
          className="w-full p-4 bg-slate-100 rounded-xl mt-4"
          placeholder="Usuario"
          value={u}
          onChange={(e) => setU(e.target.value)}
        />

        <input
          type="password"
          className="w-full p-4 bg-slate-100 rounded-xl mt-2"
          placeholder="Contraseña"
          value={p}
          onChange={(e) => setP(e.target.value)}
        />

        <button className="w-full mt-6 bg-slate-900 text-white p-4 rounded-xl font-bold">
          ENTRAR
        </button>
      </form>
    </div>
  );
};
