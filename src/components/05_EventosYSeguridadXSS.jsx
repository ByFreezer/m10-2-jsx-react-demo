import { useState } from 'react';

// ============================================================================
// [CLAVE EXPOSICIÓN 5] EVENTOS EN JSX Y SEGURIDAD AUTOMÁTICA CONTRA XSS
// ----------------------------------------------------------------------------
// 1. EVENTOS:
//    - En HTML: onclick="saludar()" (cadena de texto).
//    - En JSX:  onClick={saludar}   (referencia a función en camelCase).
//    - Si necesita argumentos: onClick={() => saludar('DAM2')}.
//      ¡ERROR TÍPICO!: escribir onClick={saludar('DAM2')} ejecuta la función
//      inmediatamente al renderizar, no al hacer clic.
// 2. PREVENCIÓN DE XSS (Cross-Site Scripting):
//    - JSX escapa automáticamente cualquier cadena insertada dentro de { }.
//    - Si un atacante introduce `<script>` o `<img onerror=...>`, React lo
//      pinta como texto plano seguro sin ejecutar código JavaScript.
// ============================================================================

const PAYLOADS_XSS = [
  {
    titulo: 'Payload 1: <script>',
    codigo: "<script>alert('Ataque XSS ejecutado via script')</script>"
  },
  {
    titulo: 'Payload 2: <img onerror>',
    codigo: "<img src=\"imagen_inexistente.jpg\" onerror=\"alert('XSS mediante imagen rota')\" />"
  },
  {
    titulo: 'Payload 3: <a href="javascript:">',
    codigo: "<a href=\"javascript:alert('XSS por pseudoprotocolo')\">¡Haz clic aquí para reclamar premio!</a>"
  }
];

export default function EventosYSeguridadXSS() {
  // Ticket 06: Historial de los últimos 5 eventos
  const [historialEventos, setHistorialEventos] = useState([]);
  const [entradaUsuario, setEntradaUsuario] = useState(
    "<img src=\"x\" onerror=\"alert('Ataque XSS')\" /> <script>alert('Hack')</script>"
  );

  // Helper para agregar eventos al historial manteniendo máximo 5
  const registrarEvento = (descripcion) => {
    const nuevoEvento = {
      id: `evt-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      descripcion,
      hora: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
    };
    setHistorialEventos((prev) => [nuevoEvento, ...prev].slice(0, 5));
  };

  // Manejador sin parámetros
  const manejarClickSimple = () => {
    registrarEvento('Clic simple registrado en botón');
  };

  // Manejador con parámetros
  const manejarConParametro = (accion) => {
    registrarEvento(`Acción disparada con argumento: "${accion}"`);
  };

  return (
    <section className="card">
      <h2>5. Manejo de Eventos y Protección Nativa contra XSS</h2>
      <p className="subtitle">
        Prueba los botones de eventos y comprueba cómo JSX neutraliza automáticamente código HTML/JS malicioso.
      </p>

      <div className="grid-2">
        <div className="box box-success">
          <h3>Auditoría de Eventos (Synthetic Events)</h3>
          
          <div className="btn-row" style={{ marginTop: '0.5rem' }}>
            {/* Referencia directa a la función */}
            <button type="button" className="btn" onClick={manejarClickSimple}>
              onClick=&#123;fn&#125;
            </button>
            {/* Función flecha para pasar argumentos sin ejecutar en el render */}
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => manejarConParametro('Exportar Informe PDF')}
            >
              onClick=&#123;() =&gt; fn('Exportar')&#125;
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => manejarConParametro('Sincronizar Datos')}
            >
              onClick=&#123;() =&gt; fn('Sincronizar')&#125;
            </button>
          </div>

          {/* Ticket 06: Historial de los últimos 5 eventos renderizado con .map() */}
          <div style={{ marginTop: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#38bdf8' }}>
                Historial de auditoría ({historialEventos.length}/5):
              </span>
              {/* Ticket 06: Botón limpiar historial */}
              <button
                type="button"
                className="btn btn-danger"
                style={{ padding: '0.25rem 0.6rem', fontSize: '0.78rem' }}
                onClick={() => setHistorialEventos([])}
                disabled={historialEventos.length === 0}
              >
                Limpiar historial
              </button>
            </div>

            {historialEventos.length === 0 ? (
              <p style={{ fontSize: '0.82rem', color: '#94a3b8', fontStyle: 'italic' }}>
                No se ha registrado ningún evento todavía. Pulsa cualquiera de los botones superiores.
              </p>
            ) : (
              <ul className="list">
                {historialEventos.map((evt) => (
                  <li key={evt.id} className="list-item" style={{ padding: '0.45rem 0.7rem' }}>
                    <span style={{ fontSize: '0.84rem' }}>{evt.descripcion}</span>
                    <span className="code-inline" style={{ fontSize: '0.78rem' }}>{evt.hora}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="box box-warn">
          <h3>Banco de Pruebas XSS (Ticket 06)</h3>
          <p style={{ fontSize: '0.85rem', color: '#cbd5e1', marginBottom: '0.5rem' }}>
            Carga vectores maliciosos automáticos para validar que React escapa caracteres HTML:
          </p>

          {/* Ticket 06: 3 botones de carga de payloads XSS de prueba */}
          <div className="btn-row" style={{ marginTop: 0, marginBottom: '0.75rem' }}>
            {PAYLOADS_XSS.map((p, idx) => (
              <button
                key={idx}
                type="button"
                className="btn btn-secondary"
                style={{ fontSize: '0.78rem', padding: '0.35rem 0.65rem' }}
                onClick={() => {
                  setEntradaUsuario(p.codigo);
                  registrarEvento(`Cargado vector de prueba: ${p.titulo}`);
                }}
              >
                {p.titulo}
              </button>
            ))}
          </div>

          <label htmlFor="xss-input">Introduce o edita código HTML/JS a evaluar:</label>
          <input
            id="xss-input"
            type="text"
            className="input"
            value={entradaUsuario}
            onChange={(e) => setEntradaUsuario(e.target.value)}
          />

          <div
            style={{
              marginTop: '0.75rem',
              padding: '0.65rem',
              backgroundColor: '#1e293b',
              borderRadius: '8px',
              fontFamily: 'Consolas, monospace',
              fontSize: '0.82rem',
              wordBreak: 'break-all',
              border: '1px solid var(--border)'
            }}
          >
            <div style={{ color: '#10b981', fontWeight: 'bold', marginBottom: '0.2rem' }}>
              ✓ Salida renderizada segura (texto plano neutralizado):
            </div>
            {/* JSX escapa automáticamente esta cadena: NO se ejecuta el script */}
            {entradaUsuario}
          </div>
        </div>
      </div>

      <p className="file-hint">
        Archivo para mostrar en VS Code: <code className="code-inline">src/components/05_EventosYSeguridadXSS.jsx</code>
      </p>
    </section>
  );
}
