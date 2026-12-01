import { useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { FormattedText } from './InlineBadges.jsx';
import ProcessMapInteractive from './ProcessMapInteractive.jsx';
import IndicatorsSimulator from './IndicatorsSimulator.jsx';
import SuppliersPanel from './SuppliersPanel.jsx';
import { DOC_CODES as C, DOC_URLS as U } from '../data/docCodes.js';
import {
  CUSTOMER_SATISFACTION,
  IDENTITY_DATA,
  JOB_ROLES,
  LEGAL_DATA,
  OBJECTIVES_MATRIX,
  PRESENTATION_META,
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
  { id: 'objetivos', label: 'Objetivos e Indicadores' },
  { id: 'rrhh', label: 'RRHH y Puestos' },
  { id: 'capacitacion', label: 'Capacitación y Clientes' },
  { id: 'proveedores', label: 'Proveedores' },
  { id: 'anexos', label: 'Anexos' },
];

export default function SupportDrawer({ openTab, onSelectTab, onClose, onNavigateSection }) {
  // Estado interactivo de la matriz de riesgos GRIE-SGC-RYO-01
  const [risks, setRisks] = useState(RISKS_INITIAL);
  // Selector compacto de Partes Interesadas ('all' o índice del actor)
  const [selectedStakeholder, setSelectedStakeholder] = useState('all');
  // Selector compacto de Puestos de Trabajo ('all' o código de ficha)
  const [selectedJobCode, setSelectedJobCode] = useState('all');
  // Sub-vista en Objetivos e Indicadores ('simulador' | 'matriz')
  const [objectivesSubTab, setObjectivesSubTab] = useState('simulador');

  if (!openTab) return null;

  // Cálculo de criticidad en Riesgos (I x P)
  const updateRiskScore = (id, field, val) => {
    setRisks((prev) => prev.map((r) => (r.id === id ? { ...r, [field]: Number(val) } : r)));
  };

  const handleGoToActions = () => {
    onClose();
    if (onNavigateSection) {
      onNavigateSection('acciones');
    } else {
      const el = document.getElementById('acciones');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const visibleStakeholders =
    selectedStakeholder === 'all'
      ? STAKEHOLDERS_DATA
      : STAKEHOLDERS_DATA.filter((st) => st.actor === selectedStakeholder);

  const visibleJobs =
    selectedJobCode === 'all'
      ? JOB_ROLES
      : JOB_ROLES.filter((job) => job.code === selectedJobCode);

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

          {/* Mapa de Procesos SVG Interactivo (incluye Entrega al cliente + alcance TFI explícito) */}
          {openTab === 'mapa' && <ProcessMapInteractive />}

          {/* Partes Interesadas con selector por actor */}
          {openTab === 'partes' && (
            <div className="space-y-4">
              <div>
                <h4 className="text-lg font-bold">Partes Interesadas</h4>
                <p className="text-xs mt-1" style={{ color: 'var(--ink-muted)' }}>
                  <FormattedText text="ISO 9001:2015 (Cap. 4: 4.2)" />
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedStakeholder('all')}
                  className={`px-2.5 py-1 text-xs cursor-pointer ${
                    selectedStakeholder === 'all' ? 'btn-green-active' : 'btn-green-soft'
                  }`}
                >
                  Todos ({STAKEHOLDERS_DATA.length})
                </button>
                {STAKEHOLDERS_DATA.map((st) => (
                  <button
                    key={st.actor}
                    type="button"
                    onClick={() => setSelectedStakeholder(st.actor)}
                    className={`px-2.5 py-1 text-xs cursor-pointer ${
                      selectedStakeholder === st.actor ? 'btn-green-active' : 'btn-green-soft'
                    }`}
                  >
                    {st.actor}
                  </button>
                ))}
              </div>
              <div className="divide-y" style={{ borderColor: 'var(--border-hairline)' }}>
                {visibleStakeholders.map((st) => (
                  <div key={st.actor} className="py-3 space-y-1 hairline-b">
                    <div className="font-bold text-base" style={{ color: 'var(--ink-primary)' }}>{st.actor}</div>
                    <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>{st.desc}</p>
                    <p><strong>Necesidades (N):</strong> {st.n}</p>
                    <p><strong>Expectativas (E):</strong> {st.e}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Análisis FODA completo (6 F, 5 O, 6 D, 9 A de pagina1.html) */}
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
                    <div className="flex items-center justify-between gap-2">
                      <h5 className="font-bold text-sm uppercase" style={{ color: 'var(--ink-primary)' }}>{title}</h5>
                      <span className="text-xs font-mono font-bold" style={{ color: 'var(--ink-muted)' }}>{items.length}</span>
                    </div>
                    <ul className="space-y-1.5 text-xs sm:text-sm">
                      {items.map((it) => (
                        <li key={it.label}>
                          <strong>{it.label}:</strong> {it.detail}
                        </li>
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
                  <div className="mt-1 flex flex-wrap items-center gap-2">
                    <span className="pill-code text-xs">{C.RISKS}</span>
                    <a
                      href={U.RISKS}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold underline"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      <span>Abrir Sheets</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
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

          {/* Objetivos e Indicadores (Simulador de 4 FIIN + Matriz IOBJ-SGC-OBJC-01) */}
          {openTab === 'objetivos' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h4 className="text-lg font-bold">Objetivos de Calidad e Indicadores</h4>
                  <p className="text-xs mt-1 flex flex-wrap items-center gap-1.5" style={{ color: 'var(--ink-muted)' }}>
                    <span className="pill-code">{C.OBJECTIVES}</span>
                    <span>y fichas FIIN vigentes</span>
                  </p>
                </div>
                <a
                  href={U.OBJECTIVES}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-green-soft inline-flex items-center gap-1.5 px-2.5 py-1 text-xs"
                >
                  <span>Abrir Matriz Sheets</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setObjectivesSubTab('simulador')}
                  className={`px-3 py-1 text-xs cursor-pointer ${
                    objectivesSubTab === 'simulador' ? 'btn-green-active' : 'btn-green-soft'
                  }`}
                >
                  Simulador Operativo (4 FIIN)
                </button>
                <button
                  type="button"
                  onClick={() => setObjectivesSubTab('matriz')}
                  className={`px-3 py-1 text-xs cursor-pointer ${
                    objectivesSubTab === 'matriz' ? 'btn-green-active' : 'btn-green-soft'
                  }`}
                >
                  Matriz de 6 Compromisos
                </button>
              </div>

              {objectivesSubTab === 'simulador' ? (
                <IndicatorsSimulator onGoToActions={handleGoToActions} />
              ) : (
                <div className="overflow-x-auto">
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
            </div>
          )}

          {/* RRHH y 4 Fichas de Puesto (con selector rápido por puesto, manteniendo FIPT-RRHH-RPAUD-04) */}
          {openTab === 'rrhh' && (
            <div className="space-y-4">
              <div>
                <h4 className="text-lg font-bold">Recursos Humanos y Descripciones de Puesto</h4>
                <p className="text-xs mt-1" style={{ color: 'var(--ink-muted)' }}>
                  <FormattedText text="ISO 9001:2015 (5.3, 7.1.2 y 7.2)" />
                </p>
              </div>
              <p className="text-xs">
                Dotación directa de Producción y Mantenimiento: <strong>6 personas</strong> (1 Encargado, 1 Auxiliar, 4 Operadores en 2 turnos de 8 h) + rol designado de <strong>Responsable del Programa de Auditoría</strong> (<span className="pill-code text-[11px]">{C.JOB_RPAUD}</span>).
              </p>

              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedJobCode('all')}
                  className={`px-2.5 py-1 text-xs cursor-pointer ${
                    selectedJobCode === 'all' ? 'btn-green-active' : 'btn-green-soft'
                  }`}
                >
                  Todos ({JOB_ROLES.length})
                </button>
                {JOB_ROLES.map((job) => (
                  <button
                    key={job.code}
                    type="button"
                    onClick={() => setSelectedJobCode(job.code)}
                    className={`px-2.5 py-1 text-xs cursor-pointer ${
                      selectedJobCode === job.code ? 'btn-green-active' : 'btn-green-soft'
                    }`}
                  >
                    {job.shortLabel}
                  </button>
                ))}
              </div>

              <div className="divide-y" style={{ borderColor: 'var(--border-hairline)' }}>
                {visibleJobs.map((job) => (
                  <div key={job.code} className="py-4 space-y-2 hairline-b">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h5 className="text-base font-bold">{job.title}</h5>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="pill-code text-xs">{job.code}</span>
                        {job.docUrl && (
                          <a
                            href={job.docUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-bold underline"
                            style={{ color: 'var(--ink-primary)' }}
                          >
                            <span>Ficha</span>
                            <ArrowUpRight className="w-3 h-3" />
                          </a>
                        )}
                      </div>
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

          {/* Satisfacción del Cliente y Plan de Capacitación (10 preguntas reales ENC-RRHH-DNCAP-01) */}
          {openTab === 'capacitacion' && (
            <div className="space-y-6">
              <div className="space-y-2 pb-4 hairline-b">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h4 className="text-lg font-bold">Satisfacción del Cliente</h4>
                    <div className="mt-1 flex flex-wrap items-center gap-1.5">
                      <span className="pill-code text-xs">{CUSTOMER_SATISFACTION.code}</span>
                      <span className="text-xs"><FormattedText text={CUSTOMER_SATISFACTION.isoRef} /></span>
                    </div>
                  </div>
                  <a
                    href={CUSTOMER_SATISFACTION.docUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-green-soft inline-flex items-center gap-1 px-2.5 py-1 text-xs"
                  >
                    <span>Abrir Forms</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
                <p>{CUSTOMER_SATISFACTION.summary}</p>
              </div>

              <div className="space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h4 className="text-lg font-bold">Plan de Capacitación</h4>
                    <p className="text-xs mt-1 flex flex-wrap items-center gap-1.5" style={{ color: 'var(--ink-muted)' }}>
                      <span>Encuesta</span>
                      <span className="pill-code">{TRAINING_SURVEY.code}</span>
                      <span>(10 preguntas + puesto de trabajo)</span>
                    </p>
                  </div>
                  <a
                    href={TRAINING_SURVEY.docUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-green-soft inline-flex items-center gap-1 px-2.5 py-1 text-xs"
                  >
                    <span>Ver encuesta</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
                <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                  Estructura diseñada para relevar brechas por puesto ({TRAINING_SURVEY.roles.join(', ')}) y alimentar el Plan Anual (estados: Planificada, Realizada, Cancelada + verificación de eficacia).
                </p>
                <div>
                  <p className="font-bold text-xs uppercase mb-1">
                    1 a 4. Grado de conformidad ({TRAINING_SURVEY.scaleLevels.join(', ')})
                  </p>
                  <ol className="list-decimal pl-5 space-y-1 text-xs sm:text-sm">
                    {TRAINING_SURVEY.scaleQuestions.map((q) => <li key={q}>{q}</li>)}
                  </ol>
                </div>
                <div>
                  <p className="font-bold text-xs uppercase mb-1">5 a 8. Necesidades operativas (preguntas abiertas)</p>
                  <ol start={5} className="list-decimal pl-5 space-y-1 text-xs sm:text-sm">
                    {TRAINING_SURVEY.openQuestions.map((q) => <li key={q}>{q}</li>)}
                  </ol>
                </div>
                <div>
                  <p className="font-bold text-xs uppercase mb-1">9 y 10. Evaluación de la encuesta</p>
                  <ol start={9} className="list-decimal pl-5 space-y-1 text-xs sm:text-sm">
                    {TRAINING_SURVEY.surveyEvalQuestions.map((q) => <li key={q}>{q}</li>)}
                  </ol>
                </div>
              </div>
            </div>
          )}

          {/* Proveedores Críticos + 8 simulados + Simulador PROD-COM-SYEP-01 v01 */}
          {openTab === 'proveedores' && <SuppliersPanel />}

          {/* Índice de papeles de trabajo con enlaces reales a Google Drive/Docs/Sheets/Forms */}
          {openTab === 'anexos' && (
            <div className="space-y-3">
              <h4 className="text-lg font-bold">Papeles de Trabajo</h4>
              <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                Todos los códigos y enlaces están centralizados en <code>src/data/docCodes.js</code>.
              </p>
              <table className="w-full text-xs sm:text-sm text-left border-collapse">
                <tbody>
                  {PRESENTATION_META.docLinks.map((doc) => (
                    <tr key={doc.code} className="hairline-b">
                      <td className="py-2 px-2 whitespace-nowrap"><span className="pill-code text-xs">{doc.code}</span></td>
                      <td className="py-2 px-2"><FormattedText text={doc.label} /></td>
                      <td className="py-2 px-2 text-right whitespace-nowrap">
                        <a
                          href={doc.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-green-soft inline-flex items-center gap-1 px-2 py-0.5 text-xs"
                        >
                          <span>Abrir</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      </td>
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
