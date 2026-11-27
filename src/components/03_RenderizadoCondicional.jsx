import { useState } from 'react';

// ============================================================================
// [CLAVE EXPOSICIÓN 3] RENDERIZADO CONDICIONAL Y LA "TRAMPA DEL 0"
// ----------------------------------------------------------------------------
// 1. EARLY RETURN: Usar `if` antes del `return` principal para estados de carga.
// 2. TERNARIO (`condición ? A : B`): Cuando existen dos ramas alternativas.
// 3. OPERADOR `&&`: Para pintar un bloque solo si la condición es verdadera.
// 4. TRAMPA CLÁSICA DE EXAMEN:
//    `{notificaciones && <p>...</p>}` -> Si `notificaciones` vale 0, React
//    NO lo ignora: pinta literalmente el número "0" en pantalla.
//    SOLUCIÓN: Convertir siempre a booleano -> `{notificaciones > 0 && ...}`.
// ============================================================================

export default function RenderizadoCondicional() {
  const [cargando, setCargando] = useState(false);
  const [sesionIniciada, setSesionIniciada] = useState(true);
  const [notificaciones, setNotificaciones] = useState(0);

  // 1. PATRÓN EARLY RETURN (fuera del JSX sí podemos usar `if` estándar)
  if (cargando) {
    return (
      <section className="card">
        <h2>Cargando módulo mediante Early Return...</h2>
        <p className="subtitle">El componente retornó antes de evaluar el JSX principal.</p>
        <button type="button" className="btn" onClick={() => setCargando(false)}>
          Finalizar simulación de carga
        </button>
      </section>
    );
  }

  return (
    <section className="card">
      <h2>3. Renderizado Condicional (y la Trampa del 0)</h2>
      <p className="subtitle">
        Demostración interactiva de los tres patrones de renderizado condicional en JSX.
      </p>

      <div className="btn-row" style={{ marginBottom: '1rem' }}>
        <button type="button" className="btn btn-secondary" onClick={() => setCargando(true)}>
          Probar Early Return (Cargando)
        </button>
        <button type="button" className="btn" onClick={() => setSesionIniciada((prev) => !prev)}>
          Alternar Sesión ({sesionIniciada ? 'Activa' : 'Cerrada'})
        </button>
        <button type="button" className="btn" onClick={() => setNotificaciones((n) => n + 1)}>
          +1 Notificación ({notificaciones})
        </button>

        {/* Ticket 04: Botón "Marcar todas como leídas" con disabled={notificaciones === 0} */}
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => setNotificaciones(0)}
          disabled={notificaciones === 0}
          title={notificaciones === 0 ? 'No hay notificaciones pendientes' : 'Poner contador a cero'}
        >
          Marcar todas como leídas
        </button>
      </div>

      <div className="grid-2">
        {/* 2. OPERADOR TERNARIO */}
        <div className="box box-success">
          <h3>Operador Ternario (? :)</h3>
          <p>
            Estado actual:{' '}
            {sesionIniciada ? (
              <span className="badge badge-ok">Usuario autenticado</span>
            ) : (
              <span className="badge badge-fail">Acceso como invitado</span>
            )}
          </p>
        </div>

        {/* 3. OPERADOR && — COMPARATIVA Y CORRECCIÓN (Ticket 04) */}
        <div className="box box-warn">
          <h3>Gestión Segura de Notificaciones (Ticket 04)</h3>
          <p style={{ fontSize: '0.88rem', color: '#cbd5e1', marginBottom: '0.5rem' }}>
            Contador de avisos: <strong>{notificaciones}</strong>
          </p>

          {/* Ticket 04: Corrección de la expresión para evitar que pinte 0 suelto */}
          <div style={{ marginTop: '0.5rem' }}>
            <strong>Expresión Corregida</strong> (<code className="code-inline">notificaciones &gt; 0 &amp;&amp; ...</code>):{' '}
            {notificaciones > 0 && (
              <span className="badge badge-ok" style={{ marginLeft: '0.4rem' }}>
                🔔 Tienes {notificaciones} aviso{notificaciones > 1 ? 's' : ''} pendiente{notificaciones > 1 ? 's' : ''}
              </span>
            )}
          </div>

          {/* Ticket 04: Estado vacío cuando notificaciones === 0 */}
          {notificaciones === 0 && (
            <p
              style={{
                marginTop: '0.65rem',
                padding: '0.6rem 0.8rem',
                backgroundColor: 'rgba(56, 189, 248, 0.12)',
                border: '1px solid rgba(56, 189, 248, 0.3)',
                borderRadius: '8px',
                color: '#38bdf8',
                fontSize: '0.88rem',
                fontWeight: 600
              }}
            >
              ✅ Estás al día. No tienes notificaciones pendientes.
            </p>
          )}

          <div style={{ marginTop: '0.75rem', borderTop: '1px dashed var(--border)', paddingTop: '0.5rem', fontSize: '0.82rem', color: '#94a3b8' }}>
            <em>Explicación técnica:</em> En JavaScript, <code className="code-inline">0 &amp;&amp; expr</code> devuelve <code className="code-inline">0</code>, que JSX renderiza como texto literal. Con <code className="code-inline">notificaciones &gt; 0</code> la expresión evalúa a <code className="code-inline">false</code>, ignorado por React.
          </div>
        </div>
      </div>

      <p className="file-hint">
        Archivo para mostrar en VS Code: <code className="code-inline">src/components/03_RenderizadoCondicional.jsx</code>
      </p>
    </section>
  );
}
