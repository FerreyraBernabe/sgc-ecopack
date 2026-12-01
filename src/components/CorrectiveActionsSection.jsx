import { useEffect, useState } from 'react';
import { ClipboardList, FilePlus2, GitCommitHorizontal } from 'lucide-react';
import { FINDING_STATUSES } from '../data/actionsData.js';
import { FormattedText } from './InlineBadges.jsx';

export default function CorrectiveActionsSection({
  findings,
  selectedCode,
  onSelectFinding,
  onUpdateFindingStatus,
  onAddFinding,
  draftFromAudit,
  onClearDraft,
}) {
  // Modo de vista en la parte inferior: 'detalle' (ver ficha completa) | 'nuevo' (cargar nuevo hallazgo)
  const [viewMode, setViewMode] = useState('detalle');

  // Estado controlado del formulario REG-SGC-HALL-01 para altas en vivo
  const [formState, setFormState] = useState({
    code: 'REG-SGC-NC-02',
    detectionDate: '2027-03-16',
    area: 'Producción y mantenimiento',
    detectedBy: 'Auditor Interno',
    origin: 'Auditoría interna',
    type: 'No conformidad',
    requirement: 'ISO 9001:2015 (8.5.1)',
    brief: '',
    description: '',
    evidence: '',
    impact: 2,
    probability: 2,
    immediateAction: '',
    rcaMethod: '5 porqués',
    rcaChain: '1. ¿Por qué ocurrió?\n2. ¿Por qué falló el control?\n3. ¿Por qué no estaba estandarizado?',
    rootCause: '',
    actionText: '',
    actionResp: 'Encargado de Producción y Mantenimiento',
    actionDue: '2027-04-15',
    verificationMethod: 'Revisión documental y observación en línea',
    plannedVerificationDate: '2027-05-05',
    status: 'Pendiente',
  });

  // Si el usuario deriva un hallazgo desde la Lista de Verificación (Acto 4), abrimos el formulario prellenado
  useEffect(() => {
    if (!draftFromAudit) return;
    const isNC = draftFromAudit.result === 'NC' || draftFromAudit.result === 'No Conforme';
    const nextNum = String(findings.length + 1).padStart(2, '0');
    setFormState((prev) => ({
      ...prev,
      code: `REG-SGC-${isNC ? 'NC' : 'OBS'}-${nextNum}`,
      type: isNC ? 'No conformidad' : draftFromAudit.result === 'OPM' ? 'Oportunidad de mejora' : 'Observación',
      requirement: draftFromAudit.criteria,
      brief: `Desvío en ${draftFromAudit.stage} (ítem #${draftFromAudit.n})`,
      description: `Hallazgo originado en Lista de Verificación LV-SGC-AUDMH-01 (#${draftFromAudit.n} - ${draftFromAudit.stage}): ${draftFromAudit.question}`,
      evidence: draftFromAudit.evidence,
      impact: isNC ? 3 : 2,
      probability: 2,
      status: 'Pendiente',
    }));
    setViewMode('nuevo');
  }, [draftFromAudit, findings.length]);

  const activeFinding = findings.find((f) => f.code === selectedCode) || findings[0];

  // Estilo semántico de badges de estado según MAT-SGC-RYSH-01
  const getStatusStyle = (status) => {
    if (status === 'Cerrado') return { backgroundColor: 'var(--ok-bg)', color: 'var(--ok-ink)' };
    if (status === 'En verificación' || status === 'En tratamiento') return { backgroundColor: 'var(--warn-bg)', color: 'var(--warn-ink)' };
    return { backgroundColor: 'var(--err-bg)', color: 'var(--err-ink)' };
  };

  // Estilo de criticidad I x P (1-2 Bajo, 3-4 Medio, 6-9 Alto)
  const getCritLabel = (val) => {
    if (val <= 2) return { text: `${val} - Baja`, style: { backgroundColor: 'var(--ok-bg)', color: 'var(--ok-ink)' } };
    if (val <= 4) return { text: `${val} - Media`, style: { backgroundColor: 'var(--warn-bg)', color: 'var(--warn-ink)' } };
    return { text: `${val} - Alta`, style: { backgroundColor: 'var(--err-bg)', color: 'var(--err-ink)' } };
  };

  // Envío del formulario para agregar el nuevo hallazgo a MAT-SGC-RYSH-01
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.code.trim() || !formState.description.trim()) return;
    const newItem = {
      code: formState.code.trim(),
      detectionDate: formState.detectionDate,
      area: formState.area,
      detectedBy: formState.detectedBy,
      origin: formState.origin,
      type: formState.type,
      requirement: formState.requirement,
      brief: formState.brief.trim() || formState.description.slice(0, 75),
      description: formState.description.trim(),
      evidence: formState.evidence.trim() || 'Evidencia documentada en auditoría.',
      impact: Number(formState.impact),
      probability: Number(formState.probability),
      status: formState.status,
      needsImmediateCorrection: Boolean(formState.immediateAction.trim()),
      immediateAction: formState.immediateAction.trim() || 'Contención inicial en puesto de trabajo.',
      immediateEvidence: 'Registro de contención inmediato.',
      immediateResponsible: formState.actionResp,
      immediateDate: formState.detectionDate,
      rcaMethod: formState.rcaMethod,
      rcaSteps: formState.rcaChain.split('\n').filter(Boolean),
      rootCause: formState.rootCause.trim() || 'Causa raíz pendiente de cierre de análisis.',
      rcaResponsible: 'Encargado de Calidad y SGC',
      similarProcesses: 'Evaluar extensión en otras líneas productivas.',
      needsCorrectiveAction: true,
      justification: 'Eliminar causa raíz para evitar recurrencia.',
      actionPlan: [
        {
          action: formState.actionText.trim() || 'Implementar medida correctiva planificada',
          resp: formState.actionResp,
          due: formState.actionDue,
          actual: '-',
          evidence: 'Registro actualizado y verificación en planta',
          state: 'Planificada',
        },
      ],
      approvedBy: 'Dirección',
      verificationMethod: formState.verificationMethod,
      verificationResponsible: 'Auditor interno independiente',
      plannedVerificationDate: formState.plannedVerificationDate,
      verificationDate: '-',
      efficacy: 'Pendiente',
      sgcChanges: 'Evaluar actualización de matriz GRIE-SGC-RYO-01.',
    };
    onAddFinding(newItem);
    onClearDraft();
    setViewMode('detalle');
  };

  // Payload JSON estructurado listo para conectar la futura API de SGC
  const apiPreviewPayload =
    viewMode === 'nuevo'
      ? {
          code: formState.code,
          type: formState.type,
          requirement: formState.requirement,
          criticality: Number(formState.impact) * Number(formState.probability),
          rootCause: formState.rootCause,
          status: formState.status,
          plannedVerificationDate: formState.plannedVerificationDate,
        }
      : {
          code: activeFinding.code,
          type: activeFinding.type,
          requirement: activeFinding.requirement,
          criticality: activeFinding.impact * activeFinding.probability,
          rootCause: activeFinding.rootCause,
          status: activeFinding.status,
          efficacy: activeFinding.efficacy,
        };

  return (
    /* Acto 5 (Pilar Central 03): Acciones Correctivas y Seguimiento (ISO 9001 ap. 10.2) */
    <section id="acciones" className="py-12 hairline-b">
      {/* Banner superior destacado del Pilar 3 en verde de marca */}
      <div
        className="p-5 sm:p-6 mb-8 border"
        style={{ backgroundColor: 'var(--green-brand)', borderColor: 'var(--brand-border)' }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest">
            <GitCommitHorizontal className="w-4 h-4" />
            <span>Pilar 3: Acciones Correctivas</span>
          </span>
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="pill-code pill-on-brand text-xs">REG-SGC-HALL-01</span>
            <span className="pill-code pill-on-brand text-xs">MAT-SGC-RYSH-01</span>
          </div>
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold">
          Acciones Correctivas
        </h2>
        <p className="text-sm sm:text-base mt-2 max-w-4xl">
          Ciclo completo de mejora según <FormattedText text="ISO 9001, ap. 10.2" onBrand />: nunca se pasa directo a la corrección sin analizar la{' '}
          <strong>causa raíz</strong>. Los dos hallazgos reales relevados en auditoría se gestionan en fichas
          integrales de 5 bloques y se centralizan en la matriz de seguimiento.
        </p>
      </div>

      {/* Sub-bloque A: Matriz centralizada de hallazgos (MAT-SGC-RYSH-01) */}
      <div className="mb-8 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <ClipboardList className="w-4 h-4" />
            <h3 className="text-lg sm:text-xl font-bold flex flex-wrap items-center gap-2">
              <span>Matriz de Hallazgos</span>
              <span className="pill-code text-xs">MAT-SGC-RYSH-01</span>
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setViewMode('detalle')}
              className={`px-3 py-1.5 text-xs cursor-pointer ${
                viewMode === 'detalle' ? 'btn-green-active' : 'btn-green-soft'
              }`}
            >
              Ver ficha seleccionada
            </button>
            <button
              type="button"
              onClick={() => setViewMode('nuevo')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs cursor-pointer ${
                viewMode === 'nuevo' ? 'btn-green-active' : 'btn-green'
              }`}
            >
              <FilePlus2 className="w-3.5 h-3.5" />
              <span>Registrar nuevo hallazgo</span>
            </button>
          </div>
        </div>

        {/* Tabla de seguimiento con selector de estado en vivo */}
        <div className="overflow-x-auto hairline-all" style={{ backgroundColor: 'var(--bg-surface)' }}>
          <table className="w-full text-xs sm:text-sm text-left border-collapse">
            <thead>
              <tr className="hairline-b" style={{ backgroundColor: 'var(--bg-surface-alt)' }}>
                <th className="py-2.5 px-3 font-bold">Código</th>
                <th className="py-2.5 px-3 font-bold">Tipo</th>
                <th className="py-2.5 px-3 font-bold min-w-[230px]">Descripción breve</th>
                <th className="py-2.5 px-3 font-bold">Criticidad</th>
                <th className="py-2.5 px-3 font-bold">Fechas clave</th>
                <th className="py-2.5 px-3 font-bold">Estado</th>
                <th className="py-2.5 px-3 font-bold text-right">Ficha</th>
              </tr>
            </thead>
            <tbody>
              {findings.map((f) => {
                const isSelected = viewMode === 'detalle' && f.code === activeFinding?.code;
                const crit = getCritLabel(f.impact * f.probability);
                return (
                  <tr
                    key={f.code}
                    className="hairline-b transition-colors"
                    style={isSelected ? { backgroundColor: 'var(--green-soft)' } : undefined}
                  >
                    <td className="py-2.5 px-3 align-top whitespace-nowrap">
                      <span className="pill-code text-xs">{f.code}</span>
                    </td>
                    <td className="py-2.5 px-3 align-top">{f.type}</td>
                    <td className="py-2.5 px-3 align-top">
                      <div className="font-semibold">{f.brief}</div>
                      <div className="text-xs mt-1" style={{ color: 'var(--ink-muted)' }}>
                        <FormattedText text={f.requirement} />
                      </div>
                    </td>
                    <td className="py-2.5 px-3 align-top whitespace-nowrap">
                      <span className="px-2 py-0.5 text-xs font-bold" style={crit.style}>
                        {crit.text}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-xs align-top whitespace-nowrap">
                      <div>Detectado: {f.detectionDate}</div>
                      <div style={{ color: 'var(--ink-muted)' }}>Verificación: {f.plannedVerificationDate}</div>
                    </td>
                    <td className="py-2.5 px-3 align-top">
                      <select
                        aria-label={`Estado de ${f.code}`}
                        value={f.status}
                        onChange={(e) => onUpdateFindingStatus(f.code, e.target.value)}
                        className="px-2 py-1 text-xs font-bold border cursor-pointer"
                        style={{ ...getStatusStyle(f.status), borderColor: 'var(--border-strong)' }}
                      >
                        {FINDING_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-2.5 px-3 text-right align-top">
                      <button
                        type="button"
                        onClick={() => {
                          onSelectFinding(f.code);
                          setViewMode('detalle');
                        }}
                        className={`px-2.5 py-1 text-xs cursor-pointer ${
                          isSelected ? 'btn-green-active' : 'btn-green-soft'
                        }`}
                      >
                        Inspeccionar
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Sub-bloque B: Visor detallado de los 5 bloques de la ficha seleccionada O formulario de alta */}
      {viewMode === 'detalle' && activeFinding && (
        <div className="p-5 sm:p-6 hairline-all space-y-6" style={{ backgroundColor: 'var(--bg-surface)' }}>
          {/* Cabecera del caso seleccionado */}
          <div className="flex flex-wrap items-start justify-between gap-4 pb-4 hairline-b">
            <div>
              <div className="text-xs font-bold uppercase flex flex-wrap items-center gap-1.5" style={{ color: 'var(--ink-muted)' }}>
                <span>Ficha</span>
                <span className="pill-code">{activeFinding.code}</span>
                <span className="pill-code">REG-SGC-HALL-01</span>
              </div>
              <h3 className="text-2xl font-bold mt-1">{activeFinding.brief}</h3>
              <p className="text-xs sm:text-sm mt-1 flex flex-wrap items-center gap-x-4 gap-y-1" style={{ color: 'var(--ink-secondary)' }}>
                <span><strong>Requisito:</strong> <FormattedText text={activeFinding.requirement} /></span>
                <span><strong>Área:</strong> {activeFinding.area}</span>
              </p>
            </div>
            <div className="flex flex-wrap gap-2 items-center">
              <span className="px-2.5 py-1 text-xs font-bold" style={getStatusStyle(activeFinding.status)}>
                Estado: {activeFinding.status}
              </span>
              <span className="px-2.5 py-1 text-xs font-bold" style={getCritLabel(activeFinding.impact * activeFinding.probability).style}>
                I({activeFinding.impact}) × P({activeFinding.probability}) = {activeFinding.impact * activeFinding.probability}
              </span>
            </div>
          </div>

          {/* Bloques 1 y 2: Identificación, Corrección Inmediata y Análisis de Causa Raíz (5 Porqués) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider mb-1">1. Descripción y evidencia</h4>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>{activeFinding.description}</p>
                <p className="text-xs mt-1.5" style={{ color: 'var(--ink-muted)' }}>
                  <strong>Evidencia:</strong> {activeFinding.evidence}
                </p>
              </div>

              <div className="pt-3 hairline-t">
                <h4 className="text-sm font-bold uppercase tracking-wider mb-1">2a. Corrección inmediata</h4>
                <p className="text-sm" style={{ color: 'var(--ink-secondary)' }}>{activeFinding.immediateAction}</p>
                <p className="text-xs mt-1 flex flex-wrap gap-x-4 gap-y-1" style={{ color: 'var(--ink-muted)' }}>
                  <span><strong>Responsable:</strong> {activeFinding.immediateResponsible}</span>
                  <span><strong>Fecha prevista:</strong> {activeFinding.immediateDate}</span>
                </p>
              </div>
            </div>

            <div className="space-y-3 lg:pl-8 lg:border-l" style={{ borderColor: 'var(--border-hairline)' }}>
              <h4 className="text-sm font-bold uppercase tracking-wider">
                2b. Causa raíz ({activeFinding.rcaMethod})
              </h4>
              <ol className="space-y-1.5 text-xs sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
                {activeFinding.rcaSteps.map((step, idx) => (
                  <li key={idx} className="pl-2 border-l-2" style={{ borderColor: 'var(--green-border)' }}>
                    {step}
                  </li>
                ))}
              </ol>
              <div className="p-3 border" style={{ backgroundColor: 'var(--green-soft)', borderColor: 'var(--green-border)' }}>
                <p className="text-xs font-bold uppercase">Causa raíz identificada</p>
                <p className="text-sm font-semibold mt-0.5">{activeFinding.rootCause}</p>
              </div>
              <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                <strong>Extensión potencial:</strong> <FormattedText text={activeFinding.similarProcesses} />
              </p>
            </div>
          </div>

          {/* Bloque 3: Tabla del Plan de Acción Correctiva */}
          <div className="pt-4 hairline-t space-y-2">
            <h4 className="text-sm font-bold uppercase tracking-wider">3. Plan de acción</h4>
            <div className="overflow-x-auto">
              <table className="w-full text-xs sm:text-sm text-left border-collapse">
                <thead>
                  <tr className="hairline-b" style={{ backgroundColor: 'var(--bg-surface-alt)' }}>
                    <th className="py-2 px-3 font-bold">Acción</th>
                    <th className="py-2 px-3 font-bold">Responsable</th>
                    <th className="py-2 px-3 font-bold">Fecha límite</th>
                    <th className="py-2 px-3 font-bold">Evidencia esperada</th>
                    <th className="py-2 px-3 font-bold">Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {activeFinding.actionPlan.map((act, idx) => (
                    <tr key={idx} className="hairline-b">
                      <td className="py-2 px-3 font-medium"><FormattedText text={act.action} /></td>
                      <td className="py-2 px-3">{act.resp}</td>
                      <td className="py-2 px-3 font-mono whitespace-nowrap">{act.due}</td>
                      <td className="py-2 px-3" style={{ color: 'var(--ink-secondary)' }}>{act.evidence}</td>
                      <td className="py-2 px-3 font-semibold">{act.state}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Bloques 4 y 5: Verificación de eficacia, actualización de riesgos y payload JSON */}
          <div className="pt-4 hairline-t grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 space-y-2 text-sm">
              <h4 className="text-sm font-bold uppercase tracking-wider">4 y 5. Verificación y cambios al SGC</h4>
              <p style={{ color: 'var(--ink-secondary)' }}>
                <strong>Criterio:</strong> {activeFinding.verificationMethod}
              </p>
              <p className="text-xs flex flex-wrap gap-x-4 gap-y-1" style={{ color: 'var(--ink-muted)' }}>
                <span><strong>Verificador:</strong> {activeFinding.verificationResponsible}</span>
                <span><strong>Fecha prevista:</strong> {activeFinding.plannedVerificationDate}</span>
                <span><strong>Eficacia:</strong> {activeFinding.efficacy}</span>
              </p>
              <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                <strong>Cambios al SGC:</strong> <FormattedText text={activeFinding.sgcChanges} />
              </p>
            </div>

            {/* Vista previa JSON preparada para la futura API REST */}
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: 'var(--ink-muted)' }}>
                Contrato JSON para futura API
              </p>
              <pre
                className="p-3 text-xs font-mono overflow-x-auto border"
                style={{ backgroundColor: 'var(--code-bg)', color: 'var(--code-ink)', borderColor: 'var(--border-strong)' }}
              >
                {JSON.stringify(apiPreviewPayload, null, 2)}
              </pre>
            </div>
          </div>
        </div>
      )}

      {/* Formulario interactivo para dar de alta un nuevo hallazgo en vivo */}
      {viewMode === 'nuevo' && (
        <form
          onSubmit={handleSubmit}
          className="p-5 sm:p-6 hairline-all space-y-5"
          style={{ backgroundColor: 'var(--bg-surface)' }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 hairline-b">
            <h3 className="text-xl font-bold">Registrar nuevo hallazgo</h3>
            {draftFromAudit && (
              <span className="px-2 py-0.5 text-xs font-bold inline-flex flex-wrap items-center gap-1.5" style={{ backgroundColor: 'var(--green-soft)' }}>
                <FormattedText text={`Precargado desde LV-SGC-AUDMH-01 ítem #${draftFromAudit.n}`} />
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
            <div>
              <label className="block text-xs font-bold uppercase mb-1">Código *</label>
              <input
                type="text"
                required
                value={formState.code}
                onChange={(e) => setFormState({ ...formState, code: e.target.value })}
                className="w-full px-2.5 py-1.5 border"
                style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg-page)' }}
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase mb-1">Tipo</label>
              <select
                value={formState.type}
                onChange={(e) => setFormState({ ...formState, type: e.target.value })}
                className="w-full px-2.5 py-1.5 border"
                style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg-page)' }}
              >
                <option value="No conformidad">No conformidad</option>
                <option value="Observación">Observación</option>
                <option value="Oportunidad de mejora">Oportunidad de mejora</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase mb-1">Impacto (1–3)</label>
              <select
                value={formState.impact}
                onChange={(e) => setFormState({ ...formState, impact: Number(e.target.value) })}
                className="w-full px-2.5 py-1.5 border"
                style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg-page)' }}
              >
                <option value={1}>1 - Bajo</option>
                <option value={2}>2 - Medio</option>
                <option value={3}>3 - Alto</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase mb-1">Probabilidad (1–3)</label>
              <select
                value={formState.probability}
                onChange={(e) => setFormState({ ...formState, probability: Number(e.target.value) })}
                className="w-full px-2.5 py-1.5 border"
                style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg-page)' }}
              >
                <option value={1}>1 - Baja</option>
                <option value={2}>2 - Media</option>
                <option value={3}>3 - Alta</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-sm">
            <div>
              <label className="block text-xs font-bold uppercase mb-1">Requisito ISO / Interno *</label>
              <input
                type="text"
                required
                value={formState.requirement}
                onChange={(e) => setFormState({ ...formState, requirement: e.target.value })}
                className="w-full px-2.5 py-1.5 border"
                style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg-page)' }}
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase mb-1">Título breve en matriz *</label>
              <input
                type="text"
                required
                placeholder="Ej. Falta verificación periódica de balanza"
                value={formState.brief}
                onChange={(e) => setFormState({ ...formState, brief: e.target.value })}
                className="w-full px-2.5 py-1.5 border"
                style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg-page)' }}
              />
            </div>
            <div className="lg:col-span-2">
              <label className="block text-xs font-bold uppercase mb-1">Descripción detallada y evidencia *</label>
              <textarea
                rows={2}
                required
                value={formState.description}
                onChange={(e) => setFormState({ ...formState, description: e.target.value })}
                className="w-full px-2.5 py-1.5 border"
                style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg-page)' }}
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase mb-1">Análisis 5 Porqués</label>
              <textarea
                rows={3}
                value={formState.rcaChain}
                onChange={(e) => setFormState({ ...formState, rcaChain: e.target.value })}
                className="w-full px-2.5 py-1.5 border"
                style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg-page)' }}
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase mb-1">Causa raíz y acción correctiva propuesta</label>
              <textarea
                rows={3}
                placeholder="Causa raíz identificada y acción para eliminarla..."
                value={formState.rootCause}
                onChange={(e) => setFormState({ ...formState, rootCause: e.target.value, actionText: e.target.value })}
                className="w-full px-2.5 py-1.5 border"
                style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg-page)' }}
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <button type="submit" className="btn-green px-4 py-2 text-sm cursor-pointer inline-flex items-center gap-2">
              <span>Agregar a Matriz</span>
              <span className="pill-code pill-on-brand text-xs">MAT-SGC-RYSH-01</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onClearDraft();
                setViewMode('detalle');
              }}
              className="btn-green-soft px-4 py-2 text-sm cursor-pointer"
            >
              Cancelar
            </button>
          </div>
        </form>
      )}
    </section>
  );
}
