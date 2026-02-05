import React, { useState } from "react";

/* ================= CONFIG ================= */

const USERS = [
  {
    id: 1,
    user: "tesorero",
    pass: "123",
    role: "ADMIN",
    name: "Tesorero Principal",
    ministerio: "Todos",
    cuentas: [],
  },
  {
    id: 2,
    user: "ayudante",
    pass: "123",
    role: "ASSISTANT",
    name: "Ayudante Tesorería",
    ministerio: "Todos",
    cuentas: [],
  },
  {
    id: 3,
    user: "musica",
    pass: "123",
    role: "USER",
    name: "Director Música",
    ministerio: "Música",
    cuentas: [],
  },
];

const MINISTERIOS = [
  "Infantiles",
  "Jóvenes",
  "Música",
  "Tesorería",
  "Evangelismo",
  "Secretaría",
];

const TIPOS_DOC = ["factura", "boleta", "honorario"];
const AUTORIZADORES = ["director", "pastor", "primer anciano"];

const ESTADO_STYLE = {
  draft: "bg-slate-100 text-slate-600",
  revisado: "bg-blue-100 text-blue-700",
  rechazado: "bg-red-100 text-red-700",
  aprobado: "bg-emerald-100 text-emerald-700",
};

/* ================= UTIL ================= */

const VerAdjuntos = ({ archivos }) => {
  if (!archivos || archivos.length === 0)
    return <span className="text-gray-400 text-xs italic">Sin documentos</span>;

  return (
    <div className="flex gap-2 mt-2">
      {archivos.map((f, i) => {
        const url = URL.createObjectURL(f);
        return (
          <a
            key={i}
            href={url}
            target="_blank"
            className="px-3 py-1 bg-white border text-xs rounded-full font-bold"
          >
            {f.type.includes("pdf") ? "📄 PDF" : "📸 IMG"}
          </a>
        );
      })}
    </div>
  );
};

/* ================= LOGIN ================= */

const Login = ({ onLogin }) => {
  const [u, setU] = useState("");
  const [p, setP] = useState("");
  const [error, setError] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 p-4">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const found = USERS.find((x) => x.user === u && x.pass === p);
          if (found) onLogin(found);
          else setError(true);
        }}
        className="bg-white p-10 rounded-3xl shadow-xl w-full max-w-md"
      >
        <h1 className="text-3xl font-black text-center">Expense App Iglesia</h1>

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

/* ================= APP ================= */

export default function App() {
  const [user, setUser] = useState(null);
  const [gastos, setGastos] = useState([]);
  const [view, setView] = useState("ver");
  const [editing, setEditing] = useState(null);

  if (!user) return <Login onLogin={setUser} />;

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <aside className="w-64 bg-slate-900 text-white p-6">
        <p className="font-bold">{user.name}</p>
        <p className="text-xs text-slate-400">{user.role}</p>

        <button onClick={() => setView("ver")} className="block mt-4">
          Gastos
        </button>
        <button
          onClick={() => {
            setEditing(null);
            setView("nuevo");
          }}
          className="block mt-2"
        >
          Nuevo gasto
        </button>

        <button onClick={() => setUser(null)} className="mt-10 text-red-400">
          Cerrar sesión
        </button>
      </aside>

      <main className="flex-1 p-8">
        {view === "ver" && (
          <VistaGastos
            gastos={gastos}
            onEdit={(g) => {
              setEditing(g);
              setView("nuevo");
            }}
          />
        )}
        {view === "nuevo" && (
          <FormGasto
            gastos={gastos}
            initialData={editing}
            onSave={(d) => {
              if (editing)
                setGastos(
                  gastos.map((g) =>
                    g.id === editing.id ? { ...d, id: g.id } : g,
                  ),
                );
              else setGastos([...gastos, { ...d, id: Date.now() }]);
              setView("ver");
            }}
          />
        )}
      </main>
    </div>
  );
}

/* ================= FORM GASTO ================= */

function FormGasto({ onSave, initialData, gastos }) {
  const [fd, setFd] = useState(
    initialData || {
      tipoDocumento: "boleta",
      fechaDocumento: "",
      valor: "",
      autorizacion: "",
      numeroDocumento: "",
      proveedor: "",
      rutProveedor: "",
      glosa: "",
      archivo: null,

      // Reembolso
      banco: "",
      numeroCuenta: "",
      beneficiario: "",
      rutCuenta: "",
      email: "",
    },
  );

  const MAX_MONTO = 1000000;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();

        // Validar documento duplicado
        if (gastos.some((g) => g.numeroDocumento === fd.numeroDocumento)) {
          alert("❌ Número de documento ya existe");
          return;
        }

        if (Number(fd.valor) > MAX_MONTO) {
          alert("❌ Monto máximo permitido $1.000.000");
          return;
        }

        onSave(fd);
      }}
      className="max-w-4xl mx-auto bg-white p-8 rounded-3xl shadow-xl border space-y-8"
    >
      {/* ================= DOCUMENTO A REEMBOLSAR ================= */}
      <section className="border rounded-xl p-6 bg-slate-50">
        <h3 className="font-black text-lg mb-2">DOCUMENTO A REEMBOLSAR</h3>

        <p className="text-xs bg-yellow-100 p-3 rounded border font-bold">
          Recordar que solo son válidos los documentos tributarios. Si su monto
          a reembolsar es superior a $150.000 debe subir la foto de la boleta
          firmada por el pastor o primer anciano según voto de junta 2025 - 165.
        </p>

        <div className="grid md:grid-cols-2 gap-4 mt-4">
          {/* Tipo documento */}
          <div>
            <label className="text-xs font-bold">TIPO DE DOCUMENTO *</label>
            <select
              className="w-full p-3 bg-white border rounded"
              value={fd.tipoDocumento}
              onChange={(e) => setFd({ ...fd, tipoDocumento: e.target.value })}
            >
              <option value="boleta">BOLETA</option>
              <option value="factura">FACTURA</option>
              <option value="honorario">HONORARIO</option>
            </select>
          </div>

          {/* Fecha */}
          <div>
            <label className="text-xs font-bold">FECHA DEL DOCUMENTO *</label>
            <input
              type="date"
              required
              className="w-full p-3 border rounded"
              value={fd.fechaDocumento}
              onChange={(e) => setFd({ ...fd, fechaDocumento: e.target.value })}
            />
          </div>

          {/* Valor */}
          <div>
            <label className="text-xs font-bold text-red-600">
              VALOR A REEMBOLSAR (SIN PUNTOS NI SIGNO PESO EJ: 12500) *
            </label>
            <input
              type="number"
              required
              max={MAX_MONTO}
              className="w-full p-3 border rounded font-bold"
              value={fd.valor}
              onChange={(e) => setFd({ ...fd, valor: e.target.value })}
            />
          </div>

          {/* Autorización */}
          <div>
            <label className="text-xs font-bold">
              AUTORIZACIÓN (VOTO 2025-165) *
            </label>
            <select
              className="w-full p-3 border rounded"
              value={fd.autorizacion}
              onChange={(e) => setFd({ ...fd, autorizacion: e.target.value })}
            >
              <option>DIRECTOR DE DEPARTAMENTO (MONTO MENOR A $150.000)</option>
              <option>PASTOR</option>
              <option>PRIMER ANCIANO</option>
            </select>
          </div>

          {/* Número documento */}
          <div>
            <label className="text-xs font-bold">NÚMERO DEL DOCUMENTO *</label>
            <input
              required
              className="w-full p-3 border rounded"
              value={fd.numeroDocumento}
              onChange={(e) =>
                setFd({ ...fd, numeroDocumento: e.target.value })
              }
            />
          </div>

          {/* Proveedor */}
          <div>
            <label className="text-xs font-bold">
              PROVEEDOR - RAZÓN SOCIAL *
            </label>
            <input
              className="w-full p-3 border rounded"
              value={fd.proveedor}
              onChange={(e) => setFd({ ...fd, proveedor: e.target.value })}
            />
          </div>

          {/* RUT proveedor */}
          <div>
            <label className="text-xs font-bold">RUT DEL EMISOR *</label>
            <input
              className="w-full p-3 border rounded"
              value={fd.rutProveedor}
              onChange={(e) => setFd({ ...fd, rutProveedor: e.target.value })}
            />
          </div>

          {/* Glosa */}
          <div className="md:col-span-2">
            <label className="text-xs font-bold">GLOSA DE COMPRA *</label>
            <input
              className="w-full p-3 border rounded"
              value={fd.glosa}
              onChange={(e) => setFd({ ...fd, glosa: e.target.value })}
            />
          </div>
        </div>

        {/* Subir documento */}
        <div className="mt-4 p-4 border-2 border-dashed rounded bg-white text-center">
          <label className="text-xs font-bold block mb-2">
            SUBIR DOCUMENTO A REEMBOLSAR *
          </label>
          <input
            type="file"
            accept="application/pdf,image/png,image/jpeg"
            onChange={(e) => setFd({ ...fd, archivo: e.target.files[0] })}
          />
          <p className="text-xs text-gray-400 mt-1">
            PDF, PNG, JPG – Máx 10 MB
          </p>
        </div>
      </section>

      {/* ================= INFO REEMBOLSO ================= */}
      <section className="border rounded-xl p-6 bg-slate-50">
        <h3 className="font-black text-lg mb-4">INFORMACIÓN PARA REEMBOLSO</h3>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold">
              CUENTA BANCARIA A REEMBOLSAR *
            </label>
            <select
              className="w-full p-3 border rounded"
              value={fd.banco}
              onChange={(e) => setFd({ ...fd, banco: e.target.value })}
            >
              <option>Banco Estado</option>
              <option>Banco de Chile</option>
              <option>BCI</option>
              <option>Santander</option>
              <option>Scotiabank</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-bold">NÚMERO DE CUENTA *</label>
            <input
              className="w-full p-3 border rounded"
              value={fd.numeroCuenta}
              onChange={(e) => setFd({ ...fd, numeroCuenta: e.target.value })}
            />
          </div>

          <div>
            <label className="text-xs font-bold">
              NOMBRE DEL BENEFICIARIO *
            </label>
            <input
              className="w-full p-3 border rounded"
              value={fd.beneficiario}
              onChange={(e) => setFd({ ...fd, beneficiario: e.target.value })}
            />
          </div>

          <div>
            <label className="text-xs font-bold">RUT DEL TITULAR *</label>
            <input
              className="w-full p-3 border rounded"
              value={fd.rutCuenta}
              onChange={(e) => setFd({ ...fd, rutCuenta: e.target.value })}
            />
          </div>

          <div className="md:col-span-2">
            <label className="text-xs font-bold">CORREO ELECTRÓNICO *</label>
            <input
              type="email"
              className="w-full p-3 border rounded"
              value={fd.email}
              onChange={(e) => setFd({ ...fd, email: e.target.value })}
            />
          </div>
        </div>
      </section>

      <button className="w-full bg-black text-white p-4 rounded-xl font-black text-lg">
        ENVIAR GASTO
      </button>
    </form>
  );
}

/* ================= LISTA GASTOS ================= */

function VistaGastos({ gastos, onEdit }) {
  return (
    <div className="max-w-4xl">
      <h2 className="text-2xl font-black mb-4">Gastos</h2>

      {gastos.map((g) => (
        <div
          key={g.id}
          className="bg-white p-4 rounded-xl shadow mb-3 flex justify-between"
        >
          <div>
            <p className="font-bold">{g.descripcion}</p>
            <p className="text-xs text-gray-400">
              {g.proveedor} | {g.fecha}
            </p>
            <VerAdjuntos archivos={g.archivos} />
          </div>
          <div className="text-right">
            <p className="font-black">${Number(g.valor).toLocaleString()}</p>
            <button onClick={() => onEdit(g)} className="text-xs mt-2">
              Editar
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
