import { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bot,
  CalendarCheck2,
  ClipboardCheck,
  Plus,
  RotateCcw,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  AUDIT_DOC_LINKS,
  AUDIT_ISO19011_FRAMEWORK,
  AUDIT_PLAN_ACTIVITIES,
  AUDIT_PLAN_META,
  AUDIT_PROGRAM_MILESTONES,
  EXTERNAL_EVALUATION_STATES,
  EXTERNAL_FINDING_AREAS,
  EXTERNAL_FINDING_SOURCES,
} from '../data/auditData.js';
import { FormattedText } from './InlineBadges.jsx';
import { DOC_CODES as C } from '../data/docCodes.js';
import { buildExternalFindingPrompt } from '../utils/botpress.js';

export default function AuditSection({
  checklist,
  onUpdateChecklistItem,
  onResetChecklist,
  onDeriveFinding,
  externalFindings,
  onAddExternalFinding,
  onUpdateExternalFinding,
  onResetExternalFindings,
  onDeriveExternalFinding,
  onAskAssistant,
}) {
  // Pestaña activa dentro del bloque de Auditoría Interna: 'programa' | 'plan' | 'checklist' | 'externos'
  const [activeTab, setActiveTab] = useState('programa');
  // Sub-pestaña para el marco ISO 19011 dentro del Programa
  const [isoSubTab, setIsoSubTab] = useState('hitos');
  // Filtro por día en el Plan de Auditoría
  const [selectedDay, setSelectedDay] = useState('Todos');
  // Filtro por resultado en la Lista de Verificación (29 ítems)
  const [checkFilter, setCheckFilter] = useState('Todas');
  // Toggle del formulario ágil de reporte operativo externo
  const [showExtForm, setShowExtForm] = useState(false);

  const [extForm, setExtForm] = useState({
    source: EXTERNAL_FINDING_SOURCES[0],
    area: EXTERNAL_FINDING_AREAS[3],
    reportedBy: 'Operador de Línea (Turno Mañana)',
    description: '',
    evidence: '',
  });

  // Lista única de jornadas del Plan de Auditoría
  const onlyDays = Array.from(new Set(AUDIT_PLAN_ACTIVITIES.map((a) => a.day)));
  const uniqueDays = ['Todos', ...onlyDays];
  const activeDayIndex = onlyDays.indexOf(selectedDay);

  // Normaliza resultados cortos (NC / OBS) a sus nombres completos para conteo y selección
  const normalizeSelectValue = (val) => {
    if (val === 'NC') return 'No Conforme';
    if (val === 'OBS') return 'Observación';
    return val;
  };

  // Contadores en vivo de la Lista de Verificación
  const counts = {
    total: checklist.length,
    conforme: checklist.filter((c) => normalizeSelectValue(c.result) === 'Conforme').length,
    obs: checklist.filter((c) => normalizeSelectValue(c.result) === 'Observación').length,
    nc: checklist.filter((c) => normalizeSelectValue(c.result) === 'No Conforme').length,
    opm: checklist.filter((c) => normalizeSelectValue(c.result) === 'OPM').length,
    pending: checklist.filter((c) => normalizeSelectValue(c.result) === 'Sin evaluar').length,
  };

  // Filtrado de actividades del Plan según día seleccionado
  const visibleActivities =
    selectedDay === 'Todos'
      ? AUDIT_PLAN_ACTIVITIES
      : AUDIT_PLAN_ACTIVITIES.filter((a) => a.day === selectedDay);

  // Filtrado de preguntas de la Lista de Verificación
  const visibleChecklist = checklist.filter((item) => {
    const res = normalizeSelectValue(item.result);
    if (checkFilter === 'Todas') return true;
    if (checkFilter === 'Hallazgos') return res === 'No Conforme' || res === 'Observación' || res === 'OPM';
    if (checkFilter === 'Sin evaluar') return res === 'Sin evaluar';
    return res === checkFilter;
  });

  // Helper visual para el badge de resultado de cada ítem
  const getResultStyle = (res) => {
    const norm = normalizeSelectValue(res);
    if (norm === 'Conforme' || norm === 'Descartado (sin desvío)') return { backgroundColor: 'var(--ok-bg)', color: 'var(--ok-ink)' };
    if (norm === 'Observación' || norm === 'OPM' || norm === 'Evaluado: Observación' || norm === 'Evaluado: OPM') {
      return { backgroundColor: 'var(--warn-bg)', color: 'var(--warn-ink)' };
    }
    if (norm === 'No Conforme' || norm === 'Evaluado: No Conforme') return { backgroundColor: 'var(--err-bg)', color: 'var(--err-ink)' };
    return { backgroundColor: 'var(--bg-surface-alt)', color: 'var(--ink-secondary)' };
  };

  const handleSubmitExternal = (e) => {
    e.preventDefault();
    if (!extForm.description.trim()) return;
    const nextNum = externalFindings.reduce((max, item) => {
      const m = /^EXT-(\d+)$/.exec(item.id);
      return m ? Math.max(max, Number(m[1])) : max;
    }, 0) + 1;
    onAddExternalFinding({
      id: `EXT-${String(nextNum).padStart(2, '0')}`,
      date: new Date().toISOString().slice(0, 10),
      source: extForm.source,
      area: extForm.area,
      reportedBy: extForm.reportedBy.trim() || 'Personal de planta',
      description: extForm.description.trim(),
      evidence: extForm.evidence.trim() || 'Observación directa reportada en planta.',
      evaluationStatus: 'Pendiente de evaluación',
      evaluationNote: '',
      derivedCode: '',
    });
    setExtForm((prev) => ({ ...prev, description: '', evidence: '' }));
    setShowExtForm(false);
  };

  const isDerivableExternal = (status) =>
    status === 'Evaluado: No Conforme' || status === 'Evaluado: Observación' || status === 'Evaluado: OPM';

  return (
    /* Acto 4 (Pilar Central 02): Auditoría Interna y Hallazgos Operativos */
    <section id="auditoria" className="py-10 hairline-b">
      {/* Banner superior destacado del Pilar 2 en verde de marca */}
      <div
        className="p-5 sm:p-6 mb-7 border"
        style={{ backgroundColor: 'var(--green-brand)', borderColor: 'var(--brand-border)' }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest">
              <ShieldCheck className="w-4 h-4" />
              <span>Pilar 2: Auditoría Interna</span>
            </span>
            <span className="pill-norm pill-on-brand text-[11px] uppercase">Ciclo PHVA: Verificar</span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="pill-code pill-on-brand text-xs">{C.AUDIT_PROGRAM}</span>
            <span className="pill-code pill-on-brand text-xs">{C.AUDIT_PLAN}</span>
            <span className="pill-code pill-on-brand text-xs">{C.AUDIT_CHECKLIST}</span>
          </div>
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold">Auditoría Interna y Hallazgos</h2>
        <p className="text-sm mt-2 max-w-4xl">
          Ciclo anual bajo <FormattedText text="ISO 19011:2018" onBrand /> (3 hitos integrales sin fragmentar{' '}
          <FormattedText text="cláusulas (4 a 10)" onBrand />), lista de verificación de <strong>29 preguntas</strong> y
          canal ágil para <strong>reportes operativos diarios</strong> fuera del checklist formal.
        </p>
        <div className="mt-3.5 flex flex-wrap gap-2">
          <a
            href={AUDIT_DOC_LINKS.program}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-green-soft inline-flex items-center gap-1.5 px-3 py-1 text-xs"
          >
            <span>Programa Sheets</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <a
            href={AUDIT_DOC_LINKS.plan}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-green-soft inline-flex items-center gap-1.5 px-3 py-1 text-xs"
          >
            <span>Plan Sheets</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <a
            href={AUDIT_DOC_LINKS.checklist}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-green-soft inline-flex items-center gap-1.5 px-3 py-1 text-xs"
          >
            <span>Lista de Verificación Sheets</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <button
            type="button"
            onClick={() => {
              setActiveTab('externos');
              setShowExtForm(true);
            }}
            className="btn-green-active inline-flex items-center gap-1.5 px-3 py-1 text-xs cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Reportar anomalía operativa</span>
          </button>
        </div>
      </div>

      {/* Selector principal de herramientas de Auditoría Interna y Hallazgos */}
      <div className="flex flex-wrap gap-2 pb-5 hairline-b">
        <button
          type="button"
          onClick={() => setActiveTab('programa')}
          className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm cursor-pointer ${
            activeTab === 'programa' ? 'btn-green-active' : 'btn-green-soft'
          }`}
        >
          <CalendarCheck2 className="w-4 h-4" />
          <span>1. Programa 2027</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('plan')}
          className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm cursor-pointer ${
            activeTab === 'plan' ? 'btn-green-active' : 'btn-green-soft'
          }`}
        >
          <CalendarCheck2 className="w-4 h-4" />
          <span>2. Plan (28 act.)</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('checklist')}
          className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm cursor-pointer ${
            activeTab === 'checklist' ? 'btn-green-active' : 'btn-green-soft'
          }`}
        >
          <ClipboardCheck className="w-4 h-4" />
          <span>3. Checklist ({counts.nc} NC, {counts.obs} OBS)</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('externos')}
          className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm cursor-pointer ${
            activeTab === 'externos' ? 'btn-green-active' : 'btn-green-soft'
          }`}
        >
          <AlertCircle className="w-4 h-4" />
          <span>4. Hallazgos Operativos ({externalFindings.length})</span>
        </button>
      </div>

      {/* VISTA 1: PROGRAMA ANUAL 2027 + MARCO ISO 19011 */}
      {activeTab === 'programa' && (
        <div className="pt-5 space-y-5">
          <div className="flex flex-wrap gap-2">
            {[
              ['hitos', 'Cronograma 2027 (3 hitos)'],
              ['objetivos', 'Objetivos (ap. 5.2)'],
              ['riesgos', 'Riesgos y Oportunidades (ap. 5.3)'],
              ['recursos', 'Extensión y Recursos (ap. 5.4)'],
            ].map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setIsoSubTab(id)}
                className={`px-3 py-1.5 text-xs cursor-pointer ${
                  isoSubTab === id ? 'btn-green' : 'btn-green-soft'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {isoSubTab === 'hitos' && (
            <div className="divide-y" style={{ borderColor: 'var(--border-hairline)' }}>
              {AUDIT_PROGRAM_MILESTONES.map((m) => (
                <div key={m.code} className="py-4 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start hairline-b">
                  <div className="lg:col-span-4 space-y-1">
                    <span
                      className="inline-block px-2 py-0.5 text-xs font-bold uppercase"
                      style={{
                        backgroundColor: m.type === 'Interna' ? 'var(--green-soft)' : 'var(--warn-bg)',
                        color: m.type === 'Interna' ? 'var(--ink-primary)' : 'var(--warn-ink)',
                      }}
                    >
                      {m.period} ({m.type})
                    </span>
                    <h3 className="text-lg font-bold">{m.hito}</h3>
                    <div>
                      <span className="pill-code text-xs">{m.code}</span>
                    </div>
                  </div>
                  <div className="lg:col-span-8 space-y-1 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                    <p><strong>Objetivo:</strong> <FormattedText text={m.objective} /></p>
                    <p><strong>Alcance:</strong> <FormattedText text={m.scope} /></p>
                    <p className="text-xs flex flex-wrap gap-x-4 gap-y-1" style={{ color: 'var(--ink-muted)' }}>
                      <span><strong>Equipo auditor:</strong> {m.team}</span>
                      <span><strong>Estado:</strong> {m.status}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {isoSubTab === 'objetivos' && (
            <div className="p-5 hairline-all space-y-3" style={{ backgroundColor: 'var(--bg-surface)' }}>
              <h3 className="text-lg font-bold flex flex-wrap items-center gap-2">
                <span>Objetivos del Programa</span>
                <span className="pill-norm text-xs">ISO 19011, ap. 5.2</span>
              </h3>
              <ol className="list-decimal pl-5 space-y-1.5 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                {AUDIT_ISO19011_FRAMEWORK.objectives52.map((obj, idx) => (
                  <li key={idx}><FormattedText text={obj} /></li>
                ))}
              </ol>
            </div>
          )}

          {isoSubTab === 'riesgos' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <h3 className="text-base font-bold mb-3">Riesgos del programa</h3>
                <table className="w-full text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className="hairline-b" style={{ backgroundColor: 'var(--bg-surface-alt)' }}>
                      <th className="py-2 px-2 text-left">ID</th>
                      <th className="py-2 px-2 text-left">Riesgo y plan de acción</th>
                      <th className="py-2 px-2 text-right">P×I</th>
                    </tr>
                  </thead>
                  <tbody>
                    {AUDIT_ISO19011_FRAMEWORK.risks53.map((r) => (
                      <tr key={r.id} className="hairline-b">
                        <td className="py-2 px-2 font-mono font-bold align-top">{r.id}</td>
                        <td className="py-2 px-2">
                          <strong><FormattedText text={r.text} /></strong>
                          <div className="text-xs mt-0.5" style={{ color: 'var(--ink-muted)' }}><FormattedText text={r.plan} /></div>
                        </td>
                        <td className="py-2 px-2 text-right font-bold tabular-nums align-top">{r.p * r.i}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div>
                <h3 className="text-base font-bold mb-3">Oportunidades del programa</h3>
                <table className="w-full text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className="hairline-b" style={{ backgroundColor: 'var(--bg-surface-alt)' }}>
                      <th className="py-2 px-2 text-left">ID</th>
                      <th className="py-2 px-2 text-left">Oportunidad y aprovechamiento</th>
                      <th className="py-2 px-2 text-right">P×I</th>
                    </tr>
                  </thead>
                  <tbody>
                    {AUDIT_ISO19011_FRAMEWORK.opportunities53.map((o) => (
                      <tr key={o.id} className="hairline-b">
                        <td className="py-2 px-2 font-mono font-bold align-top">{o.id}</td>
                        <td className="py-2 px-2">
                          <strong><FormattedText text={o.text} /></strong>
                          <div className="text-xs mt-0.5" style={{ color: 'var(--ink-muted)' }}><FormattedText text={o.plan} /></div>
                        </td>
                        <td className="py-2 px-2 text-right font-bold tabular-nums align-top">{o.p * o.i}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {isoSubTab === 'recursos' && (
            <div className="p-5 hairline-all space-y-3" style={{ backgroundColor: 'var(--bg-surface)' }}>
              <h3 className="text-lg font-bold flex flex-wrap items-center gap-2">
                <span>Extensión, Métodos y Recursos</span>
                <span className="pill-norm text-xs">ISO 19011, ap. 5.4</span>
              </h3>
              <p className="text-sm"><strong>Extensión temporal:</strong> {AUDIT_ISO19011_FRAMEWORK.extensionAndResources.duration}</p>
              <p className="text-sm"><strong>Métodos de auditoría:</strong> {AUDIT_ISO19011_FRAMEWORK.extensionAndResources.methods}</p>
              <ul className="space-y-1.5 text-sm pt-2 hairline-t" style={{ color: 'var(--ink-secondary)' }}>
                {AUDIT_ISO19011_FRAMEWORK.extensionAndResources.resources.map((res, i) => (
                  <li key={i}>• <FormattedText text={res} /></li>
                ))}
              </ul>
              <p className="text-xs pt-2" style={{ color: 'var(--ink-muted)' }}>
                Responsable de gestión del programa documentado en ficha <span className="pill-code">{C.JOB_RPAUD}</span>.
              </p>
            </div>
          )}
        </div>
      )}

      {/* VISTA 2: PLAN DE AUDITORÍA INTERNA (28 ACTIVIDADES DEL 08/03 AL 16/03/2027) */}
      {activeTab === 'plan' && (
        <div className="pt-5 space-y-4">
          <details className="p-4 hairline-all text-xs sm:text-sm" style={{ backgroundColor: 'var(--bg-surface)' }}>
            <summary className="cursor-pointer font-bold flex flex-wrap items-center justify-between gap-2">
              <span>Datos generales del Plan ({AUDIT_PLAN_META.openingDate} al {AUDIT_PLAN_META.closingDate})</span>
              <span className="text-xs font-normal" style={{ color: 'var(--ink-muted)' }}>7 jornadas, 28 actividades</span>
            </summary>
            <div className="mt-3 pt-3 hairline-t grid grid-cols-1 md:grid-cols-2 gap-3 text-xs" style={{ color: 'var(--ink-secondary)' }}>
              <p><strong>Objetivo:</strong> <FormattedText text={AUDIT_PLAN_META.objective} /></p>
              <p><strong>Alcance:</strong> {AUDIT_PLAN_META.scope}</p>
              <p><strong>Equipo auditor:</strong> {AUDIT_PLAN_META.team}</p>
              <p><strong>Criterios:</strong> <FormattedText text={AUDIT_PLAN_META.criteria} /></p>
              <p><strong>Métodos:</strong> {AUDIT_PLAN_META.method}</p>
              <p><strong>Ubicación y recursos:</strong> {AUDIT_PLAN_META.location} <FormattedText text={AUDIT_PLAN_META.resources} /></p>
            </div>
          </details>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {uniqueDays.map((day) => (
                <button
                  key={day}
                  type="button"
                  onClick={() => setSelectedDay(day)}
                  className={`px-2.5 py-1 text-xs cursor-pointer ${
                    selectedDay === day ? 'btn-green' : 'btn-green-soft'
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setSelectedDay(activeDayIndex <= 0 ? onlyDays[0] : onlyDays[activeDayIndex - 1])
                }
                disabled={activeDayIndex === 0}
                className="btn-green-soft inline-flex items-center gap-1 px-2.5 py-1 text-xs cursor-pointer disabled:opacity-40"
              >
                <ArrowLeft className="w-3 h-3" />
                <span>Día anterior</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  setSelectedDay(
                    activeDayIndex < 0
                      ? onlyDays[0]
                      : onlyDays[Math.min(onlyDays.length - 1, activeDayIndex + 1)]
                  )
                }
                disabled={activeDayIndex === onlyDays.length - 1}
                className="btn-green-soft inline-flex items-center gap-1 px-2.5 py-1 text-xs cursor-pointer disabled:opacity-40"
              >
                <span>Día siguiente</span>
                <ArrowRight className="w-3 h-3" />
              </button>
              <span className="text-xs font-semibold hidden sm:inline" style={{ color: 'var(--ink-muted)' }}>
                {visibleActivities.length} / {AUDIT_PLAN_ACTIVITIES.length} act.
              </span>
            </div>
          </div>

          <div className="overflow-x-auto hairline-all" style={{ backgroundColor: 'var(--bg-surface)' }}>
            <table className="w-full text-xs sm:text-sm text-left border-collapse">
              <thead>
                <tr className="hairline-b" style={{ backgroundColor: 'var(--bg-surface-alt)' }}>
                  <th className="py-2.5 px-3 font-bold">#</th>
                  <th className="py-2.5 px-3 font-bold">Fecha y Horario</th>
                  <th className="py-2.5 px-3 font-bold">Actividad / Etapa</th>
                  <th className="py-2.5 px-3 font-bold">Aspecto a verificar</th>
                  <th className="py-2.5 px-3 font-bold">Auditado</th>
                  <th className="py-2.5 px-3 font-bold">Criterio</th>
                </tr>
              </thead>
              <tbody>
                {visibleActivities.map((act) => (
                  <tr key={act.n} className="hairline-b row-hover">
                    <td className="py-2 px-3 font-mono font-bold align-top">{act.n}</td>
                    <td className="py-2 px-3 whitespace-nowrap align-top">
                      <div className="font-semibold">{act.date}</div>
                      <div className="text-xs" style={{ color: 'var(--ink-muted)' }}>{act.time}</div>
                    </td>
                    <td className="py-2 px-3 font-semibold align-top">{act.activity}</td>
                    <td className="py-2 px-3 align-top" style={{ color: 'var(--ink-secondary)' }}><FormattedText text={act.check} /></td>
                    <td className="py-2 px-3 text-xs align-top" style={{ color: 'var(--ink-muted)' }}>{act.auditee}</td>
                    <td className="py-2 px-3 text-xs whitespace-nowrap align-top"><FormattedText text={act.criteria} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* VISTA 3: LISTA DE VERIFICACIÓN INTERACTIVA DE 29 PREGUNTAS (LV-SGC-AUDMH-01) */}
      {activeTab === 'checklist' && (
        <div className="pt-5 space-y-5">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 pb-4 hairline-b">
            <div>
              <div className="font-display text-2xl font-bold tabular-nums">{counts.total}</div>
              <div className="text-xs" style={{ color: 'var(--ink-muted)' }}>Preguntas totales</div>
            </div>
            <div>
              <div className="font-display text-2xl font-bold tabular-nums" style={{ color: 'var(--ok-ink)' }}>
                {counts.conforme}
              </div>
              <div className="text-xs" style={{ color: 'var(--ink-muted)' }}>Conformes</div>
            </div>
            <div>
              <div className="font-display text-2xl font-bold tabular-nums" style={{ color: 'var(--warn-ink)' }}>
                {counts.obs}
              </div>
              <div className="text-xs" style={{ color: 'var(--ink-muted)' }}>Observaciones</div>
            </div>
            <div>
              <div className="font-display text-2xl font-bold tabular-nums" style={{ color: 'var(--err-ink)' }}>
                {counts.nc}
              </div>
              <div className="text-xs" style={{ color: 'var(--ink-muted)' }}>No Conformes</div>
            </div>
            <div>
              <div className="font-display text-2xl font-bold tabular-nums">{counts.pending}</div>
              <div className="text-xs" style={{ color: 'var(--ink-muted)' }}>Sin evaluar</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {[
                ['Todas', `Todas (${counts.total})`],
                ['Hallazgos', `Hallazgos (${counts.nc + counts.obs + counts.opm})`],
                ['Conforme', `Conformes (${counts.conforme})`],
                ['Sin evaluar', `Sin evaluar (${counts.pending})`],
              ].map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setCheckFilter(key)}
                  className={`px-3 py-1 text-xs cursor-pointer ${
                    checkFilter === key ? 'btn-green' : 'btn-green-soft'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onResetChecklist}
              className="btn-green-soft px-3 py-1 text-xs cursor-pointer"
            >
              Restaurar hallazgos reales del TFI (NC #1 y OBS #19)
            </button>
          </div>

          <div className="overflow-x-auto hairline-all" style={{ backgroundColor: 'var(--bg-surface)' }}>
            <table className="w-full text-xs sm:text-sm text-left border-collapse">
              <thead>
                <tr className="hairline-b" style={{ backgroundColor: 'var(--bg-surface-alt)' }}>
                  <th className="py-2.5 px-3 font-bold">#</th>
                  <th className="py-2.5 px-3 font-bold">Etapa / Criterio</th>
                  <th className="py-2.5 px-3 font-bold">Pregunta de verificación y evidencia esperada</th>
                  <th className="py-2.5 px-3 font-bold">Resultado</th>
                  <th className="py-2.5 px-3 font-bold text-right">Acción SGC</th>
                </tr>
              </thead>
              <tbody>
                {visibleChecklist.map((item) => {
                  const normalized = normalizeSelectValue(item.result);
                  const isFinding = normalized === 'No Conforme' || normalized === 'Observación' || normalized === 'OPM';
                  return (
                    <tr key={item.n} className="hairline-b">
                      <td className="py-2.5 px-3 font-mono font-bold align-top">{item.n}</td>
                      <td className="py-2.5 px-3 align-top">
                        <div className="font-semibold">{item.stage}</div>
                        <div className="text-xs mt-1"><FormattedText text={item.criteria} /></div>
                      </td>
                      <td className="py-2.5 px-3 align-top">
                        <div className="font-medium">{item.question}</div>
                        <div className="text-xs mt-0.5" style={{ color: 'var(--ink-muted)' }}>
                          Evidencia: <FormattedText text={item.evidence} />
                        </div>
                      </td>
                      <td className="py-2.5 px-3 align-top">
                        <select
                          aria-label={`Resultado pregunta ${item.n}`}
                          value={normalized}
                          onChange={(e) => onUpdateChecklistItem(item.n, e.target.value)}
                          className="px-2 py-1 text-xs font-bold border cursor-pointer"
                          style={{ ...getResultStyle(normalized), borderColor: 'var(--border-strong)' }}
                        >
                          <option value="Sin evaluar">Sin evaluar</option>
                          <option value="Conforme">Conforme</option>
                          <option value="Observación">Observación (OBS)</option>
                          <option value="No Conforme">No Conforme (NC)</option>
                          <option value="OPM">Oportunidad de mejora (OPM)</option>
                        </select>
                      </td>
                      <td className="py-2.5 px-3 text-right align-top whitespace-nowrap">
                        {isFinding ? (
                          <button
                            type="button"
                            onClick={() => onDeriveFinding(item)}
                            className="btn-green inline-flex items-center gap-1 px-2.5 py-1 text-xs cursor-pointer"
                          >
                            <span>Derivar</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        ) : (
                          <span className="text-xs" style={{ color: 'var(--ink-muted)' }}>—</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* VISTA 4: HALLAZGOS OPERATIVOS / EXTERNOS A LA LISTA DE VERIFICACIÓN */}
      {activeTab === 'externos' && (
        <div className="pt-5 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1 max-w-2xl">
              <h3 className="text-lg font-bold">Hallazgos fuera de la Lista de Verificación</h3>
              <p className="text-xs sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
                Los hallazgos no surgen solo en una auditoría programada: cualquier operario, supervisor, control de planta o reclamo puede reportar una anomalía para su evaluación en el SGC (<FormattedText text="ISO 9001:2015, ap. 10.2" />).
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setShowExtForm((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs cursor-pointer ${
                  showExtForm ? 'btn-green-active' : 'btn-green'
                }`}
              >
                {showExtForm ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                <span>{showExtForm ? 'Cerrar formulario' : 'Reportar anomalía operativa'}</span>
              </button>
              <button
                type="button"
                onClick={onResetExternalFindings}
                className="btn-green-soft inline-flex items-center gap-1 px-2.5 py-1.5 text-xs cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Restaurar ejemplos</span>
              </button>
            </div>
          </div>

          {/* Formulario ágil de reporte operativo */}
          {showExtForm && (
            <form
              onSubmit={handleSubmitExternal}
              className="p-5 hairline-all space-y-4 text-sm"
              style={{ backgroundColor: 'var(--bg-surface)' }}
            >
              <div className="font-bold text-base">Nuevo reporte de anomalía operativa</div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <label className="space-y-1 block">
                  <span className="text-xs font-bold uppercase block">Origen / Fuente *</span>
                  <select
                    value={extForm.source}
                    onChange={(e) => setExtForm({ ...extForm, source: e.target.value })}
                    className="w-full px-2.5 py-1.5 border text-xs sm:text-sm"
                    style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-strong)' }}
                  >
                    {EXTERNAL_FINDING_SOURCES.map((src) => (
                      <option key={src} value={src}>{src}</option>
                    ))}
                  </select>
                </label>

                <label className="space-y-1 block">
                  <span className="text-xs font-bold uppercase block">Área / Etapa afectada *</span>
                  <select
                    value={extForm.area}
                    onChange={(e) => setExtForm({ ...extForm, area: e.target.value })}
                    className="w-full px-2.5 py-1.5 border text-xs sm:text-sm"
                    style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-strong)' }}
                  >
                    {EXTERNAL_FINDING_AREAS.map((area) => (
                      <option key={area} value={area}>{area}</option>
                    ))}
                  </select>
                </label>

                <label className="space-y-1 block">
                  <span className="text-xs font-bold uppercase block">Reportado por</span>
                  <input
                    type="text"
                    value={extForm.reportedBy}
                    onChange={(e) => setExtForm({ ...extForm, reportedBy: e.target.value })}
                    placeholder="Ej. Operador de Línea - Turno Tarde"
                    className="w-full px-2.5 py-1.5 border text-xs sm:text-sm"
                    style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-strong)' }}
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <label className="space-y-1 block">
                  <span className="text-xs font-bold uppercase block">Descripción del desvío o anomalía *</span>
                  <textarea
                    rows={2}
                    required
                    placeholder="Qué ocurrió, dónde y cómo afectó al proceso..."
                    value={extForm.description}
                    onChange={(e) => setExtForm({ ...extForm, description: e.target.value })}
                    className="w-full px-2.5 py-1.5 border text-xs sm:text-sm"
                    style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-strong)' }}
                  />
                </label>

                <label className="space-y-1 block">
                  <span className="text-xs font-bold uppercase block">Evidencia / observación inicial</span>
                  <textarea
                    rows={2}
                    placeholder="Registro de turno, lectura de balanza, muestra o testigo..."
                    value={extForm.evidence}
                    onChange={(e) => setExtForm({ ...extForm, evidence: e.target.value })}
                    className="w-full px-2.5 py-1.5 border text-xs sm:text-sm"
                    style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-strong)' }}
                  />
                </label>
              </div>

              <div className="flex flex-wrap gap-2">
                <button type="submit" className="btn-green px-4 py-1.5 text-xs sm:text-sm cursor-pointer">
                  Registrar en bandeja de evaluación
                </button>
                <button
                  type="button"
                  onClick={() => setShowExtForm(false)}
                  className="btn-green-soft px-3.5 py-1.5 text-xs sm:text-sm cursor-pointer"
                >
                  Cancelar
                </button>
              </div>
            </form>
          )}

          {/* Bandeja de evaluación de hallazgos operativos externos */}
          <div className="overflow-x-auto hairline-all" style={{ backgroundColor: 'var(--bg-surface)' }}>
            <table className="w-full text-xs sm:text-sm text-left border-collapse">
              <thead>
                <tr className="hairline-b" style={{ backgroundColor: 'var(--bg-surface-alt)' }}>
                  <th className="py-2.5 px-3 font-bold">ID / Fecha</th>
                  <th className="py-2.5 px-3 font-bold">Origen y Etapa</th>
                  <th className="py-2.5 px-3 font-bold min-w-[260px]">Descripción y evidencia</th>
                  <th className="py-2.5 px-3 font-bold">Instancia de evaluación</th>
                  <th className="py-2.5 px-3 font-bold text-right">Acción SGC</th>
                </tr>
              </thead>
              <tbody>
                {externalFindings.map((item) => {
                  const canDerive = isDerivableExternal(item.evaluationStatus);
                  return (
                    <tr key={item.id} className="hairline-b">
                      <td className="py-2.5 px-3 align-top whitespace-nowrap">
                        <div className="font-mono font-bold">{item.id}</div>
                        <div className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>{item.date}</div>
                      </td>
                      <td className="py-2.5 px-3 align-top">
                        <div className="font-semibold">{item.source}</div>
                        <div className="text-xs mt-0.5" style={{ color: 'var(--ink-muted)' }}>
                          {item.area} — {item.reportedBy}
                        </div>
                      </td>
                      <td className="py-2.5 px-3 align-top">
                        <div className="font-medium">{item.description}</div>
                        <div className="text-xs mt-0.5" style={{ color: 'var(--ink-muted)' }}>
                          Evidencia: <FormattedText text={item.evidence} />
                        </div>
                      </td>
                      <td className="py-2.5 px-3 align-top">
                        <select
                          aria-label={`Evaluación ${item.id}`}
                          value={item.evaluationStatus}
                          onChange={(e) =>
                            onUpdateExternalFinding(item.id, { evaluationStatus: e.target.value })
                          }
                          className="px-2 py-1 text-xs font-bold border cursor-pointer"
                          style={{ ...getResultStyle(item.evaluationStatus), borderColor: 'var(--border-strong)' }}
                        >
                          {EXTERNAL_EVALUATION_STATES.map((st) => (
                            <option key={st} value={st}>{st}</option>
                          ))}
                        </select>
                      </td>
                      <td className="py-2.5 px-3 text-right align-top whitespace-nowrap">
                        <div className="inline-flex flex-col sm:flex-row items-end sm:items-center justify-end gap-1.5">
                          {onAskAssistant && (
                            <button
                              type="button"
                              onClick={() => onAskAssistant(buildExternalFindingPrompt(item))}
                              className="btn-green-soft inline-flex items-center gap-1 px-2 py-1 text-xs cursor-pointer"
                              title="Enviar este hallazgo al Asistente SGC (Botpress) para sugerir clasificación"
                            >
                              <Bot className="w-3.5 h-3.5" />
                              <span>Asistente</span>
                            </button>
                          )}
                          {canDerive ? (
                            <button
                              type="button"
                              onClick={() => onDeriveExternalFinding(item)}
                              className="btn-green inline-flex items-center gap-1 px-2.5 py-1 text-xs cursor-pointer"
                            >
                              <span>Derivar</span>
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          ) : (
                            <span className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                              {item.evaluationStatus === 'Pendiente de evaluación' ? 'Evaluar primero' : 'Sin derivación'}
                            </span>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}
