import React, { useState } from 'react';

// --- CONFIGURACIÓN DE USUARIOS ---
const USERS = [
  { id: 1, user: 'tesorero', pass: '123', role: 'ADMIN', name: 'Tesorero Principal', ministerio: 'Todos' },
  { id: 2, user: 'ayudante', pass: '123', role: 'ASSISTANT', name: 'Ayudante Tesorería', ministerio: 'Todos' },
  { id: 3, user: 'musica', pass: '123', role: 'USER', name: 'Director Música', ministerio: 'Música' },
  { id: 4, user: 'jovenes', pass: '123', role: 'USER', name: 'Director Jóvenes', ministerio: 'Jóvenes' },
];

const MINISTERIOS = ["Infantiles", "Jóvenes", "Música", "Tesorería", "Evangelismo", "Secretaría"];
const TIPOS_DOC = ["factura", "boleta", "honorario"];
const AUTORIZADORES = ["director", "pastor", "primer anciano"];

const ESTADO_STYLE = {
  'draft': 'bg-slate-100 text-slate-600',
  'revisado': 'bg-blue-100 text-blue-700',
  'rechazado': 'bg-red-100 text-red-700',
  'aprobado': 'bg-emerald-100 text-emerald-700'
};

// --- COMPONENTE AUXILIAR: VER ARCHIVOS ---
const VerAdjuntos = ({ archivos }) => {
  if (!archivos || archivos.length === 0) return <span className="text-gray-400 text-xs italic font-normal">Sin documentos</span>;
  return (
    <div className="flex flex-wrap gap-2 mt-2">
      {archivos.map((file, index) => {
        const fileUrl = URL.createObjectURL(file);
        return (
          <a key={index} href={fileUrl} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-1 px-3 py-1 bg-white border border-blue-300 text-blue-700 rounded-full text-[10px] font-black hover:bg-blue-50 shadow-sm transition">
            {file.type.startsWith('image/') ? '📸 FOTO' : '📄 PDF'}
          </a>
        );
      })}
    </div>
  );
};

// --- LOGIN ---
const Login = ({ onLogin }) => {
  const [u, setU] = useState('');
  const [p, setP] = useState('');
  const [error, setError] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 p-4 font-sans">
      <form onSubmit={(e) => {
        e.preventDefault();
        const found = USERS.find(user => user.user === u && user.pass === p);
        if (found) onLogin(found); else setError(true);
      }} className="bg-white p-10 rounded-[2.5rem] shadow-2xl w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-black text-slate-800 tracking-tighter italic">CHURCH<span className="text-blue-600">FLOW</span></h1>
          <p className="text-slate-400 font-bold text-[10px] uppercase tracking-widest mt-2">Finanzas e Institucional</p>
        </div>
        {error && <p className="bg-red-50 text-red-600 p-3 rounded-xl text-sm mb-4 text-center font-bold">Error de acceso</p>}
        <div className="space-y-4">
          <input className="w-full p-4 bg-slate-100 rounded-2xl border-none font-medium" placeholder="Usuario" value={u} onChange={e => setU(e.target.value)} />
          <input type="password" className="w-full p-4 bg-slate-100 rounded-2xl border-none font-medium" placeholder="Contraseña" value={p} onChange={e => setP(e.target.value)} />
          <button className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black shadow-lg hover:bg-blue-600 transition-all">ENTRAR AL SISTEMA</button>
        </div>
      </form>
    </div>
  );
};

// --- APP PRINCIPAL ---
export default function App() {
  const [user, setUser] = useState(null);
  const [gastos, setGastos] = useState([]);
  const [eventos, setEventos] = useState([]);
  const [view, setView] = useState('ver-gastos');
  const [editingGasto, setEditingGasto] = useState(null);

  if (!user) return <Login onLogin={setUser} />;

  const isAdmin = user.role === 'ADMIN';
  const isAssistant = user.role === 'ASSISTANT';
  const isTreasuryTeam = isAdmin || isAssistant;

  const filteredGastos = gastos.filter(g => isTreasuryTeam || g.ministerio === user.ministerio);
  const filteredEventos = eventos.filter(e => isTreasuryTeam || e.ministerioResponsable === user.ministerio);

  const updateEventoStatus = (eventoId, nuevoEstado, observacion = "") => {
    setEventos(eventos.map(e => e.id === eventoId ? { ...e, estado: nuevoEstado, observacion } : e));
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row font-sans">
      <nav className="w-full md:w-72 bg-slate-900 text-white p-6 flex flex-col shadow-2xl">
        <div className="mb-10 bg-slate-800 p-5 rounded-3xl border border-slate-700">
          <p className="text-[10px] font-black text-blue-400 uppercase mb-1">{user.role}</p>
          <h2 className="text-lg font-bold truncate">{user.name}</h2>
          <p className="text-xs text-slate-400 italic">{user.ministerio}</p>
        </div>

        <div className="space-y-2 flex-1">
          <button onClick={() => setView('ver-gastos')} className={`w-full text-left p-3 rounded-xl transition ${view === 'ver-gastos' ? 'bg-blue-600' : 'hover:bg-slate-800'}`}>🔍 Gastos</button>
          <button onClick={() => {setEditingGasto(null); setView('subir-gasto')}} className={`w-full text-left p-3 rounded-xl transition ${view === 'subir-gasto' ? 'bg-blue-600' : 'hover:bg-slate-800'}`}>➕ Nuevo Gasto</button>
          <div className="h-px bg-slate-800 my-4" />
          <button onClick={() => setView('ver-eventos')} className={`w-full text-left p-3 rounded-xl transition ${view === 'ver-eventos' ? 'bg-emerald-600' : 'hover:bg-slate-800'}`}>📅 Eventos</button>
          <button onClick={() => setView('subir-evento')} className={`w-full text-left p-3 rounded-xl transition ${view === 'subir-evento' ? 'bg-emerald-600' : 'hover:bg-slate-800'}`}>🚀 Nuevo Evento</button>
        </div>

        <button onClick={() => setUser(null)} className="mt-10 p-4 bg-slate-800 text-red-400 rounded-2xl font-bold hover:bg-red-600 transition">CERRAR SESIÓN</button>
      </nav>

      <main className="flex-1 p-6 md:p-12 overflow-y-auto h-screen">
        {view === 'ver-gastos' && <VistaGastos gastos={filteredGastos} onEdit={(g) => {setEditingGasto(g); setView('subir-gasto')}} isAdmin={isTreasuryTeam} />}
        {view === 'subir-gasto' && (
          <FormGasto 
            onSave={(d) => {
              if(editingGasto) setGastos(gastos.map(g => g.id === editingGasto.id ? {...d, id: g.id} : g));
              else setGastos([...gastos, {...d, id: Date.now(), vinculado: false}]);
              setView('ver-gastos');
            }} 
            initialData={editingGasto} 
            forcedMin={isTreasuryTeam ? null : user.ministerio} 
          />
        )}
        {view === 'ver-eventos' && <VistaEventos eventos={filteredEventos} gastos={gastos} user={user} onStatusUpdate={updateEventoStatus} />}
        {view === 'subir-evento' && (
          <FormEvento 
            onSave={(d) => {
              const final = {...d, estado: 'draft'};
              setEventos([...eventos, {...final, id: Date.now()}]);
              const ids = [...eventos, final].flatMap(e => e.gastosIds || []);
              setGastos(prev => prev.map(g => ({...g, vinculado: ids.includes(g.id)})));
              setView('ver-eventos');
            }}
            gastosLibres={filteredGastos.filter(g => !g.vinculado)}
            defaultMinisterio={user.ministerio === 'Todos' ? 'Tesorería' : user.ministerio}
            isAdminMode={isTreasuryTeam}
          />
        )}
      </main>
    </div>
  );
}

// --- VISTA EVENTOS ---
function VistaEventos({ eventos, gastos, user, onStatusUpdate }) {
  const [obs, setObs] = useState("");
  const [showRechazo, setShowRechazo] = useState(null);
  const isAdmin = user.role === 'ADMIN';
  const isAssistant = user.role === 'ASSISTANT';

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <h2 className="text-3xl font-black text-slate-800">Control de Eventos</h2>
      {eventos.map(ev => {
        const susGastos = gastos.filter(g => ev.gastosIds.includes(g.id));
        const total = susGastos.reduce((a, b) => a + Number(b.valor), 0);
        return (
          <div key={ev.id} className="bg-white rounded-[2.5rem] shadow-xl border border-slate-200 overflow-hidden">
            <div className="p-8 bg-slate-50 flex flex-col md:flex-row justify-between border-b gap-6">
              <div>
                <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter ${ESTADO_STYLE[ev.estado]}`}>{ev.estado}</span>
                <h3 className="text-2xl font-black text-slate-800 mt-2 uppercase">{ev.nombre}</h3>
                <p className="text-xs font-bold text-slate-400">{ev.ministerioResponsable} • {ev.fecha}</p>
                {ev.observacion && <div className="mt-4 p-3 bg-red-50 border border-red-100 rounded-xl text-red-700 text-xs"><strong>Rechazo:</strong> {ev.observacion}</div>}
              </div>
              <div className="text-right flex flex-col justify-center items-end">
                <p className="text-4xl font-black text-slate-900">${total.toLocaleString()}</p>
                <div className="mt-4 flex gap-2">
                  {(isAdmin || isAssistant) && ev.estado !== 'aprobado' && (
                    <>
                      {isAssistant && ev.estado === 'draft' && <button onClick={() => onStatusUpdate(ev.id, 'revisado')} className="px-4 py-2 bg-blue-600 text-white text-xs font-black rounded-xl">REVISADO ✓</button>}
                      {isAdmin && (ev.estado === 'revisado' || ev.estado === 'draft') && <button onClick={() => onStatusUpdate(ev.id, 'aprobado')} className="px-4 py-2 bg-emerald-600 text-white text-xs font-black rounded-xl">APROBAR $$$</button>}
                      <button onClick={() => setShowRechazo(ev.id)} className="px-4 py-2 bg-white border border-red-200 text-red-600 text-xs font-black rounded-xl">RECHAZAR</button>
                    </>
                  )}
                </div>
              </div>
            </div>
            {showRechazo === ev.id && (
              <div className="p-8 bg-red-50 border-b border-red-100 animate-in slide-in-from-top duration-300">
                <textarea className="w-full p-4 rounded-2xl border-none shadow-inner text-sm mb-4" placeholder="Razón del rechazo..." value={obs} onChange={e => setObs(e.target.value)} />
                <div className="flex gap-2">
                  <button onClick={() => { onStatusUpdate(ev.id, 'rechazado', obs); setShowRechazo(null); setObs(""); }} className="px-6 py-2 bg-red-600 text-white font-black text-xs rounded-xl">Confirmar</button>
                  <button onClick={() => setShowRechazo(null)} className="px-6 py-2 bg-slate-200 text-slate-600 font-black text-xs rounded-xl">Cancelar</button>
                </div>
              </div>
            )}
            <div className="p-8 grid gap-4">{susGastos.map(g => (
              <div key={g.id} className="p-5 bg-white border border-slate-100 rounded-3xl flex justify-between items-center group hover:shadow-md transition">
                <div className="flex-1">
                  <p className="font-bold text-slate-800">{g.descripcion}</p>
                  <VerAdjuntos archivos={g.archivos} />
                </div>
                <span className="font-black text-xl text-slate-800 ml-4">${Number(g.valor).toLocaleString()}</span>
              </div>
            ))}</div>
          </div>
        );
      })}
    </div>
  );
}

// --- FORMULARIO GASTO ---
function FormGasto({ onSave, initialData, forcedMin }) {
  const [fd, setFd] = useState(initialData || { descripcion: '', fecha: '', tipoDocumento: 'factura', valor: '', proveedor: '', rut: '', glosa: '', ministerio: forcedMin || MINISTERIOS[0], archivos: [] });
  return (
    <form onSubmit={e => {e.preventDefault(); onSave(fd)}} className="max-w-3xl mx-auto bg-white p-10 rounded-[2.5rem] shadow-xl border">
      <h2 className="text-3xl font-black text-slate-800 mb-8">Información del Gasto</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="md:col-span-2"><input required className="w-full p-4 bg-slate-50 rounded-2xl border-none font-bold" placeholder="Descripción" value={fd.descripcion} onChange={e => setFd({...fd, descripcion: e.target.value})} /></div>
        <select disabled={!!forcedMin} className="w-full p-4 bg-slate-100 rounded-2xl border-none font-bold text-blue-600" value={fd.ministerio} onChange={e => setFd({...fd, ministerio: e.target.value})}>
          {MINISTERIOS.map(m => <option key={m} value={m}>{m}</option>)}
        </select>
        <input type="number" required className="w-full p-4 bg-slate-50 rounded-2xl border-none font-black text-xl text-emerald-600" placeholder="Monto" value={fd.valor} onChange={e => setFd({...fd, valor: e.target.value})} />
        <input placeholder="Razón Social" className="p-4 bg-slate-50 rounded-2xl border-none text-sm" value={fd.proveedor} onChange={e => setFd({...fd, proveedor: e.target.value})} />
        <input placeholder="RUT" className="p-4 bg-slate-50 rounded-2xl border-none text-sm" value={fd.rut} onChange={e => setFd({...fd, rut: e.target.value})} />
        <textarea placeholder="Glosa/Detalle..." className="md:col-span-2 p-4 bg-slate-50 rounded-2xl border-none h-24 text-sm" value={fd.glosa} onChange={e => setFd({...fd, glosa: e.target.value})} />
        <div className="md:col-span-2 p-6 bg-blue-50 border-2 border-dashed border-blue-200 rounded-3xl text-center">
          <input type="file" multiple onChange={e => setFd({...fd, archivos: Array.from(e.target.files)})} className="text-xs" />
        </div>
      </div>
      <button className="w-full mt-10 py-5 bg-slate-900 text-white rounded-3xl font-black text-lg shadow-2xl">GUARDAR GASTO</button>
    </form>
  );
}

// --- VISTA GASTOS ---
function VistaGastos({ gastos, onEdit }) {
  return (
    <div className="max-w-5xl mx-auto space-y-4">
      <h2 className="text-3xl font-black text-slate-800">Listado de Gastos</h2>
      {gastos.map(g => (
        <div key={g.id} className="bg-white p-6 rounded-[2rem] shadow-sm border flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex-1">
            <span className="bg-blue-100 text-blue-700 text-[10px] font-black px-2 py-1 rounded-lg uppercase">{g.ministerio}</span>
            <h3 className="text-xl font-bold text-slate-800 mt-1">{g.descripcion}</h3>
            <p className="text-xs text-slate-400 font-medium">{g.proveedor} • {g.fecha}</p>
            <VerAdjuntos archivos={g.archivos} />
          </div>
          <div className="flex items-center gap-6">
            <p className="text-2xl font-black text-slate-900">${Number(g.valor).toLocaleString()}</p>
            <button onClick={() => onEdit(g)} className="p-4 bg-slate-50 hover:bg-slate-900 hover:text-white rounded-2xl transition">✏️</button>
          </div>
        </div>
      ))}
    </div>
  );
}

// --- FORMULARIO EVENTO (ACTUALIZADO PARA TESORERÍA) ---
function FormEvento({ onSave, gastosLibres, defaultMinisterio, isAdminMode }) {
  const [ev, setEv] = useState({ nombre: '', fecha: '', gastosIds: [], ministerioResponsable: defaultMinisterio });
  return (
    <div className="max-w-2xl mx-auto bg-white p-10 rounded-[2.5rem] shadow-2xl border">
      <h2 className="text-3xl font-black text-slate-800 mb-8 tracking-tighter italic">Nueva Actividad</h2>
      <div className="space-y-6">
        <input className="w-full p-5 bg-slate-50 rounded-2xl border-none font-black text-xl" placeholder="Nombre del Evento" value={ev.nombre} onChange={e => setEv({...ev, nombre: e.target.value})} />
        
        <div className="grid grid-cols-2 gap-4">
          <input type="date" className="p-4 bg-slate-50 rounded-2xl border-none font-bold" value={ev.fecha} onChange={e => setEv({...ev, fecha: e.target.value})} />
          <select 
            disabled={!isAdminMode} 
            className="p-4 bg-slate-100 rounded-2xl border-none font-black text-blue-600 uppercase text-xs" 
            value={ev.ministerioResponsable} 
            onChange={e => setEv({...ev, ministerioResponsable: e.target.value})}
          >
            {MINISTERIOS.map(m => <option key={m} value={m}>{m}</option>)}
          </select>
        </div>

        <div className="p-6 bg-slate-50 rounded-[2rem] border-2 border-slate-100">
          <p className="text-[10px] font-black text-slate-400 uppercase mb-4 tracking-widest text-center">Vincular Gastos Disponibles</p>
          <div className="max-h-60 overflow-y-auto space-y-2">
            {gastosLibres.map(g => (
              <label key={g.id} className={`flex justify-between items-center p-4 rounded-2xl cursor-pointer transition ${ev.gastosIds.includes(g.id) ? 'bg-blue-600 text-white shadow-lg' : 'bg-white hover:bg-blue-50 border'}`}>
                <div>
                  <p className="text-[10px] font-black uppercase opacity-60">{g.ministerio}</p>
                  <p className="font-bold text-sm">{g.descripcion}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-black">${Number(g.valor).toLocaleString()}</span>
                  <input type="checkbox" className="hidden" checked={ev.gastosIds.includes(g.id)} onChange={() => {
                    const ids = ev.gastosIds.includes(g.id) ? ev.gastosIds.filter(id => id !== g.id) : [...ev.gastosIds, g.id];
                    setEv({...ev, gastosIds: ids});
                  }} />
                  <div className={`w-5 h-5 rounded-full border-2 ${ev.gastosIds.includes(g.id) ? 'bg-white border-white' : 'border-slate-300'}`} />
                </div>
              </label>
            ))}
          </div>
        </div>
        <button onClick={() => onSave(ev)} className="w-full py-5 bg-emerald-600 text-white rounded-[2rem] font-black text-xl shadow-xl">GUARDAR ACTIVIDAD</button>
      </div>
    </div>
  );
}