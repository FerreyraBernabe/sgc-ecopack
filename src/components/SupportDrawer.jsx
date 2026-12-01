import { useState } from 'react';
import { X } from 'lucide-react';
import { FormattedText } from './InlineBadges.jsx';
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
  { id: 'identidad', label: 'Misión, Visión y Valores' },
  { id: 'legal', label: 'Marco Legal' },
  { id: 'mapa', label: 'Mapa de Procesos' },
  { id: 'partes', label: 'Partes Interesadas' },
  { id: 'foda', label: 'FODA' },
  { id: 'riesgos', label: 'Riesgos y Oportunidades' },
  { id: 'politica', label: 'Política de Calidad' },
  { id: 'objetivos', label: 'Objetivos' },
  { id: 'rrhh', label: 'RRHH y Puestos' },
  { id: 'capacitacion', label: 'Capacitación y Clientes' },
  { id: 'proveedores', label: 'Proveedores' },
  { id: 'anexos', label: 'Anexos' },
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
          style={{ backgroundColor: 'var(--green-brand)', borderColor: 'var(--brand-border)' }}
        >
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest">Respaldos TFI</p>
            <h3 className="text-lg font-bold leading-tight">Apartados complementarios</h3>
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
          {/* Misión, Visión y Valores */}
          {openTab === 'identidad' && (
            <div className="space-y-5">
              <p className="text-xs" style={{ color: 'var(--ink-muted)' }}><FormattedText text={IDENTITY_DATA.isoRef} /></p>
              <div className="space-y-2 pb-4 hairline-b">
                <h4 className="text-lg font-bold">Misión</h4>
                <p>{IDENTITY_DATA.mission}</p>
              </div>
              <div className="space-y-2 pb-4 hairline-b">
                <h4 className="text-lg font-bold">Visión</h4>
                <p>{IDENTITY_DATA.vision}</p>
              </div>
              <div className="space-y-2">
                <h4 className="text-lg font-bold">Valores</h4>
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

          {/* Leyes, Normas y Regulaciones */}
          {openTab === 'legal' && (
            <div className="space-y-4">
              <div>
                <h4 className="text-lg font-bold">Leyes, Normas y Regulaciones Pertinentes</h4>
                <p className="text-xs mt-1" style={{ color: 'var(--ink-muted)' }}>
                  <FormattedText text="ISO 9001:2015 (Cap. 4: 4.2 y Cap. 8: 8.2.2)" />
                </p>
              </div>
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

          {/* Mapa de Procesos */}
          {openTab === 'mapa' && (
            <div className="space-y-5">
              <div>
                <h4 className="text-lg font-bold">Mapa de Procesos</h4>
                <p className="text-xs mt-1" style={{ color: 'var(--ink-muted)' }}>
                  <FormattedText text="Primer nivel (ISO 9001:2015, Cap. 4: 4.4)" />
                </p>
              </div>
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
                <p><strong>Personal propio:</strong> {PROCESS_MAP_DATA.supportInternal.join(', ')}</p>
                <p><strong>Personal externo:</strong> {PROCESS_MAP_DATA.supportExternal.join(', ')}</p>
              </div>
            </div>
          )}

          {/* Partes Interesadas */}
          {openTab === 'partes' && (
            <div className="space-y-4">
              <div>
                <h4 className="text-lg font-bold">Partes Interesadas</h4>
                <p className="text-xs mt-1" style={{ color: 'var(--ink-muted)' }}>
                  <FormattedText text="ISO 9001:2015 (Cap. 4: 4.2)" />
                </p>
              </div>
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

          {/* Análisis FODA */}
          {openTab === 'foda' && (
            <div className="space-y-4">
              <div>
                <h4 className="text-lg font-bold">Análisis FODA</h4>
                <p className="text-xs mt-1" style={{ color: 'var(--ink-muted)' }}>
                  <FormattedText text="ISO 9001:2015 (Cap. 4: 4.1)" />
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {[
                  ['Fortalezas (Interno +)', SWOT_DATA.F, 'var(--foda-f-bg)', 'var(--foda-f-hover)', 'var(--foda-f-border)'],
                  ['Oportunidades (Externo +)', SWOT_DATA.O, 'var(--foda-o-bg)', 'var(--foda-o-hover)', 'var(--foda-o-border)'],
                  ['Debilidades (Interno −)', SWOT_DATA.D, 'var(--foda-d-bg)', 'var(--foda-d-hover)', 'var(--foda-d-border)'],
                  ['Amenazas (Externo −)', SWOT_DATA.A, 'var(--foda-a-bg)', 'var(--foda-a-hover)', 'var(--foda-a-border)'],
                ].map(([title, items, bg, hoverBg, borderCol]) => (
                  <div
                    key={title}
                    className="foda-card p-4 space-y-2"
                    style={{
                      '--foda-bg': bg,
                      '--foda-hover': hoverBg,
                      '--foda-border': borderCol,
                    }}
                  >
                    <h5 className="font-bold text-sm uppercase" style={{ color: 'var(--ink-primary)' }}>{title}</h5>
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

          {/* Matriz interactiva de Riesgos y Oportunidades (GRIE-SGC-RYO-01) */}
          {openTab === 'riesgos' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="text-lg font-bold">Riesgos y Oportunidades</h4>
                  <div className="mt-1">
                    <span className="pill-code text-xs">GRIE-SGC-RYO-01</span>
                  </div>
                </div>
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
                              style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--ink-primary)', borderColor: 'var(--border-strong)' }}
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
                              style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--ink-primary)', borderColor: 'var(--border-strong)' }}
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

          {/* Política de Calidad */}
          {openTab === 'politica' && (
            <div className="space-y-4">
              <div>
                <h4 className="text-lg font-bold">Política de la Calidad y Medio Ambiente</h4>
                <p className="text-xs mt-1" style={{ color: 'var(--ink-muted)' }}>
                  <FormattedText text="ISO 9001:2015 (Cap. 5: 5.2)" />
                </p>
              </div>
              <p>{QUALITY_POLICY.intro}</p>
              <ol className="list-decimal pl-5 space-y-2 font-semibold" style={{ color: 'var(--ink-primary)' }}>
                {QUALITY_POLICY.commitments.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ol>
            </div>
          )}

          {/* Matriz de Objetivos e Indicadores */}
          {openTab === 'objetivos' && (
            <div className="space-y-4">
              <div>
                <h4 className="text-lg font-bold">Objetivos de Calidad e Indicadores</h4>
                <p className="text-xs mt-1 flex flex-wrap items-center gap-1.5" style={{ color: 'var(--ink-muted)' }}>
                  <span className="pill-code">IOBJ-SGC-OBJC-01</span>
                  <span>y 6 fichas FIIN</span>
                </p>
              </div>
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
                        <div className="text-[11px] mt-1 flex flex-wrap gap-1">
                          <FormattedText text={o.code} />
                        </div>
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

          {/* RRHH y 4 Fichas de Puesto */}
          {openTab === 'rrhh' && (
            <div className="space-y-4">
              <div>
                <h4 className="text-lg font-bold">Recursos Humanos y Descripciones de Puesto</h4>
                <p className="text-xs mt-1" style={{ color: 'var(--ink-muted)' }}>
                  <FormattedText text="ISO 9001:2015 (5.3, 7.1.2 y 7.2)" />
                </p>
              </div>
              <p className="text-xs">Dotación directa de Producción y Mantenimiento: <strong>6 personas</strong> (1 Encargado, 1 Auxiliar, 4 Operadores en 2 turnos de 8 h) + Responsable del Programa de Auditoría.</p>
              <div className="divide-y" style={{ borderColor: 'var(--border-hairline)' }}>
                {JOB_ROLES.map((job) => (
                  <div key={job.code} className="py-4 space-y-1.5 hairline-b">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h5 className="text-base font-bold">{job.title}</h5>
                      <span className="pill-code text-xs">{job.code}</span>
                    </div>
                    <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>{job.headcount} — Reporta a: {job.reportsTo}</p>
                    <ul className="space-y-1 text-xs sm:text-sm">
                      {job.functions.map((fn, i) => (
                        <li key={i}>• <FormattedText text={fn} /></li>
                      ))}
                    </ul>
                    <p className="text-xs"><strong>Requisitos:</strong> {job.requirements}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Satisfacción del Cliente y Plan de Capacitación */}
          {openTab === 'capacitacion' && (
            <div className="space-y-6">
              <div className="space-y-2 pb-4 hairline-b">
                <div>
                  <h4 className="text-lg font-bold">Satisfacción del Cliente</h4>
                  <div className="mt-1 flex flex-wrap items-center gap-1.5">
                    <span className="pill-code text-xs">{CUSTOMER_SATISFACTION.code}</span>
                    <span className="text-xs"><FormattedText text={CUSTOMER_SATISFACTION.isoRef} /></span>
                  </div>
                </div>
                <p>{CUSTOMER_SATISFACTION.summary}</p>
              </div>
              <div className="space-y-3">
                <div>
                  <h4 className="text-lg font-bold">Plan de Capacitación</h4>
                  <p className="text-xs mt-1 flex flex-wrap items-center gap-1.5" style={{ color: 'var(--ink-muted)' }}>
                    <span>Encuesta</span>
                    <span className="pill-code">{TRAINING_SURVEY.code}</span>
                  </p>
                </div>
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

          {/* Proveedores Críticos + Simulador exacto PROD-COM-SYEP-01 */}
          {openTab === 'proveedores' && (
            <div className="space-y-6">
              <div className="space-y-3">
                <div>
                  <h4 className="text-lg font-bold">Proveedores Críticos</h4>
                  <p className="text-xs mt-1" style={{ color: 'var(--ink-muted)' }}>
                    <FormattedText text="ISO 9001:2015 (Cap. 8: 8.4)" />
                  </p>
                </div>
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
                          <span className="font-semibold"><FormattedText text={s.mode} />:</span> {s.contingency}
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
                    Evaluación Anual (5 criterios, Sep–Dic)
                  </button>
                </div>

                {provTab === 'alta' ? (
                  <div className="space-y-3">
                    <p className="text-xs">
                      Regla <FormattedText text="PROD-COM-SYEP-01" /> (punto 4.1.1): obtiene el alta con 10 puntos en al menos el <strong>75%</strong> de los parámetros (3 de 4).
                    </p>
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
                            style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--ink-primary)', borderColor: 'var(--border-strong)' }}
                          >
                            <option value={10}>10 - Cumple</option>
                            <option value={1}>1 - No cumple</option>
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
                        : `NO APTO PARA ALTA (${altaMaxCount}/4 con 10 pts = ${altaPct}%, requiere ≥ 75%)`}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <p className="text-xs">Fórmula <strong>(punto 4.1.3)</strong>: (Suma / Máximo aplicable) × 100. Los N/A se excluyen del denominador.</p>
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
                            style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--ink-primary)', borderColor: 'var(--border-strong)' }}
                          >
                            <option value={10}>10 - Cumplimiento total</option>
                            <option value={5}>5 - Cumplimiento parcial</option>
                            <option value={1}>1 - Incumplimiento</option>
                            <option value={0}>N/A - No aplica</option>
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
                        ? `APROBADO (${evalSum}/${evalMax} = ${evalPct}%) - Emisión continua de OC`
                        : evalPct >= 36
                          ? `CONDICIONAL (${evalSum}/${evalMax} = ${evalPct}%) - Plan de mejora (baja tras 2 años)`
                          : `DESAPROBADO (${evalSum}/${evalMax} = ${evalPct}%) - Plazo 30 días o baja`}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Índice de anexos y enlaces placeholders */}
          {openTab === 'anexos' && (
            <div className="space-y-3">
              <h4 className="text-lg font-bold">Papeles de Trabajo</h4>
              <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                Editá los atributos <code>href</code> en <code>src/data/tfiData.js</code> para vincular tus documentos finales.
              </p>
              <table className="w-full text-xs sm:text-sm text-left border-collapse">
                <tbody>
                  {PRESENTATION_META.docLinks.map((doc) => (
                    <tr key={doc.code} className="hairline-b">
                      <td className="py-2 px-2 whitespace-nowrap"><span className="pill-code text-xs">{doc.code}</span></td>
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
