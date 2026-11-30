import { useState } from 'react';
import { X } from 'lucide-react';
import {
  CRITICAL_SUPPLIERS,
  CUSTOMER_SATISFACTION,
  IDENTITY_DATA,
  JOB_ROLES,
  LEGAL_DATA,
  OBJECTIVES_MATRIX,
  PRESENTATION_META,
  PROCESS_MAP_DATA,
  QUALITY_POLICY,
  RISKS_INITIAL,
  STAKEHOLDERS_DATA,
  SWOT_DATA,
  TRAINING_SURVEY,
} from '../data/tfiData.js';

// Pestañas de respaldo disponibles en el panel lateral
const DRAWER_TABS = [
  { id: 'identidad', label: '§2 Identidad' },
  { id: 'legal', label: '§3 Marco Legal' },
  { id: 'mapa', label: '§4 Mapa Procesos' },
  { id: 'partes', label: '§5 Partes Int.' },
  { id: 'foda', label: '§6 FODA' },
  { id: 'riesgos', label: '§7 Riesgos (GRIE)' },
  { id: 'politica', label: '§9.1 Política' },
  { id: 'objetivos', label: '§9.2 Objetivos' },
  { id: 'rrhh', label: '§11–12 RRHH/Puestos' },
  { id: 'capacitacion', label: '§10/13 Encuestas' },
  { id: 'proveedores', label: '§14 Proveedores' },
  { id: 'anexos', label: 'Enlaces / Anexos' },
];

export default function SupportDrawer({ openTab, onSelectTab, onClose }) {
  // Estado interactivo de la matriz de riesgos GRIE-SGC-RYO-01
  const [risks, setRisks] = useState(RISKS_INITIAL);

  // Estados del simulador de Proveedores (PROD-COM-SYEP-01)
  const [provTab, setProvTab] = useState('alta');
  const [altaScores, setAltaScores] = useState({ cal: 10, pre: 10, mar: 10, amb: 10 });
  const [evalScores, setEvalScores] = useState({ ent: 10, cal: 10, rec: 0, amb: 10, asi: 10 });

  if (!openTab) return null;

  // Cálculo de criticidad en Riesgos (I x P)
  const updateRiskScore = (id, field, val) => {
    setRisks((prev) => prev.map((r) => (r.id === id ? { ...r, [field]: Number(val) } : r)));
  };

  // Cálculo de Alta de Proveedor (PROD-COM-SYEP-01: 10 pts en al menos 75% de 4 parámetros = >= 3)
  const altaValues = Object.values(altaScores);
  const altaMaxCount = altaValues.filter((v) => v === 10).length;
  const altaPct = Math.round((altaMaxCount / 4) * 100);
  const altaApproved = altaMaxCount >= 3;

  // Cálculo de Evaluación Anual de Proveedor (5 criterios con N/A descontado del denominador)
  const evalArr = Object.values(evalScores);
  const evalSum = evalArr.reduce((acc, v) => acc + v, 0);
  const evalMax = evalArr.filter((v) => v > 0).length * 10;
  const evalPct = evalMax > 0 ? Math.round((evalSum / evalMax) * 1000) / 10 : 0;

  return (
    /* Contenedor fijo del panel lateral derecho de respaldos bajo demanda */
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Panel de respaldo TFI">
      {/* Fondo oscurecido para cerrar al hacer clic afuera */}
      <div className="fixed inset-0 bg-black/45" onClick={onClose} />

      {/* Cuerpo principal del panel lateral derecho */}
      <aside
        className="relative z-10 w-full max-w-3xl h-full overflow-y-auto border-l flex flex-col"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-strong)' }}
      >
        {/* Barra superior verde del panel con título y botón de cierre */}
        <div
          className="sticky top-0 z-10 px-5 py-3.5 flex items-center justify-between gap-3 border-b"
          style={{ backgroundColor: 'var(--green-brand)', borderColor: 'var(--border-strong)' }}
        >
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest">Anexos y Respaldo TFI</p>
            <h3 className="text-lg font-bold leading-tight">Material de apoyo fuera del foco central</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar panel lateral"
            className="btn-green-soft p-1.5 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Selector horizontal de apartados secundarios dentro del panel */}
        <div className="px-5 py-2.5 flex flex-wrap gap-1.5 hairline-b" style={{ backgroundColor: 'var(--bg-page)' }}>
          {DRAWER_TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => onSelectTab(t.id)}
              className={`px-2.5 py-1 text-xs cursor-pointer ${
                openTab === t.id ? 'btn-green-active' : 'btn-green-soft'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Contenido dinámico del apartado seleccionado */}
        <div className="p-5 sm:p-6 space-y-6 text-sm" style={{ color: 'var(--ink-secondary)' }}>
          {/* §2 Misión, Visión y Valores */}
          {openTab === 'identidad' && (
            <div className="space-y-5">
              <p className="font-mono text-xs" style={{ color: 'var(--ink-muted)' }}>{IDENTITY_DATA.isoRef}</p>
              <div className="space-y-2 pb-4 hairline-b">
                <h4 className="text-lg font-bold">Misión</h4>
                <p>{IDENTITY_DATA.mission}</p>
              </div>
              <div className="space-y-2 pb-4 hairline-b">
                <h4 className="text-lg font-bold">Visión</h4>
                <p>{IDENTITY_DATA.vision}</p>
              </div>
              <div className="space-y-2">
                <h4 className="text-lg font-bold">Valores organizacionales (7 pilares)</h4>
                <ul className="space-y-2">
                  {IDENTITY_DATA.values.map((v) => (
                    <li key={v.name}>
                      <strong>{v.name}:</strong> {v.desc}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* §3 Leyes, Normas y Regulaciones */}
          {openTab === 'legal' && (
            <div className="space-y-4">
              <h4 className="text-lg font-bold">Leyes, Normas y Regulaciones Pertinentes (ISO §4.2 / §8.2.2)</h4>
              <table className="w-full text-xs sm:text-sm text-left border-collapse">
                <thead>
                  <tr className="hairline-b" style={{ backgroundColor: 'var(--bg-surface-alt)' }}>
                    <th className="py-2 px-3 font-bold">Norma</th>
                    <th className="py-2 px-3 font-bold">Ámbito</th>
                    <th className="py-2 px-3 font-bold">Impacto operativo</th>
                  </tr>
                </thead>
                <tbody>
                  {LEGAL_DATA.map((row) => (
                    <tr key={row.norm} className="hairline-b">
                      <td className="py-2 px-3 font-bold align-top">{row.norm}</td>
                      <td className="py-2 px-3 align-top">{row.scope}</td>
                      <td className="py-2 px-3 align-top">{row.application}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* §4 Mapa de Procesos */}
          {openTab === 'mapa' && (
            <div className="space-y-5">
              <h4 className="text-lg font-bold">Mapa de Procesos · Primer Nivel (ISO §4.4)</h4>
              <div className="space-y-2 pb-4 hairline-b">
                <p className="text-xs font-bold uppercase" style={{ color: 'var(--ink-muted)' }}>4.1 Procesos Estratégicos</p>
                {PROCESS_MAP_DATA.strategic.map((p) => (
                  <p key={p.name}><strong>{p.name}:</strong> {p.desc}</p>
                ))}
              </div>
              <div className="space-y-2 pb-4 hairline-b">
                <p className="text-xs font-bold uppercase" style={{ color: 'var(--ink-muted)' }}>4.2 Procesos Claves (hasta Almacenamiento)</p>
                {PROCESS_MAP_DATA.key.map((p) => (
                  <p key={p.name}><strong>{p.name}:</strong> {p.desc}</p>
                ))}
              </div>
              <div className="space-y-1.5">
                <p className="text-xs font-bold uppercase" style={{ color: 'var(--ink-muted)' }}>4.3 Procesos de Apoyo</p>
                <p><strong>Personal propio:</strong> {PROCESS_MAP_DATA.supportInternal.join(' · ')}</p>
                <p><strong>Personal externo:</strong> {PROCESS_MAP_DATA.supportExternal.join(' · ')}</p>
              </div>
            </div>
          )}

          {/* §5 Partes Interesadas */}
          {openTab === 'partes' && (
            <div className="space-y-4">
              <h4 className="text-lg font-bold">Partes Interesadas (ISO §4.2)</h4>
              <div className="divide-y" style={{ borderColor: 'var(--border-hairline)' }}>
                {STAKEHOLDERS_DATA.map((st) => (
                  <div key={st.actor} className="py-3 space-y-1 hairline-b">
                    <div className="font-bold text-base" style={{ color: 'var(--ink-primary)' }}>{st.actor}</div>
                    <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>{st.desc}</p>
                    <p><strong>Expectativas (E):</strong> {st.e}</p>
                    <p><strong>Necesidades (N):</strong> {st.n}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* §6 Análisis FODA */}
          {openTab === 'foda' && (
            <div className="space-y-4">
              <h4 className="text-lg font-bold">Análisis FODA (ISO §4.1)</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {[
                  ['Fortalezas (Interno +)', SWOT_DATA.F, 'var(--ok-bg)'],
                  ['Oportunidades (Externo +)', SWOT_DATA.O, 'var(--green-soft)'],
                  ['Debilidades (Interno −)', SWOT_DATA.D, 'var(--warn-bg)'],
                  ['Amenazas (Externo −)', SWOT_DATA.A, 'var(--err-bg)'],
                ].map(([title, items, bg]) => (
                  <div key={title} className="p-4 hairline-all space-y-2" style={{ backgroundColor: bg }}>
                    <h5 className="font-bold text-sm uppercase">{title}</h5>
                    <ul className="space-y-1 text-xs sm:text-sm">
                      {items.map((it, idx) => (
                        <li key={idx}>• {it}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* §7 Matriz interactiva de Riesgos y Oportunidades (GRIE-SGC-RYO-01) */}
          {openTab === 'riesgos' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-lg font-bold">Matriz de Riesgos y Oportunidades (GRIE-SGC-RYO-01)</h4>
                <button
                  type="button"
                  onClick={() => setRisks(RISKS_INITIAL)}
                  className="btn-green-soft px-2.5 py-1 text-xs cursor-pointer"
                >
                  Restaurar GRIE
                </button>
              </div>

              {/* Mapa de calor 3x3 Impacto vs Probabilidad */}
              <div className="grid grid-cols-4 gap-1.5 text-xs text-center max-w-md">
                <div />
                <div className="font-bold py-1">Prob. 1</div>
                <div className="font-bold py-1">Prob. 2</div>
                <div className="font-bold py-1">Prob. 3</div>
                {[3, 2, 1].map((imp) => (
                  <div key={imp} className="contents">
                    <div className="font-bold flex items-center justify-center">Imp. {imp}</div>
                    {[1, 2, 3].map((prob) => {
                      const val = imp * prob;
                      const bg = val <= 2 ? 'var(--ok-bg)' : val <= 4 ? 'var(--warn-bg)' : 'var(--err-bg)';
                      const cellIds = risks.filter((r) => r.i === imp && r.p === prob).map((r) => r.id);
                      return (
                        <div key={prob} className="p-2 min-h-[42px] hairline-all flex flex-wrap gap-1 items-center justify-center font-mono font-bold" style={{ backgroundColor: bg }}>
                          {cellIds.length ? cellIds.join(', ') : '—'}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>

              {/* Tabla editable de los 12 riesgos y 5 oportunidades */}
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border-collapse">
                  <thead>
                    <tr className="hairline-b" style={{ backgroundColor: 'var(--bg-surface-alt)' }}>
                      <th className="py-2 px-2">ID</th>
                      <th className="py-2 px-2">Riesgo / Oportunidad</th>
                      <th className="py-2 px-2">I</th>
                      <th className="py-2 px-2">P</th>
                      <th className="py-2 px-2">I×P</th>
                    </tr>
                  </thead>
                  <tbody>
                    {risks.map((r) => {
                      const score = r.i * r.p;
                      const style =
                        score <= 2
                          ? { backgroundColor: 'var(--ok-bg)', color: 'var(--ok-ink)' }
                          : score <= 4
                            ? { backgroundColor: 'var(--warn-bg)', color: 'var(--warn-ink)' }
                            : { backgroundColor: 'var(--err-bg)', color: 'var(--err-ink)' };
                      return (
                        <tr key={r.id} className="hairline-b">
                          <td className="py-2 px-2 font-mono font-bold align-top">{r.id}</td>
                          <td className="py-2 px-2 align-top">
                            <strong>{r.title}</strong>
                            <div className="mt-0.5" style={{ color: 'var(--ink-muted)' }}>{r.action}</div>
                          </td>
                          <td className="py-2 px-1 align-top">
                            <select
                              aria-label={`Impacto ${r.id}`}
                              value={r.i}
                              onChange={(e) => updateRiskScore(r.id, 'i', e.target.value)}
                              className="border px-1 py-0.5"
                              style={{ borderColor: 'var(--border-strong)' }}
                            >
                              <option value={1}>1</option>
                              <option value={2}>2</option>
                              <option value={3}>3</option>
                            </select>
                          </td>
                          <td className="py-2 px-1 align-top">
                            <select
                              aria-label={`Probabilidad ${r.id}`}
                              value={r.p}
                              onChange={(e) => updateRiskScore(r.id, 'p', e.target.value)}
                              className="border px-1 py-0.5"
                              style={{ borderColor: 'var(--border-strong)' }}
                            >
                              <option value={1}>1</option>
                              <option value={2}>2</option>
                              <option value={3}>3</option>
                            </select>
                          </td>
                          <td className="py-2 px-2 font-bold tabular-nums align-top">
                            <span className="px-1.5 py-0.5" style={style}>{score}</span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* §9.1 Política de Calidad */}
          {openTab === 'politica' && (
            <div className="space-y-4">
              <h4 className="text-lg font-bold">Política de Calidad y Medio Ambiente (ISO §5.2)</h4>
              <p>{QUALITY_POLICY.intro}</p>
              <ol className="list-decimal pl-5 space-y-2 font-semibold" style={{ color: 'var(--ink-primary)' }}>
                {QUALITY_POLICY.commitments.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ol>
            </div>
          )}

          {/* §9.2 Matriz de Objetivos e Indicadores */}
          {openTab === 'objetivos' && (
            <div className="space-y-4">
              <h4 className="text-lg font-bold">Objetivos de Calidad e Indicadores (IOBJ-SGC-OBJC-01 + 6 FIIN)</h4>
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="hairline-b" style={{ backgroundColor: 'var(--bg-surface-alt)' }}>
                    <th className="py-2 px-2">Compromiso / Cód.</th>
                    <th className="py-2 px-2">Objetivo y fórmula</th>
                    <th className="py-2 px-2">Meta</th>
                    <th className="py-2 px-2">Frec.</th>
                  </tr>
                </thead>
                <tbody>
                  {OBJECTIVES_MATRIX.map((o) => (
                    <tr key={o.commitment} className="hairline-b">
                      <td className="py-2 px-2 align-top">
                        <strong>{o.commitment}</strong>
                        <div className="font-mono text-[11px]" style={{ color: 'var(--ink-muted)' }}>{o.code}</div>
                      </td>
                      <td className="py-2 px-2 align-top">
                        <div>{o.objective}</div>
                        <div className="font-mono text-[11px] mt-0.5" style={{ color: 'var(--ink-muted)' }}>{o.formula}</div>
                      </td>
                      <td className="py-2 px-2 font-bold align-top">{o.target}</td>
                      <td className="py-2 px-2 align-top">{o.freq}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* §11–12 RRHH y 4 Fichas de Puesto */}
          {openTab === 'rrhh' && (
            <div className="space-y-4">
              <h4 className="text-lg font-bold">Recursos Humanos y Descripciones de Puesto (ISO §5.3 / §7.1.2 / §7.2)</h4>
              <p className="text-xs">Dotación directa de Producción y Mantenimiento: <strong>6 personas</strong> (1 Encargado, 1 Auxiliar, 4 Operadores en 2 turnos de 8 h) + Responsable del Programa de Auditoría.</p>
              <div className="divide-y" style={{ borderColor: 'var(--border-hairline)' }}>
                {JOB_ROLES.map((job) => (
                  <div key={job.code} className="py-4 space-y-1.5 hairline-b">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h5 className="text-base font-bold">{job.title}</h5>
                      <span className="font-mono text-xs px-2 py-0.5" style={{ backgroundColor: 'var(--green-soft)' }}>{job.code}</span>
                    </div>
                    <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>{job.headcount} · Reporta a: {job.reportsTo}</p>
                    <ul className="space-y-1 text-xs sm:text-sm">
                      {job.functions.map((fn, i) => (
                        <li key={i}>• {fn}</li>
                      ))}
                    </ul>
                    <p className="text-xs"><strong>Requisitos:</strong> {job.requirements}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* §10 Satisfacción del Cliente y §13 Plan de Capacitación */}
          {openTab === 'capacitacion' && (
            <div className="space-y-6">
              <div className="space-y-2 pb-4 hairline-b">
                <h4 className="text-lg font-bold">Satisfacción del Cliente · {CUSTOMER_SATISFACTION.code}</h4>
                <p>{CUSTOMER_SATISFACTION.summary}</p>
              </div>
              <div className="space-y-3">
                <h4 className="text-lg font-bold">Detección de Necesidades de Capacitación · {TRAINING_SURVEY.code}</h4>
                <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                  Estructura de encuesta diseñada para relevar brechas y alimentar el Plan Anual (estados: Planificada, Realizada, Cancelada + evaluación de eficacia).
                </p>
                <div>
                  <p className="font-bold text-xs uppercase mb-1">Preguntas cuantitativas (escala 0 a 4)</p>
                  <ul className="space-y-1 text-xs sm:text-sm">
                    {TRAINING_SURVEY.scaleQuestions.map((q, i) => <li key={i}>• {q}</li>)}
                  </ul>
                </div>
                <div>
                  <p className="font-bold text-xs uppercase mb-1">Preguntas abiertas operativas</p>
                  <ul className="space-y-1 text-xs sm:text-sm">
                    {TRAINING_SURVEY.openQuestions.map((q, i) => <li key={i}>• {q}</li>)}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* §14 Proveedores Críticos + Simulador exacto PROD-COM-SYEP-01 */}
          {openTab === 'proveedores' && (
            <div className="space-y-6">
              <div className="space-y-3">
                <h4 className="text-lg font-bold">Proveedores Críticos de Maples de Huevo (ISO §8.4)</h4>
                <table className="w-full text-xs text-left border-collapse">
                  <thead>
                    <tr className="hairline-b" style={{ backgroundColor: 'var(--bg-surface-alt)' }}>
                      <th className="py-2 px-2">Insumo / Servicio</th>
                      <th className="py-2 px-2">Proveedores</th>
                      <th className="py-2 px-2">Control / Contingencia</th>
                    </tr>
                  </thead>
                  <tbody>
                    {CRITICAL_SUPPLIERS.map((s) => (
                      <tr key={s.item} className="hairline-b">
                        <td className="py-2 px-2 font-bold align-top">{s.item}</td>
                        <td className="py-2 px-2 align-top">{s.suppliers}</td>
                        <td className="py-2 px-2 align-top">
                          <span className="font-semibold">{s.mode}:</span> {s.contingency}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Simulador interactivo fiel a PROD-COM-SYEP-01 */}
              <div className="p-4 hairline-all space-y-4" style={{ backgroundColor: 'var(--bg-page)' }}>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setProvTab('alta')}
                    className={`px-3 py-1 text-xs cursor-pointer ${provTab === 'alta' ? 'btn-green-active' : 'btn-green-soft'}`}
                  >
                    Alta Proveedor Nuevo (≥ 75% con 10 pts)
                  </button>
                  <button
                    type="button"
                    onClick={() => setProvTab('eval')}
                    className={`px-3 py-1 text-xs cursor-pointer ${provTab === 'eval' ? 'btn-green-active' : 'btn-green-soft'}`}
                  >
                    Evaluación Anual (5 criterios · Sep–Dic)
                  </button>
                </div>

                {provTab === 'alta' ? (
                  <div className="space-y-3">
                    <p className="text-xs">Regla <strong>PROD-COM-SYEP-01 §4.1.1</strong>: obtiene el alta con 10 puntos en al menos el <strong>75%</strong> de los parámetros (3 de 4).</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      {[
                        ['cal', '1. Calidad ofrecida'],
                        ['pre', '2. Precio competente'],
                        ['mar', '3. Prestigio / trayectoria'],
                        ['amb', '4. Cumplimiento ambiental / FSC'],
                      ].map(([key, label]) => (
                        <label key={key} className="space-y-1 block">
                          <span className="font-bold block">{label}</span>
                          <select
                            value={altaScores[key]}
                            onChange={(e) => setAltaScores({ ...altaScores, [key]: Number(e.target.value) })}
                            className="w-full border px-2 py-1"
                            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-strong)' }}
                          >
                            <option value={10}>10 · Cumple</option>
                            <option value={1}>1 · No cumple</option>
                          </select>
                        </label>
                      ))}
                    </div>
                    <div
                      className="p-3 border text-xs font-bold"
                      style={{
                        backgroundColor: altaApproved ? 'var(--ok-bg)' : 'var(--err-bg)',
                        color: altaApproved ? 'var(--ok-ink)' : 'var(--err-ink)',
                        borderColor: 'var(--border-strong)',
                      }}
                    >
                      {altaApproved
                        ? `APROBADO PARA ALTA (${altaMaxCount}/4 con 10 pts = ${altaPct}%)`
                        : `NO APTO PARA ALTA (${altaMaxCount}/4 con 10 pts = ${altaPct}% · requiere ≥ 75%)`}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <p className="text-xs">Fórmula <strong>§4.1.3</strong>: (Suma / Máximo aplicable) × 100. Los N/A se excluyen del denominador.</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      {[
                        ['ent', '1. Tiempo de entrega'],
                        ['cal', '2. Calidad / servicio'],
                        ['rec', '3. Respuesta a reclamos'],
                        ['amb', '4. Cumplimiento ambiental / FSC'],
                        ['asi', '5. Asistencia técnica'],
                      ].map(([key, label]) => (
                        <label key={key} className="space-y-1 block">
                          <span className="font-bold block">{label}</span>
                          <select
                            value={evalScores[key]}
                            onChange={(e) => setEvalScores({ ...evalScores, [key]: Number(e.target.value) })}
                            className="w-full border px-2 py-1"
                            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-strong)' }}
                          >
                            <option value={10}>10 · Cumplimiento total</option>
                            <option value={5}>5 · Cumplimiento parcial</option>
                            <option value={1}>1 · Incumplimiento</option>
                            <option value={0}>N/A · No aplica</option>
                          </select>
                        </label>
                      ))}
                    </div>
                    <div
                      className="p-3 border text-xs font-bold"
                      style={{
                        backgroundColor: evalPct >= 67 ? 'var(--ok-bg)' : evalPct >= 36 ? 'var(--warn-bg)' : 'var(--err-bg)',
                        color: evalPct >= 67 ? 'var(--ok-ink)' : evalPct >= 36 ? 'var(--warn-ink)' : 'var(--err-ink)',
                        borderColor: 'var(--border-strong)',
                      }}
                    >
                      {evalPct >= 67
                        ? `APROBADO (${evalSum}/${evalMax} = ${evalPct}%) · Emisión continua de OC`
                        : evalPct >= 36
                          ? `CONDICIONAL (${evalSum}/${evalMax} = ${evalPct}%) · Plan de mejora (baja tras 2 años)`
                          : `DESAPROBADO (${evalSum}/${evalMax} = ${evalPct}%) · Plazo 30 días o baja`}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Índice de anexos y enlaces placeholders */}
          {openTab === 'anexos' && (
            <div className="space-y-3">
              <h4 className="text-lg font-bold">Índice de Papeles de Trabajo (Enlaces Placeholder)</h4>
              <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                Editá los atributos <code>href</code> en <code>src/data/tfiData.js</code> para vincular tus documentos finales.
              </p>
              <table className="w-full text-xs sm:text-sm text-left border-collapse">
                <tbody>
                  {PRESENTATION_META.docLinks.map((doc) => (
                    <tr key={doc.code} className="hairline-b">
                      <td className="py-2 px-2 font-mono font-bold">{doc.code}</td>
                      <td className="py-2 px-2">{doc.label}</td>
                      <td className="py-2 px-2 text-right font-mono text-xs">{doc.href}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
