/* ================= TIPOS ================= */

export type RolUsuario = "ADMIN" | "ASSISTANT" | "USER";

export interface CuentaBancaria {
  id: number;
  banco: string;
  numeroCuenta: string;
  beneficiario: string;
  rut: string;
  email: string;
}

export interface Usuario {
  id: number;
  user: string;
  pass: string;
  role: RolUsuario;
  name: string;
  ministerio: string;
  cuentas: CuentaBancaria[];
}

/* ================= CONFIG ================= */

export const USERS: Usuario[] = [
  {
    id: 1,
    user: "felipe_bersano",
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

export const LISTA_CONCEPTOS_ACMS: string[] = ["100-Adquisición de Edificios"
,"101-Adquisición de máquinas y Equipos"
,"102-Adquisición de Muebles y Utensilios"
,"103-Adquisición de Terrenos"
,"104-Adquisicion de vehiculos"
,"105-Construcción - Mano de Obra"
,"106-Construcción - Material"
,"400-Salario Limpieza"
,"401-Salario Obrero Biblico"
,"500-Agua y Desague"
,"501-Alquiler"
,"502-Actividades Sociales"
,"503-Auxilios a otras congregaciónes"
,"504-Becas y Auxilios a estudiantes"
,"505-Conservación de edificios"
,"506-Conservación de Jardines"
,"507-Conservación de máquinas y equipos"
,"508-Conservación de Muebles y Utensilios"
,"509-Conservación de Vehiculos"
,"510-Correos"
,"511-Cursos y Entrenamientos"
,"512-Energía Eléctrica"
,"513-Evangelismo"
,"514-Fotocopias"
,"515-Impuestos y tasas"
,"516-Impresos e Informativos"
,"517-Intereses y Multas"
,"518-Libros y Revistas"
,"519-Material de Escritorio"
,"520-Material de Higiene y Limpieza"
,"521-Ornamentación"
,"522-Radio y TV"
,"523-Seguros"
,"524-Servicios de Terceros"
,"525-Tarifas Bancarias"
,"526-Teléfono Fax e Internet"
,"527-Viajes / Pasajes"
,"529-Asistencia Social y Médica"
,"530-Iglesia C/C"
,"531-Gas y Calefacción"
,"532-Géneros Alimenticios"
,"533-Canasta Familiar"
,"534-Material de Consumo"
,"535-Seguridad y Vigilancia"
,"536-Gastos Escribanía/Legales"
,"537-Fletes y Transportes"
,"538-Vale - Transporte"
,"539-Compras Vía Asociación / Misión"
,"540-Exámen medico"
,"541-Seguros vía Asociación / Misión"
,"542-Evento y Programación - Iglesia"
,"543-Impuestos Retenido"
,"581-Otorgamientos"]