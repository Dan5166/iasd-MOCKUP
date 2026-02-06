import { useState, type ChangeEvent, type FormEvent } from "react";
import { LISTA_CONCEPTOS_ACMS } from "../db/hardCode";
import type { Usuario } from "../db/hardCode";

/* ================= TIPOS ================= */

type TipoDocumento = "boleta" | "factura" | "honorario";
type ModoCuenta = "existente" | "nueva";

interface Cuenta {
  id: number;
  banco: string;
  numeroCuenta: string;
  beneficiario: string;
  rut: string;
  email: string;
}

interface GastoFormData {
  tipoDocumento: TipoDocumento;
  fechaDocumento: string;
  valor: string;
  autorizacion: string;
  numeroDocumento: string;
  proveedor: string;
  rutProveedor: string;
  concepto: string;
  glosa: string;
  archivo: File | null;

  banco: string;
  numeroCuenta: string;
  beneficiario: string;
  rutCuenta: string;
  email: string;
}

interface Gasto extends GastoFormData {
  cuentaId: number | string;
}

interface Props {
  onSave: (gasto: Gasto) => void;
  initialData?: GastoFormData;
  gastos: Gasto[];
  user: Usuario;
  setUser: React.Dispatch<React.SetStateAction<Usuario | null>>;
}

/* ================= COMPONENT ================= */

export function FormGasto({
  onSave,
  initialData,
  gastos,
  user,
  setUser,
}: Props) {
  const [fd, setFd] = useState<GastoFormData>(
    initialData ?? {
      tipoDocumento: "boleta",
      fechaDocumento: "",
      valor: "",
      autorizacion: "",
      numeroDocumento: "",
      proveedor: "",
      rutProveedor: "",
      concepto: "",
      glosa: "",
      archivo: null,

      banco: "",
      numeroCuenta: "",
      beneficiario: "",
      rutCuenta: "",
      email: "",
    },
  );

  const monto = Number(fd.valor);

  const MAX_MONTO = 1_000_000;

  const AUTORIZACIONES_MAYOR_MONTO = ["PASTOR", "PRIMER ANCIANO"];

  const [modoCuenta, setModoCuenta] = useState<ModoCuenta>(
    user.cuentas.length ? "existente" : "nueva",
  );
  const [cuentaSeleccionada, setCuentaSeleccionada] = useState<string>("");
  const [guardarCuenta, setGuardarCuenta] = useState<boolean>(false);
  function validarCampos(): boolean {
    const obligatorios = [
      fd.tipoDocumento,
      fd.fechaDocumento,
      fd.valor,
      fd.autorizacion,
      fd.numeroDocumento,
      fd.proveedor,
      fd.rutProveedor,
      fd.concepto,
      fd.archivo,
    ];

    if (obligatorios.some((v) => !v)) {
      alert("❌ Debe completar todos los campos obligatorios");
      return false;
    }

    const monto = Number(fd.valor);

    if (monto > MAX_MONTO) {
      if (!AUTORIZACIONES_MAYOR_MONTO.includes(fd.autorizacion)) {
        alert(
          "❌ Gastos sobre $1.000.000 requieren autorización de Pastor o Primer Anciano",
        );
        return false;
      }
    }

    if (modoCuenta === "existente" && !cuentaSeleccionada) {
      alert("❌ Debe seleccionar una cuenta bancaria");
      return false;
    }

    if (modoCuenta === "nueva") {
      const cuentaObligatoria = [
        fd.banco,
        fd.numeroCuenta,
        fd.beneficiario,
        fd.rutCuenta,
        fd.email,
      ];

      if (cuentaObligatoria.some((v) => !v)) {
        alert("❌ Complete todos los datos de la cuenta bancaria");
        return false;
      }
    }

    return true;
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!validarCampos()) return;

    if (gastos.some((g) => g.numeroDocumento === fd.numeroDocumento)) {
      alert("❌ Número de documento ya existe");
      return;
    }

    let cuentaId: number | string;

    if (modoCuenta === "existente") {
      cuentaId = cuentaSeleccionada;
    } else {
      const nuevaCuenta: Cuenta = {
        id: Date.now(),
        banco: fd.banco,
        numeroCuenta: fd.numeroCuenta,
        beneficiario: fd.beneficiario,
        rut: fd.rutCuenta,
        email: fd.email,
      };

      if (guardarCuenta) {
        setUser((prev) =>
          prev
            ? {
                ...prev,
                cuentas: [...prev.cuentas, nuevaCuenta],
              }
            : prev,
        );
      }

      cuentaId = nuevaCuenta.id;
    }

    onSave({ ...fd, cuentaId });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-4xl mx-auto bg-white p-8 rounded-3xl shadow-xl space-y-10"
    >
      {/* ================= DOCUMENTO ================= */}
      <Section title="Documento a reembolsar" icon="fa-file-invoice" warning>
        <div className="grid md:grid-cols-2 gap-4 mt-4">
          <Select
            required
            label="Tipo de documento"
            icon="fa-file-lines"
            value={fd.tipoDocumento}
            onChange={(e) =>
              setFd({ ...fd, tipoDocumento: e.target.value as TipoDocumento })
            }
            options={["boleta", "factura", "honorario"]}
          />

          <Input
            required
            type="date"
            label="Fecha del documento"
            icon="fa-calendar-days"
            value={fd.fechaDocumento}
            onChange={(e) => setFd({ ...fd, fechaDocumento: e.target.value })}
          />

          <Input
            required
            type="number"
            label="Valor a reembolsar"
            icon="fa-dollar-sign"
            value={fd.valor}
            onChange={(e) => setFd({ ...fd, valor: e.target.value })}
          />

          {Number(fd.valor) > MAX_MONTO && (
            <p className="text-xs text-red-600 mt-1">
              ⚠️ Montos sobre $1.000.000 requieren autorización de Pastor o
              Primer Anciano
            </p>
          )}

          <Select
            required
            label="Autorización"
            icon="fa-circle-check"
            value={fd.autorizacion}
            onChange={(e) => setFd({ ...fd, autorizacion: e.target.value })}
            options={
              monto > MAX_MONTO
                ? ["PASTOR", "PRIMER ANCIANO"]
                : ["DIRECTOR DE DEPARTAMENTO", "PASTOR", "PRIMER ANCIANO"]
            }
          />

          <Input
            required
            label="Número documento"
            icon="fa-hashtag"
            value={fd.numeroDocumento}
            onChange={(e) => setFd({ ...fd, numeroDocumento: e.target.value })}
          />

          <Input
            required
            label="Proveedor"
            icon="fa-store"
            value={fd.proveedor}
            onChange={(e) => setFd({ ...fd, proveedor: e.target.value })}
          />

          <Input
            required
            label="RUT emisor"
            icon="fa-id-card"
            value={fd.rutProveedor}
            onChange={(e) => setFd({ ...fd, rutProveedor: e.target.value })}
          />

          <Select
            required
            label="Concepto"
            icon="fa-tag"
            value={fd.concepto}
            onChange={(e) => setFd({ ...fd, concepto: e.target.value })}
            options={LISTA_CONCEPTOS_ACMS}
          />

          <div className="md:col-span-2">
            <Input
              label="Glosa (opcional)"
              icon="fa-align-left"
              value={fd.glosa}
              onChange={(e) => setFd({ ...fd, glosa: e.target.value })}
            />
          </div>
        </div>

        <div className="mt-6 border-2 border-dashed rounded-xl p-4 text-center bg-white">
          <p className="text-xs font-bold mb-2">Subir documento *</p>
          <input
            required
            type="file"
            accept="application/pdf,image/png,image/jpeg"
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              setFd({ ...fd, archivo: e.target.files?.[0] || null })
            }
          />
        </div>
      </Section>

      {/* ================= CUENTA ================= */}
      <Section title="Información para reembolso" icon="fa-building-columns">
        {user.cuentas.length > 0 && (
          <div className="flex gap-4 mb-6">
            <Radio
              label="Usar cuenta guardada"
              checked={modoCuenta === "existente"}
              onChange={() => setModoCuenta("existente")}
            />
            <Radio
              label="Agregar nueva cuenta"
              checked={modoCuenta === "nueva"}
              onChange={() => setModoCuenta("nueva")}
            />
          </div>
        )}

        {modoCuenta === "existente" && (
          <select
            required
            className="w-full p-3 border rounded-xl"
            value={cuentaSeleccionada}
            onChange={(e) => setCuentaSeleccionada(e.target.value)}
          >
            <option value="">Seleccione una cuenta</option>
            {user.cuentas.map((c) => (
              <option key={c.id} value={c.id}>
                {c.banco} ••••{c.numeroCuenta.slice(-4)}
              </option>
            ))}
          </select>
        )}

        {modoCuenta === "nueva" && (
          <div className="grid md:grid-cols-2 gap-4">
            <Input
              required
              label="Banco"
              onChange={(e) => setFd({ ...fd, banco: e.target.value })}
            />
            <Input
              required
              label="Número cuenta"
              onChange={(e) => setFd({ ...fd, numeroCuenta: e.target.value })}
            />
            <Input
              required
              label="Beneficiario"
              onChange={(e) => setFd({ ...fd, beneficiario: e.target.value })}
            />
            <Input
              required
              label="RUT titular"
              onChange={(e) => setFd({ ...fd, rutCuenta: e.target.value })}
            />
            <Input
              required
              label="Email"
              className="md:col-span-2"
              onChange={(e) => setFd({ ...fd, email: e.target.value })}
            />

            <label className="md:col-span-2 flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={guardarCuenta}
                onChange={(e) => setGuardarCuenta(e.target.checked)}
              />
              Guardar esta cuenta en mi perfil
            </label>
          </div>
        )}
      </Section>

      <button className="w-full bg-black text-white p-5 rounded-xl font-black text-lg">
        Enviar gasto
      </button>
    </form>
  );
}

/* ================= UI ================= */

interface SectionProps {
  title: string;
  icon: string;
  warning?: boolean;
  children: React.ReactNode;
}

function Section({ title, icon, children, warning }: SectionProps) {
  return (
    <section className="border rounded-2xl p-6 bg-slate-50">
      <h3 className="font-black text-lg flex items-center gap-2 mb-2">
        <i className={`fa-solid ${icon}`}></i>
        {title}
      </h3>
      {warning && (
        <p className="text-xs bg-yellow-100 p-3 rounded border mb-4">
          Documento tributario obligatorio
        </p>
      )}
      {children}
    </section>
  );
}

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  icon?: string;
}

function Input({ label, icon, className = "", ...props }: InputProps) {
  return (
    <div className={className}>
      {label && (
        <label className="text-xs font-bold mb-1 flex gap-2">
          {icon && <i className={`fa-solid ${icon}`}></i>}
          {label}
        </label>
      )}
      <input {...props} className="w-full p-3 border rounded-xl" />
    </div>
  );
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  icon: string;
  options: string[];
}

function Select({ label, icon, options, ...props }: SelectProps) {
  return (
    <div>
      <label className="text-xs font-bold mb-1 flex gap-2">
        <i className={`fa-solid ${icon}`}></i>
        {label}
      </label>
      <select {...props} className="w-full p-3 border rounded-xl">
        <option value="">Seleccione</option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </div>
  );
}

interface RadioProps {
  label: string;
  checked: boolean;
  onChange: () => void;
}

function Radio({ label, checked, onChange }: RadioProps) {
  return (
    <label
      className={`flex gap-2 items-center p-3 rounded-xl border cursor-pointer ${
        checked ? "bg-blue-100" : ""
      }`}
    >
      <input type="radio" checked={checked} onChange={onChange} />
      {label}
    </label>
  );
}
