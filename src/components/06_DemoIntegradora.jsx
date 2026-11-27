import { useState, useMemo, useEffect } from 'react';
import ResumenKPIs from './ResumenKPIs.jsx';

// ============================================================================
// [CLAVE EXPOSICIÓN 6] DEMO INTEGRADORA DE TODAS LAS CARACTERÍSTICAS DE JSX
// ----------------------------------------------------------------------------
// Este componente reúne en un caso real de aula:
// - Fragmentos (<>...</>) y atributos camelCase (className, onClick, onChange)
// - Expresiones JS { } y estilos en línea dinámicos style={{ }}
// - Renderizado condicional (ternario + && booleano seguro)
// - Listas con .map() y key única estable
// - Comunicación mediante props y composición de componentes (ResumenKPIs)
// - Persistencia en localStorage (Ticket 10)
// - Búsqueda, ordenación y altas dinámicas (Tickets 07 y 08)
// ============================================================================

const EXPEDIENTES_INICIALES = [
  { id: 101, nombre: 'Lucía Serrano', nota: 8.7, modulos: ['DI', 'PSP', 'AD'] },
  { id: 102, nombre: 'Marcos Vega', nota: 4.3, modulos: ['DI', 'SGE'] },
  { id: 103, nombre: 'Sofía Navarro', nota: 9.5, modulos: ['DI', 'PSP', 'AD', 'PMDM'] }
];

const STORAGE_KEY = 'dam2_expedientes';

function TarjetaExpediente({ alumno, seleccionado, onSeleccionar, onEliminar }) {
  const aprobado = Number(alumno.nota) >= 5;

  return (
    <article
      className="box"
      style={{
        borderColor: seleccionado ? '#38bdf8' : 'var(--border)',
        borderWidth: seleccionado ? '2px' : '1px',
        boxShadow: seleccionado ? '0 0 12px rgba(56, 189, 248, 0.25)' : 'none',
        transition: 'all 0.2s ease'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ margin: 0 }}>{alumno.nombre}</h3>
        <span className={`badge ${aprobado ? 'badge-ok' : 'badge-fail'}`}>
          {aprobado ? `Aprobado (${Number(alumno.nota).toFixed(1)})` : `Pendiente (${Number(alumno.nota).toFixed(1)})`}
        </span>
      </div>

      {alumno.modulos && alumno.modulos.length > 0 && (
        <div className="btn-row" style={{ marginTop: '0.6rem' }}>
          {alumno.modulos.map((mod) => (
            <span key={`${alumno.id}-${mod}`} className="code-inline">
              {mod}
            </span>
          ))}
        </div>
      )}

      <div className="btn-row" style={{ justifyContent: 'space-between', alignItems: 'center', marginTop: '0.9rem' }}>
        <button
          type="button"
          className="btn"
          style={{ fontSize: '0.82rem', padding: '0.4rem 0.8rem' }}
          onClick={() => onSeleccionar(alumno)}
        >
          {seleccionado ? '✓ Seleccionado' : 'Seleccionar'}
        </button>

        <button
          type="button"
          className="btn btn-danger"
          style={{ fontSize: '0.8rem', padding: '0.35rem 0.65rem' }}
          onClick={() => onEliminar(alumno.id)}
          title="Eliminar expediente"
        >
          Eliminar
        </button>
      </div>
    </article>
  );
}

export default function DemoIntegradora() {
  // Ticket 10: Carga inicial desde localStorage con fallback a iniciales
  const [alumnos, setAlumnos] = useState(() => {
    try {
      const guardado = localStorage.getItem(STORAGE_KEY);
      if (guardado) {
        const parsed = JSON.parse(guardado);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.warn('Error leyendo de localStorage:', e);
    }
    return EXPEDIENTES_INICIALES;
  });

  // Ticket 10: Sincronización automática con localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(alumnos));
    } catch (e) {
      console.warn('Error guardando en localStorage:', e);
    }
  }, [alumnos]);

  // Estados de filtrado y selección
  const [soloAprobados, setSoloAprobados] = useState(false);
  const [seleccionado, setSeleccionado] = useState(null);

  // Ticket 07: Buscador de texto por nombre y selector de ordenación
  const [busquedaNombre, setBusquedaNombre] = useState('');
  const [ordenacion, setOrdenacion] = useState('nota-desc');

  // Ticket 08: Estados del formulario de alta controlada
  const [nuevoNombre, setNuevoNombre] = useState('');
  const [nuevaNota, setNuevaNota] = useState('');
  const [nuevosModulos, setNuevosModulos] = useState('');
  const [errorFormulario, setErrorFormulario] = useState('');
  const [mensajeExito, setMensajeExito] = useState('');

  // Ticket 07: Filtrado y ordenación combinados
  const listaProcesada = useMemo(() => {
    let resultado = [...alumnos];

    // Filtro 1: Solo aprobados
    if (soloAprobados) {
      resultado = resultado.filter((a) => Number(a.nota) >= 5);
    }

    // Filtro 2: Búsqueda por nombre
    const query = busquedaNombre.trim().toLowerCase();
    if (query) {
      resultado = resultado.filter((a) => a.nombre.toLowerCase().includes(query));
    }

    // Ordenación
    resultado.sort((a, b) => {
      if (ordenacion === 'nota-desc') return Number(b.nota) - Number(a.nota);
      if (ordenacion === 'nota-asc') return Number(a.nota) - Number(b.nota);
      if (ordenacion === 'nombre-asc') return a.nombre.localeCompare(b.nombre);
      return 0;
    });

    return resultado;
  }, [alumnos, soloAprobados, busquedaNombre, ordenacion]);

  // Ticket 08: Manejador de alta de nuevos expedientes
  const handleCrearExpediente = (e) => {
    e.preventDefault();
    const nombre = nuevoNombre.trim();
    const notaNum = Number(nuevaNota);

    if (!nombre) {
      setErrorFormulario('El nombre completo es un campo obligatorio.');
      return;
    }

    if (isNaN(notaNum) || notaNum < 0 || notaNum > 10) {
      setErrorFormulario('La nota debe ser un número válido comprendido entre 0 y 10.');
      return;
    }

    // Parsear módulos separados por comas
    const modulosArray = nuevosModulos
      .split(',')
      .map((m) => m.trim().toUpperCase())
      .filter((m) => m.length > 0);

    const nuevoExpediente = {
      id: Date.now(),
      nombre,
      nota: parseFloat(notaNum.toFixed(1)),
      modulos: modulosArray.length > 0 ? modulosArray : ['DI']
    };

    setAlumnos((prev) => [nuevoExpediente, ...prev]);
    setNuevoNombre('');
    setNuevaNota('');
    setNuevosModulos('');
    setErrorFormulario('');
    setMensajeExito(`Expediente de "${nombre}" registrado con éxito.`);
    setTimeout(() => setMensajeExito(''), 3000);
  };

  // Eliminar expediente
  const handleEliminarExpediente = (id) => {
    setAlumnos((prev) => prev.filter((a) => a.id !== id));
    if (seleccionado?.id === id) setSeleccionado(null);
  };

  // Ticket 10: Botón "Restablecer datos iniciales"
  const handleRestablecerIniciales = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      console.warn(e);
    }
    setAlumnos(EXPEDIENTES_INICIALES);
    setSeleccionado(null);
    setBusquedaNombre('');
    setSoloAprobados(false);
    setMensajeExito('Datos restablecidos a la colección inicial.');
    setTimeout(() => setMensajeExito(''), 3000);
  };

  return (
    <>
      <section className="card">
        <h2>6. Ejemplo Integrador: Panel de Expedientes DAM2</h2>
        <p className="subtitle">
          Composición modular de componentes, control de estado reactivo y persistencia local.
        </p>

        {/* Ticket 09: Componente Reutilizable de Cuadro de Mando (KPIs) */}
        <ResumenKPIs alumnos={listaProcesada} />

        {/* Ticket 08: Formulario de Alta Dinámica de Nuevos Expedientes */}
        <div className="box box-success" style={{ marginBottom: '1.25rem' }}>
          <h3 style={{ marginTop: 0 }}>➕ Alta de Nuevo Expediente (Ticket 08)</h3>
          <form onSubmit={handleCrearExpediente} style={{ marginTop: '0.6rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.6rem' }}>
              <div>
                <label htmlFor="nuevo-nombre" style={{ fontSize: '0.85rem', fontWeight: 600 }}>
                  Nombre completo *:
                </label>
                <input
                  id="nuevo-nombre"
                  type="text"
                  className="input"
                  placeholder="Ej.: Carlos Belmonte"
                  value={nuevoNombre}
                  onChange={(e) => setNuevoNombre(e.target.value)}
                />
              </div>

              <div>
                <label htmlFor="nueva-nota" style={{ fontSize: '0.85rem', fontWeight: 600 }}>
                  Nota (0 - 10) *:
                </label>
                <input
                  id="nueva-nota"
                  type="number"
                  min="0"
                  max="10"
                  step="0.1"
                  className="input"
                  placeholder="Ej.: 7.5"
                  value={nuevaNota}
                  onChange={(e) => setNuevaNota(e.target.value)}
                />
              </div>

              <div>
                <label htmlFor="nuevos-modulos" style={{ fontSize: '0.85rem', fontWeight: 600 }}>
                  Módulos (separados por comas):
                </label>
                <input
                  id="nuevos-modulos"
                  type="text"
                  className="input"
                  placeholder="Ej.: DI, PSP, AD"
                  value={nuevosModulos}
                  onChange={(e) => setNuevosModulos(e.target.value)}
                />
              </div>
            </div>

            {errorFormulario && (
              <p
                role="alert"
                style={{
                  color: '#ef4444',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  marginTop: '0.5rem'
                }}
              >
                ⚠️ {errorFormulario}
              </p>
            )}

            {mensajeExito && (
              <p
                style={{
                  color: '#10b981',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  marginTop: '0.5rem'
                }}
              >
                ✓ {mensajeExito}
              </p>
            )}

            <div style={{ marginTop: '0.75rem', display: 'flex', gap: '0.5rem' }}>
              <button type="submit" className="btn btn-success">
                Guardar Expediente
              </button>
            </div>
          </form>
        </div>

        {/* Ticket 07 & Ticket 10: Controles de búsqueda, filtros y ordenación */}
        <div
          className="box"
          style={{
            marginBottom: '1.25rem',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.8rem',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          {/* Ticket 07: Buscador por texto */}
          <div style={{ flex: '1 1 240px' }}>
            <label htmlFor="buscador-alumnos" style={{ fontSize: '0.82rem', fontWeight: 600 }}>
              🔍 Buscar alumno por nombre:
            </label>
            <input
              id="buscador-alumnos"
              type="search"
              className="input"
              placeholder="Escribe para filtrar en vivo..."
              value={busquedaNombre}
              onChange={(e) => setBusquedaNombre(e.target.value)}
            />
          </div>

          {/* Ticket 07: Selector de ordenación */}
          <div style={{ flex: '1 1 200px' }}>
            <label htmlFor="ordenacion-select" style={{ fontSize: '0.82rem', fontWeight: 600 }}>
              ↕️ Ordenar expedientes por:
            </label>
            <select
              id="ordenacion-select"
              className="input"
              value={ordenacion}
              onChange={(e) => setOrdenacion(e.target.value)}
            >
              <option value="nota-desc">Nota (mayor a menor)</option>
              <option value="nota-asc">Nota (menor a mayor)</option>
              <option value="nombre-asc">Nombre (A–Z)</option>
            </select>
          </div>

          {/* Botones de acción complementarios */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'flex-end', marginTop: '1.1rem' }}>
            <button
              type="button"
              className={`btn ${soloAprobados ? 'btn' : 'btn-secondary'}`}
              onClick={() => setSoloAprobados((prev) => !prev)}
            >
              {soloAprobados ? '✓ Solo aprobados (>= 5)' : 'Filtrar solo aprobados'}
            </button>

            {/* Ticket 10: Botón Restablecer datos iniciales */}
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleRestablecerIniciales}
              title="Borra localStorage y recarga los 3 expedientes originales"
            >
              🔄 Restablecer datos iniciales
            </button>
          </div>
        </div>

        {/* Indicador de expediente seleccionado */}
        {seleccionado && (
          <div
            style={{
              padding: '0.6rem 0.9rem',
              backgroundColor: 'rgba(56, 189, 248, 0.12)',
              border: '1px solid rgba(56, 189, 248, 0.35)',
              borderRadius: '8px',
              marginBottom: '1rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}
          >
            <span style={{ fontSize: '0.88rem', color: '#38bdf8' }}>
              📌 Expediente seleccionado: <strong>{seleccionado.nombre}</strong> (Nota: {seleccionado.nota})
            </span>
            <button
              type="button"
              className="btn btn-secondary"
              style={{ padding: '0.2rem 0.5rem', fontSize: '0.75rem' }}
              onClick={() => setSeleccionado(null)}
            >
              Deseleccionar
            </button>
          </div>
        )}

        {/* Grid de expedientes o estado vacío (Ticket 07) */}
        {listaProcesada.length === 0 ? (
          <div
            className="box box-warn"
            style={{
              textAlign: 'center',
              padding: '2rem 1rem',
              color: '#f59e0b',
              fontWeight: 600
            }}
          >
            <p style={{ fontSize: '1.1rem' }}>⚠️ No se encontraron expedientes con esos criterios.</p>
            <p style={{ fontSize: '0.85rem', color: '#94a3b8', marginTop: '0.4rem' }}>
              Prueba a cambiar el texto de búsqueda o desactivar el filtro de solo aprobados.
            </p>
          </div>
        ) : (
          <div className="grid-2">
            {listaProcesada.map((alumno) => (
              <TarjetaExpediente
                key={alumno.id}
                alumno={alumno}
                seleccionado={seleccionado?.id === alumno.id}
                onSeleccionar={setSeleccionado}
                onEliminar={handleEliminarExpediente}
              />
            ))}
          </div>
        )}

        <p className="file-hint">
          Archivo para mostrar en VS Code: <code className="code-inline">src/components/06_DemoIntegradora.jsx</code> &{' '}
          <code className="code-inline">src/components/ResumenKPIs.jsx</code>
        </p>
      </section>
    </>
  );
}
