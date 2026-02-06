import { useEffect, useState } from "react";
import { FormGasto } from "./components/FormGasto";
import { Login } from "./components/Login";
import { PerfilPage } from "./components/PerfilPage";
import { VistaGastos } from "./components/VistaGastos";
import type { Usuario } from "./db/hardCode";

/* ===============================
   COMPONENTE SIDEBAR BUTTON
================================ */
type SidebarButtonProps = {
  icon: string;
  label: string;
  active?: boolean;
  onClick: () => void;
};

function SidebarButton({
  icon,
  label,
  active = false,
  onClick,
}: SidebarButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium transition
        ${
          active
            ? "bg-slate-700 text-white"
            : "text-slate-300 hover:bg-slate-800 hover:text-white"
        }`}
    >
      <i className={`fa-solid ${icon}`} />
      {label}
    </button>
  );
}

/* ===============================
   APP
================================ */
export default function App() {
  const [user, setUser] = useState<Usuario | null>(null);
  const [gastos, setGastos] = useState<any[]>([]);
  const [view, setView] = useState<"ver" | "nuevo" | "perfil">("ver");

  useEffect(() => {
    console.log(gastos);
  }, [gastos]);

  if (!user) return <Login onLogin={setUser} />;

  return (
    <div className="min-h-screen bg-slate-100 flex">
      {/* SIDEBAR */}
      <aside className="w-64 bg-slate-900 text-white p-6 flex flex-col justify-between shadow-xl">
        <div>
          <div className="mb-8">
            <p className="font-black text-lg">{user.name}</p>
            <p className="text-xs text-slate-400">{user.role}</p>
          </div>

          <nav className="space-y-2">
            <SidebarButton
              icon="fa-receipt"
              label="Gastos"
              active={view === "ver"}
              onClick={() => setView("ver")}
            />
            <SidebarButton
              icon="fa-circle-plus"
              label="Nuevo gasto"
              active={view === "nuevo"}
              onClick={() => setView("nuevo")}
            />
            <SidebarButton
              icon="fa-user"
              label="Perfil"
              active={view === "perfil"}
              onClick={() => setView("perfil")}
            />
          </nav>
        </div>

        <button
          onClick={() => setUser(null)}
          className="flex items-center gap-2 text-sm text-red-400 hover:text-red-300"
        >
          <i className="fa-solid fa-right-from-bracket" />
          Cerrar sesión
        </button>
      </aside>

      {/* MAIN */}
      <main className="flex-1 p-8">
        {view === "ver" && <VistaGastos gastos={gastos} />}

        {view === "nuevo" && (
          <FormGasto
            user={user}
            setUser={setUser} // 👈 se mantiene TAL CUAL
            gastos={gastos}
            onSave={(d) => {
              setGastos([...gastos, { ...d, id: Date.now() }]);
              setView("ver");
            }}
          />
        )}

        {view === "perfil" && <PerfilPage user={user} />}
      </main>
    </div>
  );
}
