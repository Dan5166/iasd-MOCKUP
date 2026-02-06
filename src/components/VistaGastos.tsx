import { useState } from "react";

/* ================= TIPOS ================= */

export interface Gasto {
  id: number;
  tipoDocumento: string;
  fechaDocumento: string;
  valor: string | number;
  autorizacion: string;
  numeroDocumento: string;
  proveedor: string;
  rutProveedor: string;
  concepto: string;
  glosa?: string;
  archivo?: File | null;

  banco: string;
  numeroCuenta: string;
  beneficiario: string;
  rutCuenta: string;
  email: string;
}

/* ================= PROPS ================= */

interface VistaGastosProps {
  gastos: Gasto[];
}

/* ================= LISTA GASTOS ================= */

export function VistaGastos({ gastos }: VistaGastosProps) {
  const [gastoActivo, setGastoActivo] = useState<Gasto | null>(null);

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-2xl font-black mb-6 flex items-center gap-3">
        <i className="fa-solid fa-receipt text-blue-600"></i>
        Gastos registrados
      </h2>

      {gastos.length === 0 && (
        <div className="bg-white p-6 rounded-xl shadow text-center text-gray-400">
          <i className="fa-solid fa-folder-open text-3xl mb-2"></i>
          <p>No hay gastos registrados</p>
        </div>
      )}

      <div className="space-y-3">
        {gastos.map((g) => (
          <div
            key={g.id}
            onClick={() => setGastoActivo(g)}
            className="group bg-white p-5 rounded-2xl shadow hover:shadow-lg transition cursor-pointer flex justify-between items-center border border-transparent hover:border-blue-200"
          >
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600">
                <i className="fa-solid fa-file-invoice-dollar"></i>
              </div>

              <div>
                <p className="font-black text-lg">
                  ${Number(g.valor).toLocaleString()}
                </p>

                <p className="text-sm text-gray-600 flex items-center gap-2">
                  <i className="fa-solid fa-store text-xs"></i>
                  {g.proveedor}
                </p>

                <p className="text-xs text-gray-400 flex items-center gap-2">
                  <i className="fa-solid fa-calendar-days"></i>
                  {g.fechaDocumento}
                </p>
              </div>
            </div>

            <i className="fa-solid fa-chevron-right text-gray-300 group-hover:text-blue-500 transition"></i>
          </div>
        ))}
      </div>

      {gastoActivo && (
        <ModalGasto
          gasto={gastoActivo}
          onClose={() => setGastoActivo(null)}
        />
      )}
    </div>
  );
}

/* ================= MODAL ================= */

interface ModalGastoProps {
  gasto: Gasto;
  onClose: () => void;
}

function ModalGasto({ gasto, onClose }: ModalGastoProps) {
  const archivo = gasto.archivo ?? null;
  const archivoUrl = archivo ? URL.createObjectURL(archivo) : null;

  const esPdf = archivo?.type === "application/pdf";
  const esImagen = archivo?.type.startsWith("image/");

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col">

        {/* HEADER */}
        <div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center z-10">
          <h3 className="text-xl font-black flex items-center gap-2">
            <i className="fa-solid fa-file-invoice-dollar text-blue-600"></i>
            Detalle del gasto
          </h3>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-500 hover:text-black"
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        {/* CONTENIDO */}
        <div className="p-6 space-y-6 overflow-y-auto">

          {/* DATOS */}
          <Section title="Información del gasto" icon="fa-receipt">
            <div className="grid md:grid-cols-2 gap-4">
              <Campo icon="fa-store" label="Proveedor" value={gasto.proveedor} />
              <Campo icon="fa-id-card" label="RUT Proveedor" value={gasto.rutProveedor} />
              <Campo icon="fa-file-lines" label="Tipo documento" value={gasto.tipoDocumento} />
              <Campo icon="fa-hashtag" label="N° Documento" value={gasto.numeroDocumento} />
              <Campo icon="fa-calendar-days" label="Fecha documento" value={gasto.fechaDocumento} />
              <Campo
                icon="fa-dollar-sign"
                label="Valor"
                value={`$${Number(gasto.valor).toLocaleString()}`}
                highlight
              />
              <Campo icon="fa-tag" label="Concepto" value={gasto.concepto || "-"} />
              <Campo icon="fa-align-left" label="Glosa" value={gasto.glosa || "-"} />
              <Campo icon="fa-circle-check" label="Autorización" value={gasto.autorizacion || "-"} />
            </div>
          </Section>

          {/* CUENTA */}
          <Section title="Cuenta bancaria" icon="fa-building-columns">
            <div className="grid md:grid-cols-2 gap-4">
              <Campo icon="fa-building-columns" label="Banco" value={gasto.banco} />
              <Campo icon="fa-user" label="Beneficiario" value={gasto.beneficiario} />
              <Campo icon="fa-id-card" label="RUT Cuenta" value={gasto.rutCuenta} />
              <Campo icon="fa-credit-card" label="N° Cuenta" value={gasto.numeroCuenta} />
              <Campo icon="fa-envelope" label="Email" value={gasto.email} />
            </div>
          </Section>

          {/* DOCUMENTO */}
          {archivoUrl && (
            <Section title="Documento adjunto" icon="fa-paperclip">
              <div className="rounded-xl p-4 bg-slate-50">
                {esPdf && (
                  <iframe
                    src={archivoUrl}
                    className="w-full h-96 rounded border"
                  />
                )}

                {esImagen && (
                  <img
                    src={archivoUrl}
                    alt="Documento"
                    className="w-full max-h-[500px] object-contain rounded bg-white"
                  />
                )}

                {!esPdf && !esImagen && archivo && (
                  <a
                    href={archivoUrl}
                    download={archivo.name}
                    className="text-blue-600 underline text-sm flex items-center gap-2"
                  >
                    <i className="fa-solid fa-download"></i>
                    Descargar archivo
                  </a>
                )}
              </div>
            </Section>
          )}
        </div>
      </div>
    </div>
  );
}

/* ================= UI HELPERS ================= */

interface SectionProps {
  title: string;
  icon: string;
  children: React.ReactNode;
}

function Section({ title, icon, children }: SectionProps) {
  return (
    <div>
      <h4 className="font-bold mb-3 flex items-center gap-2">
        <i className={`fa-solid ${icon} text-indigo-600`}></i>
        {title}
      </h4>
      <div className="bg-white rounded-2xl border p-4">{children}</div>
    </div>
  );
}

interface CampoProps {
  label: string;
  value: string;
  icon: string;
  highlight?: boolean;
}

function Campo({ label, value, icon, highlight }: CampoProps) {
  return (
    <div className={`p-3 rounded-xl ${highlight ? "bg-green-50" : "bg-slate-50"}`}>
      <p className="text-gray-400 text-xs flex items-center gap-2 mb-1">
        <i className={`fa-solid ${icon}`}></i>
        {label}
      </p>
      <p className={`font-medium break-all ${highlight ? "text-green-700 font-bold" : ""}`}>
        {value}
      </p>
    </div>
  );
}
