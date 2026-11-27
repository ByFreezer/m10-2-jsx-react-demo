// ============================================================================
// [TICKET 09] COMPONENTE REUTILIZABLE DE CUADRO DE MANDO (KPIS)
// ----------------------------------------------------------------------------
// Demuestra descomposición modular en React y paso de datos vía props.
// Calcula métricas analíticas en tiempo real sobre la colección de alumnos.
// ============================================================================

export default function ResumenKPIs({ alumnos = [] }) {
  const total = alumnos.length;

  // Cálculo de la nota media (2 decimales)
  const sumaNotas = alumnos.reduce((acumulado, actual) => acumulado + Number(actual.nota || 0), 0);
  const notaMedia = total > 0 ? (sumaNotas / total).toFixed(2) : '0.00';

  // Porcentaje de alumnos aprobados (nota >= 5)
  const aprobados = alumnos.filter((a) => Number(a.nota) >= 5).length;
  const porcentajeAprobados = total > 0 ? ((aprobados / total) * 100).toFixed(1) : '0.0';

  return (
    <div className="grid-3" style={{ marginBottom: '1.25rem' }}>
      <div className="box box-success" style={{ textAlign: 'center', padding: '1rem' }}>
        <span style={{ fontSize: '0.8rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 700 }}>
          Total Alumnos
        </span>
        <p style={{ fontSize: '1.8rem', fontWeight: 800, color: '#38bdf8', marginTop: '0.2rem' }}>
          {total}
        </p>
        <span style={{ fontSize: '0.78rem', color: '#64748b' }}>Expedientes activos</span>
      </div>

      <div className="box box-warn" style={{ textAlign: 'center', padding: '1rem' }}>
        <span style={{ fontSize: '0.8rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 700 }}>
          Nota Media Grupo
        </span>
        <p
          style={{
            fontSize: '1.8rem',
            fontWeight: 800,
            color: Number(notaMedia) >= 5 ? '#10b981' : '#f59e0b',
            marginTop: '0.2rem'
          }}
        >
          {notaMedia}
        </p>
        <span style={{ fontSize: '0.78rem', color: '#64748b' }}>Escala de 0 a 10</span>
      </div>

      <div className="box box-success" style={{ textAlign: 'center', padding: '1rem' }}>
        <span style={{ fontSize: '0.8rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 700 }}>
          % Aprobados
        </span>
        <p style={{ fontSize: '1.8rem', fontWeight: 800, color: '#10b981', marginTop: '0.2rem' }}>
          {porcentajeAprobados}%
        </p>
        <span style={{ fontSize: '0.78rem', color: '#64748b' }}>
          {aprobados} de {total} alumnos
        </span>
      </div>
    </div>
  );
}
