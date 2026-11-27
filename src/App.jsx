import { useState } from 'react';

// [CLAVE EXPOSICIÓN] Importación de componentes React.
// Observa que TODOS los componentes propios empiezan por MAYÚSCULA.
// Si empezaran por minúscula, JSX los interpretaría como etiquetas HTML nativas.
import SintaxisYFragmentos from './components/01_SintaxisYFragmentos.jsx';
import ExpresionesYEstilos from './components/02_ExpresionesYEstilos.jsx';
import RenderizadoCondicional from './components/03_RenderizadoCondicional.jsx';
import ListasYKeys from './components/04_ListasYKeys.jsx';
import EventosYSeguridadXSS from './components/05_EventosYSeguridadXSS.jsx';
import DemoIntegradora from './components/06_DemoIntegradora.jsx';

const SECCIONES = [
  { id: '01', titulo: '1. Sintaxis y Fragmentos', componente: SintaxisYFragmentos },
  { id: '02', titulo: '2. Expresiones y Estilos', componente: ExpresionesYEstilos },
  { id: '03', titulo: '3. Condicionales (y el 0)', componente: RenderizadoCondicional },
  { id: '04', titulo: '4. Listas y Keys', componente: ListasYKeys },
  { id: '05', titulo: '5. Eventos y XSS', componente: EventosYSeguridadXSS },
  { id: '06', titulo: '6. Demo Integradora', componente: DemoIntegradora }
];

export default function App() {
  const [activa, setActiva] = useState('01');
  // Ticket 01: Estado para alternar entre modo oscuro y claro
  const [temaOscuro, setTemaOscuro] = useState(true);

  // Localizamos dinámicamente el componente a renderizar según la pestaña activa
  const seccionActual = SECCIONES.find((sec) => sec.id === activa);
  const ComponenteActivo = seccionActual.componente;

  return (
    <div className={`layout ${temaOscuro ? 'theme-dark' : 'theme-light'}`}>
      <header className="header">
        <div>
          <h1>M10.2. JSX (JavaScript XML) con React</h1>
          <p>Demostración interactiva para exposición en clase · Abre los archivos de src/components/ en VS Code</p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          {/* Ticket 01: Botón selector de tema en header */}
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setTemaOscuro((prev) => !prev)}
            aria-label="Cambiar tema claro / oscuro"
            style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem' }}
          >
            <span>{temaOscuro ? '☀️ Modo Claro' : '🌙 Modo Oscuro'}</span>
          </button>
          <span className="pill">React 18 + Vite</span>
        </div>
      </header>

      {/* Navegación generada dinámicamente con .map() y key única */}
      <nav className="tabs" aria-label="Temas de JSX">
        {SECCIONES.map((sec) => (
          <button
            key={sec.id}
            type="button"
            className={`tab-btn ${activa === sec.id ? 'active' : ''}`}
            onClick={() => setActiva(sec.id)}
          >
            {sec.titulo}
          </button>
        ))}
      </nav>

      {/* Renderizamos el componente seleccionado */}
      <main style={{ flex: 1 }}>
        <ComponenteActivo />
      </main>

      {/* Ticket 01: Pie de página corporativo con nombre, módulo y año dinámico */}
      <footer className="footer">
        <p>
          <strong>Héctor Fernández</strong> · Desarrollo de Interfaces (2.º DAM) · {new Date().getFullYear()}
        </p>
        <p className="footer-sub">
          Proyecto Oficial M10.2: Evolución de Aplicación React (JSX) · Despliegue en Vercel & GitHub
        </p>
      </footer>
    </div>
  );
}
