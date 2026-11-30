import { useState } from 'react';
import { ArrowRight, CalendarCheck2, ClipboardCheck, ShieldCheck } from 'lucide-react';
import {
  AUDIT_ISO19011_FRAMEWORK,
  AUDIT_PLAN_ACTIVITIES,
  AUDIT_PROGRAM_MILESTONES,
} from '../data/auditData.js';

export default function AuditSection({ checklist, onUpdateChecklistItem, onResetChecklist, onDeriveFinding }) {
  // Pestaña activa dentro del bloque de Auditoría Interna: 'programa' | 'plan' | 'checklist'
  const [activeTab, setActiveTab] = useState('programa');
  // Sub-pestaña para el marco ISO 19011 dentro del Programa
  const [isoSubTab, setIsoSubTab] = useState('hitos');
  // Filtro por día en el Plan de Auditoría
  const [selectedDay, setSelectedDay] = useState('Todos');
  // Filtro por resultado en la Lista de Verificación (29 ítems)
  const [checkFilter, setCheckFilter] = useState('Todas');

  // Lista única de días del Plan de Auditoría
  const uniqueDays = ['Todos', ...Array.from(new Set(AUDIT_PLAN_ACTIVITIES.map((a) => a.day)))];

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
    if (norm === 'Conforme') return { backgroundColor: 'var(--ok-bg)', color: 'var(--ok-ink)' };
    if (norm === 'Observación' || norm === 'OPM') return { backgroundColor: 'var(--warn-bg)', color: 'var(--warn-ink)' };
    if (norm === 'No Conforme') return { backgroundColor: 'var(--err-bg)', color: 'var(--err-ink)' };
    return { backgroundColor: 'var(--bg-surface-alt)', color: 'var(--ink-secondary)' };
  };

  return (
    /* Acto 4 (Pilar Central 02): Auditoría Interna (ISO 9001 §9.2 + ISO 19011:2018) */
    <section id="auditoria" className="py-12 hairline-b">
      {/* Banner superior destacado del Pilar 2 en verde de marca */}
      <div
        className="p-5 sm:p-6 mb-8 border"
        style={{ backgroundColor: 'var(--green-brand)', borderColor: 'var(--border-strong)' }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest">
            <ShieldCheck className="w-4 h-4" />
            <span>Acto 04 · Pilar Central 02 · Auditoría Interna</span>
          </span>
          <span
            className="font-mono text-xs font-bold px-2 py-0.5 border"
            style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg-surface)' }}
          >
            PROG-SGC-AUDMH-01 · PLAN-SGC-AUDMH-01 · LV-SGC-AUDMH-01
          </span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold">
          Programa Anual, Plan Operativo y Lista de Verificación
        </h2>
        <p className="text-sm sm:text-base mt-2 max-w-4xl">
          Diseñado bajo <strong>ISO 19011:2018</strong> sobre el proceso de Producción de Maples de Huevo: 3 hitos
          anuales integrales sin fragmentar cláusulas (§4 a §10), bloques horarios coordinados para no detener la
          línea y una lista de verificación de <strong>29 preguntas</strong> conectada con Acciones Correctivas.
        </p>
      </div>

      {/* Selector principal de herramientas de Auditoría Interna (botones verdes) */}
      <div className="flex flex-wrap gap-2 pb-6 hairline-b">
        <button
          type="button"
          onClick={() => setActiveTab('programa')}
          className={`inline-flex items-center gap-2 px-4 py-2 text-sm cursor-pointer ${
            activeTab === 'programa' ? 'btn-green-active' : 'btn-green-soft'
          }`}
        >
          <CalendarCheck2 className="w-4 h-4" />
          <span>1. Programa Anual 2027 (PROG)</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('plan')}
          className={`inline-flex items-center gap-2 px-4 py-2 text-sm cursor-pointer ${
            activeTab === 'plan' ? 'btn-green-active' : 'btn-green-soft'
          }`}
        >
          <span>2. Plan de Auditoría · 28 actividades (PLAN)</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('checklist')}
          className={`inline-flex items-center gap-2 px-4 py-2 text-sm cursor-pointer ${
            activeTab === 'checklist' ? 'btn-green-active' : 'btn-green-soft'
          }`}
        >
          <ClipboardCheck className="w-4 h-4" />
          <span>3. Lista de Verificación Interactiva · 29 ítems (LV)</span>
        </button>
      </div>

      {/* VISTA 1: PROGRAMA ANUAL DE AUDITORÍAS Y MARCO ISO 19011 */}
      {activeTab === 'programa' && (
        <div className="pt-6 space-y-6">
          {/* Sub-filtros para navegar dentro de PROG-SGC-AUDMH-01 */}
          <div className="flex flex-wrap gap-2">
            {[
              ['hitos', '3 Hitos Anuales 2027'],
              ['objetivos', 'ISO 19011 §5.2 Objetivos'],
              ['riesgos', 'ISO 19011 §5.3 Riesgos y Oportunidades'],
              ['recursos', 'ISO 19011 §5.4 Alcance y Recursos'],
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

          {/* Sub-vista: Los 3 hitos anuales del Programa */}
          {isoSubTab === 'hitos' && (
            <div className="divide-y" style={{ borderColor: 'var(--border-hairline)' }}>
              {AUDIT_PROGRAM_MILESTONES.map((m) => (
                <div key={m.code} className="py-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start hairline-b">
                  <div className="lg:col-span-4 space-y-1">
                    <span
                      className="inline-block px-2 py-0.5 text-xs font-bold uppercase"
                      style={{
                        backgroundColor: m.type === 'Interna' ? 'var(--green-soft)' : 'var(--warn-bg)',
                        color: 'var(--ink-primary)',
                      }}
                    >
                      {m.period} · {m.type}
                    </span>
                    <h3 className="text-lg font-bold">{m.hito}</h3>
                    <p className="font-mono text-xs" style={{ color: 'var(--ink-muted)' }}>{m.code}</p>
                  </div>
                  <div className="lg:col-span-8 space-y-1.5 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                    <p><strong>Objetivo:</strong> {m.objective}</p>
                    <p><strong>Alcance:</strong> {m.scope}</p>
                    <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                      <strong>Equipo auditor:</strong> {m.team} · <strong>Estado:</strong> {m.status}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Sub-vista: Objetivos del Programa (§5.2) */}
          {isoSubTab === 'objetivos' && (
            <div className="p-5 hairline-all space-y-3" style={{ backgroundColor: 'var(--bg-surface)' }}>
              <h3 className="text-lg font-bold">ISO 19011:2018 §5.2 · Objetivos del Programa de Auditoría</h3>
              <ol className="list-decimal pl-5 space-y-2 text-sm sm:text-base" style={{ color: 'var(--ink-secondary)' }}>
                {AUDIT_ISO19011_FRAMEWORK.objectives52.map((obj, idx) => (
                  <li key={idx}>{obj}</li>
                ))}
              </ol>
            </div>
          )}

          {/* Sub-vista: Riesgos y Oportunidades del Programa (§5.3) */}
          {isoSubTab === 'riesgos' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <h3 className="text-base font-bold mb-3">Riesgos del programa (6 identificados)</h3>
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
                          <strong>{r.text}</strong>
                          <div className="text-xs mt-0.5" style={{ color: 'var(--ink-muted)' }}>{r.plan}</div>
                        </td>
                        <td className="py-2 px-2 text-right font-bold tabular-nums align-top">{r.p * r.i}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div>
                <h3 className="text-base font-bold mb-3">Oportunidades del programa (4 identificadas)</h3>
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
                          <strong>{o.text}</strong>
                          <div className="text-xs mt-0.5" style={{ color: 'var(--ink-muted)' }}>{o.plan}</div>
                        </td>
                        <td className="py-2 px-2 text-right font-bold tabular-nums align-top">{o.p * o.i}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Sub-vista: Extensión, métodos y recursos (§5.4) */}
          {isoSubTab === 'recursos' && (
            <div className="p-5 hairline-all space-y-3" style={{ backgroundColor: 'var(--bg-surface)' }}>
              <h3 className="text-lg font-bold">ISO 19011:2018 §5.4 · Extensión, Métodos y Recursos</h3>
              <p className="text-sm"><strong>Extensión temporal:</strong> {AUDIT_ISO19011_FRAMEWORK.extensionAndResources.duration}</p>
              <p className="text-sm"><strong>Métodos de auditoría:</strong> {AUDIT_ISO19011_FRAMEWORK.extensionAndResources.methods}</p>
              <ul className="space-y-1.5 text-sm pt-2 hairline-t" style={{ color: 'var(--ink-secondary)' }}>
                {AUDIT_ISO19011_FRAMEWORK.extensionAndResources.resources.map((res, i) => (
                  <li key={i}>• {res}</li>
                ))}
              </ul>
              <p className="text-xs pt-2" style={{ color: 'var(--ink-muted)' }}>
                Responsable de gestión del programa documentado en ficha <strong>FIPT-RRHH-RPAUD-04</strong>.
              </p>
            </div>
          )}
        </div>
      )}

      {/* VISTA 2: PLAN DE AUDITORÍA INTERNA (28 ACTIVIDADES DEL 08/03 AL 16/03/2027) */}
      {activeTab === 'plan' && (
        <div className="pt-6 space-y-4">
          {/* Filtro por jornada de auditoría */}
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
            <span className="text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
              Mostrando {visibleActivities.length} de {AUDIT_PLAN_ACTIVITIES.length} actividades
            </span>
          </div>

          {/* Tabla técnica del Plan de Auditoría */}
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
                  <tr key={act.n} className="hairline-b hover:bg-black/[0.02]">
                    <td className="py-2 px-3 font-mono font-bold align-top">{act.n}</td>
                    <td className="py-2 px-3 whitespace-nowrap align-top">
                      <div className="font-semibold">{act.date}</div>
                      <div className="text-xs" style={{ color: 'var(--ink-muted)' }}>{act.time}</div>
                    </td>
                    <td className="py-2 px-3 font-semibold align-top">{act.activity}</td>
                    <td className="py-2 px-3 align-top" style={{ color: 'var(--ink-secondary)' }}>{act.check}</td>
                    <td className="py-2 px-3 text-xs align-top" style={{ color: 'var(--ink-muted)' }}>{act.auditee}</td>
                    <td className="py-2 px-3 font-mono text-xs whitespace-nowrap align-top">{act.criteria}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* VISTA 3: LISTA DE VERIFICACIÓN INTERACTIVA DE 29 PREGUNTAS (LV-SGC-AUDMH-01) */}
      {activeTab === 'checklist' && (
        <div className="pt-6 space-y-5">
          {/* Resumen numérico en vivo del estado de los 29 ítems */}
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

          {/* Barra de filtros y acciones rápidas de simulación */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {[
                ['Todas', `Todas (${counts.total})`],
                ['Hallazgos', `Hallazgos (${counts.nc + counts.obs})`],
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

          {/* Tabla interactiva de las 29 preguntas de verificación */}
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
                        <div className="font-mono text-xs" style={{ color: 'var(--ink-muted)' }}>{item.criteria}</div>
                      </td>
                      <td className="py-2.5 px-3 align-top">
                        <div className="font-medium">{item.question}</div>
                        <div className="text-xs mt-0.5" style={{ color: 'var(--ink-muted)' }}>
                          Evidencia: {item.evidence}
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
    </section>
  );
}
