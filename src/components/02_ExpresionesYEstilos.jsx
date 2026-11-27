import { useState } from 'react';

// ============================================================================
// [CLAVE EXPOSICIÓN 2] EXPRESIONES JAVASCRIPT { } Y ESTILOS EN LÍNEA
// ----------------------------------------------------------------------------
// 1. Dentro de { } solo caben EXPRESIONES (algo que produce un valor):
//    variables, cálculos, llamadas a funciones, template literals, ternarios.
// 2. NO caben SENTENCIAS (if, for, while, switch). Esas se resuelven fuera
//    del `return` o con expresiones equivalentes.
// 3. `style={{ ... }}` lleva DOBLE LLAVE:
//    - Llave exterior: abre expresión JSX.
//    - Llave interior: define un objeto literal de JavaScript.
//    - Propiedades CSS en camelCase: `backgroundColor`, `fontSize`, `borderRadius`.
// 4. React IGNORA en pantalla: true, false, null y undefined.
// ============================================================================

const formatearEuros = (cantidad) => `${cantidad.toFixed(2)} €`;

export default function ExpresionesYEstilos() {
  const [precioBase, setPrecioBase] = useState(100);
  const [colorDestacado, setColorDestacado] = useState('#38bdf8');
  // Ticket 03: Tipo de IVA seleccionable y descuento comercial
  const [tipoIva, setTipoIva] = useState(0.21); // 21% por defecto
  const [descuento, setDescuento] = useState(10); // Descuento en % (0 - 50)

  // Ticket 03: Cálculos fiscales reactivos
  const importeDescontado = (precioBase * descuento) / 100;
  const baseImponible = Math.max(0, precioBase - importeDescontado);
  const cuotaIva = baseImponible * tipoIva;
  const totalFinal = baseImponible + cuotaIva;

  // Objeto de estilos dinámico en JavaScript
  const estiloTarjetaDinamica = {
    backgroundColor: '#0f172a',
    border: `2px solid ${colorDestacado}`,
    borderRadius: '10px',
    padding: '1rem',
    transition: 'border-color 0.2s ease'
  };

  return (
    <section className="card">
      <h2>2. Expresiones JavaScript &#123; &#125; y Estilos en Línea</h2>
      <p className="subtitle">
        Las llaves son una ventana directa a JavaScript dentro del marcado JSX.
      </p>

      <div className="grid-2">
        <div className="box">
          <h3>Calculadora Fiscal Dinámica (Ticket 03)</h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '0.6rem', marginTop: '0.5rem' }}>
            <div>
              <label htmlFor="precio-input">Precio base (€):</label>
              <input
                id="precio-input"
                type="number"
                min="0"
                step="0.01"
                className="input"
                value={precioBase}
                onChange={(e) => setPrecioBase(Math.max(0, Number(e.target.value) || 0))}
              />
            </div>

            {/* Ticket 03: Select de tipo de IVA */}
            <div>
              <label htmlFor="tipo-iva-select">Tipo de IVA:</label>
              <select
                id="tipo-iva-select"
                className="input"
                value={tipoIva}
                onChange={(e) => setTipoIva(Number(e.target.value))}
              >
                <option value={0.21}>General (21%)</option>
                <option value={0.10}>Reducido (10%)</option>
                <option value={0.04}>Superreducido (4%)</option>
              </select>
            </div>

            {/* Ticket 03: Campo numérico de descuento (%) entre 0 y 50 */}
            <div>
              <label htmlFor="descuento-input">Descuento (%) [0-50]:</label>
              <input
                id="descuento-input"
                type="number"
                min="0"
                max="50"
                className="input"
                value={descuento}
                onChange={(e) => {
                  const val = Number(e.target.value) || 0;
                  setDescuento(Math.min(50, Math.max(0, val)));
                }}
              />
            </div>
          </div>

          {/* Ticket 03: Desglose completo con 2 decimales */}
          <ul className="list" style={{ marginTop: '0.9rem' }}>
            <li className="list-item">
              <span>Precio Base:</span>
              <strong>{formatearEuros(precioBase)}</strong>
            </li>
            <li className="list-item">
              <span>Importe Descontado ({descuento}%):</span>
              <span style={{ color: descuento > 0 ? '#10b981' : '#94a3b8', fontWeight: 600 }}>
                -{formatearEuros(importeDescontado)}
              </span>
            </li>
            <li className="list-item">
              <span>Base Imponible:</span>
              <strong>{formatearEuros(baseImponible)}</strong>
            </li>
            <li className="list-item">
              <span>Cuota de IVA ({(tipoIva * 100).toFixed(0)}%):</span>
              <strong>+{formatearEuros(cuotaIva)}</strong>
            </li>
            {/* Ticket 03: Si el descuento es mayor que 0, resaltar el precio final en verde mediante style={{...}} */}
            <li className="list-item" style={{ borderTop: '2px solid var(--border)', background: 'var(--surface)' }}>
              <span>Total Final:</span>
              <strong
                style={{
                  color: descuento > 0 ? '#10b981' : '#f1f5f9',
                  backgroundColor: descuento > 0 ? 'rgba(16, 185, 129, 0.15)' : 'transparent',
                  padding: '0.2rem 0.5rem',
                  borderRadius: '6px',
                  fontSize: '1.05rem',
                  transition: 'color 0.2s, background-color 0.2s'
                }}
              >
                {formatearEuros(totalFinal)}
              </strong>
            </li>
          </ul>

          <div style={{ marginTop: '0.8rem', fontSize: '0.82rem', color: '#94a3b8' }}>
            Valores ignorados por JSX (true/false/null): <strong>[{true}{false}{null}{undefined}] (vacío)</strong>
          </div>
        </div>

        <div style={estiloTarjetaDinamica}>
          <h3 style={{ color: colorDestacado, marginTop: 0 }}>
            Estilos en línea con style=&#123;&#123; camelCase &#125;&#125;
          </h3>
          <p style={{ fontSize: '0.92rem', color: '#cbd5e1' }}>
            El borde y el título de este recuadro se calculan dinámicamente desde un objeto
            JavaScript usando <code className="code-inline">border</code> y <code className="code-inline">color</code>.
          </p>

          <div className="btn-row">
            <button type="button" className="btn" onClick={() => setColorDestacado('#38bdf8')}>
              Azul Cyan
            </button>
            <button type="button" className="btn" style={{ backgroundColor: '#059669' }} onClick={() => setColorDestacado('#10b981')}>
              Verde Esmeralda
            </button>
            <button type="button" className="btn" style={{ backgroundColor: '#d97706' }} onClick={() => setColorDestacado('#f59e0b')}>
              Ámbar
            </button>
          </div>
        </div>
      </div>

      <p className="file-hint">
        Archivo para mostrar en VS Code: <code className="code-inline">src/components/02_ExpresionesYEstilos.jsx</code>
      </p>
    </section>
  );
}
