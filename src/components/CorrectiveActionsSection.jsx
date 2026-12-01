import { useEffect, useState } from 'react';
import { ArrowUpRight, ClipboardList, FilePlus2, GitCommitHorizontal, Plus, Sparkles, Trash2 } from 'lucide-react';
import { ACTIONS_DOC_LINKS, DEMO_FINDING_PRESET, FINDING_FLOWS, FINDING_STATUSES } from '../data/actionsData.js';
import { DOC_CODES as C, FINDING_CODE_PREFIX } from '../data/docCodes.js';
import { FormattedText } from './InlineBadges.jsx';

const makeNextCode = (type, existingFindings) => {
  const tag = FINDING_FLOWS[type]?.shortTag || 'NC';
  const count = existingFindings.filter((f) => (FINDING_FLOWS[f.type]?.shortTag || 'NC') === tag).length + 1;
  return `${FINDING_CODE_PREFIX}-${tag}-${String(count).padStart(2, '0')}`;
};

const EMPTY_ACTION = () => ({
  action: '',
  resp: 'Encargado de Producción y Mantenimiento',
  due: '2027-04-15',
});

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

  // Estado controlado del formulario REG-SGC-HALL-01 para altas en vivo (con flujo diferenciado NC / OBS / OPM)
  const [formState, setFormState] = useState(() => ({
    code: makeNextCode('No conformidad', findings),
    detectionDate: '2027-03-16',
    area: 'Producción y mantenimiento',
    owner: 'Encargado de Calidad y SGC',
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
    actions: [EMPTY_ACTION()],
    verificationMethod: 'Revisión documental y observación en línea',
    plannedVerificationDate: '2027-05-05',
    status: 'Pendiente',
  }));

  // Si el usuario deriva un hallazgo desde la Lista de Verificación (Acto 4), abrimos el formulario prellenado
  useEffect(() => {
    if (!draftFromAudit) return;
    const isNC = draftFromAudit.result === 'NC' || draftFromAudit.result === 'No Conforme';
    const nextType = isNC
      ? 'No conformidad'
      : draftFromAudit.result === 'OPM'
        ? 'Oportunidad de mejora'
        : 'Observación';
    setFormState((prev) => ({
      ...prev,
      code: makeNextCode(nextType, findings),
      type: nextType,
      requirement: draftFromAudit.criteria,
      brief: `Desvío en ${draftFromAudit.stage} (ítem #${draftFromAudit.n})`,
      description: `Hallazgo originado en Lista de Verificación ${C.AUDIT_CHECKLIST} (#${draftFromAudit.n} - ${draftFromAudit.stage}): ${draftFromAudit.question}`,
      evidence: draftFromAudit.evidence,
      impact: isNC ? 3 : 2,
      probability: 2,
      status: 'Pendiente',
    }));
    setViewMode('nuevo');
  }, [draftFromAudit, findings]);

  const activeFinding = findings.find((f) => f.code === selectedCode) || findings[0];
  const activeFlow = FINDING_FLOWS[activeFinding?.type] || FINDING_FLOWS['No conformidad'];
  const formFlow = FINDING_FLOWS[formState.type] || FINDING_FLOWS['No conformidad'];

  // Cambia el tipo en el formulario y actualiza código sugerido si mantiene el prefijo estándar
  const handleTypeChange = (nextType) => {
    setFormState((prev) => ({
      ...prev,
      type: nextType,
      code: prev.code.startsWith(`${FINDING_CODE_PREFIX}-`) ? makeNextCode(nextType, findings) : prev.code,
      rcaMethod:
        nextType === 'Oportunidad de mejora'
          ? 'Análisis de viabilidad'
          : nextType === 'Observación'
            ? 'Análisis de causa potencial'
            : '5 porqués',
    }));
  };

  // Carga rápida de ejemplo real de planta (peso húmedo 272 g vs 250 g) para demostración oral
  const handleLoadDemoPreset = () => {
    setFormState((prev) => ({
      ...prev,
      code: makeNextCode(DEMO_FINDING_PRESET.type, findings),
      type: DEMO_FINDING_PRESET.type,
      requirement: DEMO_FINDING_PRESET.requirement,
      brief: DEMO_FINDING_PRESET.brief,
      description: DEMO_FINDING_PRESET.description,
      evidence: DEMO_FINDING_PRESET.evidence,
      impact: DEMO_FINDING_PRESET.impact,
      probability: DEMO_FINDING_PRESET.probability,
      immediateAction: DEMO_FINDING_PRESET.immediateAction,
      rcaMethod: DEMO_FINDING_PRESET.rcaMethod,
      rcaChain: DEMO_FINDING_PRESET.rcaChain,
      rootCause: DEMO_FINDING_PRESET.rootCause,
      actions: DEMO_FINDING_PRESET.actions.map((a) => ({ ...a })),
      verificationMethod: DEMO_FINDING_PRESET.verificationMethod,
      plannedVerificationDate: DEMO_FINDING_PRESET.plannedVerificationDate,
      status: 'En tratamiento',
    }));
  };

  const updateFormAction = (idx, field, value) => {
    setFormState((prev) => ({
      ...prev,
      actions: prev.actions.map((item, i) => (i === idx ? { ...item, [field]: value } : item)),
    }));
  };

  const addFormAction = () => {
    setFormState((prev) => ({ ...prev, actions: [...prev.actions, EMPTY_ACTION()] }));
  };

  const removeFormAction = (idx) => {
    setFormState((prev) => ({
      ...prev,
      actions: prev.actions.length > 1 ? prev.actions.filter((_, i) => i !== idx) : prev.actions,
    }));
  };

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

    const validActions = formState.actions
      .filter((a) => a.action.trim())
      .map((a) => ({
        action: a.action.trim(),
        resp: a.resp.trim() || 'Encargado de Producción y Mantenimiento',
        due: a.due || '2027-04-15',
        actual: '-',
        evidence: 'Registro actualizado y verificación en planta',
        state: 'Planificada',
      }));

    const newItem = {
      code: formState.code.trim(),
      detectionDate: formState.detectionDate,
      area: formState.area,
      owner: formState.owner,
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
      immediateAction:
        formState.immediateAction.trim() ||
        (formState.type === 'Oportunidad de mejora'
          ? 'Relevamiento de situación actual y beneficio esperado en la línea.'
          : 'Contención inicial en puesto de trabajo.'),
      immediateEvidence: 'Registro de contención / análisis inicial.',
      immediateResponsible: validActions[0]?.resp || formState.owner,
      immediateDate: formState.detectionDate,
      rcaMethod: formState.rcaMethod,
      rcaSteps: formState.rcaChain.split('\n').filter(Boolean),
      rootCause:
        formState.rootCause.trim() ||
        (formState.type === 'Oportunidad de mejora'
          ? 'Alternativa viable documentada para mejora del proceso.'
          : 'Causa pendiente de cierre de análisis.'),
      rcaResponsible: formState.owner,
      similarProcesses: 'Evaluar extensión en otras líneas productivas.',
      needsCorrectiveAction: true,
      justification:
        formState.type === 'Oportunidad de mejora'
          ? 'Implementar mejora continua bajo ap. 10.3.'
          : 'Eliminar o mitigar causa para evitar recurrencia.',
      actionPlan: validActions.length
        ? validActions
        : [
            {
              action: 'Implementar medida planificada según ficha',
              resp: formState.owner,
              due: '2027-04-15',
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
      sgcChanges: `Evaluar actualización de matriz ${C.RISKS}.`,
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
          workflow: formFlow.shortTag,
          requirement: formState.requirement,
          criticality: Number(formState.impact) * Number(formState.probability),
          rootCause: formState.rootCause,
          actionsCount: formState.actions.filter((a) => a.action.trim()).length,
          status: formState.status,
          plannedVerificationDate: formState.plannedVerificationDate,
        }
      : {
          code: activeFinding.code,
          type: activeFinding.type,
          workflow: activeFlow.shortTag,
          owner: activeFinding.owner,
          requirement: activeFinding.requirement,
          criticality: activeFinding.impact * activeFinding.probability,
          rootCause: activeFinding.rootCause,
          status: activeFinding.status,
          efficacy: activeFinding.efficacy,
        };

  return (
    /* Acto 5 (Pilar Central 03): Acciones Correctivas y Seguimiento (ISO 9001 ap. 10.2 y 10.3) */
    <section id="acciones" className="py-12 hairline-b">
      {/* Banner superior destacado del Pilar 3 en verde de marca */}
      <div
        className="p-5 sm:p-6 mb-8 border"
        style={{ backgroundColor: 'var(--green-brand)', borderColor: 'var(--brand-border)' }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest">
              <GitCommitHorizontal className="w-4 h-4" />
              <span>Pilar 3: Acciones Correctivas</span>
            </span>
            <span className="pill-norm pill-on-brand text-[11px] uppercase">Ciclo PHVA: Actuar</span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="pill-code pill-on-brand text-xs">{C.FINDINGS_FORM}</span>
            <span className="pill-code pill-on-brand text-xs">{C.FINDINGS_MATRIX}</span>
          </div>
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold">Acciones Correctivas</h2>
        <p className="text-sm sm:text-base mt-2 max-w-4xl">
          Tratamiento diferenciado por tipo de hallazgo según <FormattedText text="ISO 9001, ap. 10.2" onBrand /> y{' '}
          <FormattedText text="ap. 10.3" onBrand />: en una No Conformidad nunca se corrige sin analizar la{' '}
          <strong>causa raíz</strong>; las Observaciones mitigan causas potenciales y las Oportunidades de Mejora evalúan viabilidad e impacto.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <a
            href={ACTIONS_DOC_LINKS.form}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-green-soft inline-flex items-center gap-1.5 px-3 py-1 text-xs"
          >
            <span>Abrir ficha {C.FINDINGS_FORM}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <a
            href={ACTIONS_DOC_LINKS.matrix}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-green-soft inline-flex items-center gap-1.5 px-3 py-1 text-xs"
          >
            <span>Abrir matriz {C.FINDINGS_MATRIX}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Sub-bloque A: Matriz centralizada de hallazgos (MAT-SGC-RYSH-01) */}
      <div className="mb-8 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <ClipboardList className="w-4 h-4" />
            <h3 className="text-lg sm:text-xl font-bold flex flex-wrap items-center gap-2">
              <span>Matriz de Hallazgos</span>
              <span className="pill-code text-xs">{C.FINDINGS_MATRIX}</span>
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
                <th className="py-2.5 px-3 font-bold">Responsable</th>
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
                const flowTag = FINDING_FLOWS[f.type]?.shortTag || 'NC';
                return (
                  <tr
                    key={f.code}
                    className="hairline-b transition-colors"
                    style={isSelected ? { backgroundColor: 'var(--green-soft)' } : undefined}
                  >
                    <td className="py-2.5 px-3 align-top whitespace-nowrap">
                      <span className="pill-code text-xs">{f.code}</span>
                    </td>
                    <td className="py-2.5 px-3 align-top whitespace-nowrap">
                      <span className="font-bold">{flowTag}</span>
                      <div className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>{f.type}</div>
                    </td>
                    <td className="py-2.5 px-3 align-top">
                      <div className="font-semibold">{f.brief}</div>
                      <div className="text-xs mt-1" style={{ color: 'var(--ink-muted)' }}>
                        <FormattedText text={f.requirement} />
                      </div>
                    </td>
                    <td className="py-2.5 px-3 text-xs align-top" style={{ color: 'var(--ink-secondary)' }}>
                      {f.owner || f.rcaResponsible}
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

      {/* Sub-bloque B: Visor detallado adaptado al flujo NC / OBS / OPM */}
      {viewMode === 'detalle' && activeFinding && (
        <div className="p-5 sm:p-6 hairline-all space-y-6" style={{ backgroundColor: 'var(--bg-surface)' }}>
          {/* Cabecera del caso seleccionado */}
          <div className="flex flex-wrap items-start justify-between gap-4 pb-4 hairline-b">
            <div>
              <div className="text-xs font-bold uppercase flex flex-wrap items-center gap-1.5" style={{ color: 'var(--ink-muted)' }}>
                <span>Ficha</span>
                <span className="pill-code">{activeFinding.code}</span>
                <span className="pill-code">{C.FINDINGS_FORM}</span>
                <span className="pill-norm">{activeFlow.isoRef}</span>
              </div>
              <h3 className="text-2xl font-bold mt-1">{activeFinding.brief}</h3>
              <p className="text-xs sm:text-sm mt-1 flex flex-wrap items-center gap-x-4 gap-y-1" style={{ color: 'var(--ink-secondary)' }}>
                <span><strong>Tipo:</strong> {activeFinding.type} ({activeFlow.shortTag})</span>
                <span><strong>Requisito:</strong> <FormattedText text={activeFinding.requirement} /></span>
                <span><strong>Responsable:</strong> {activeFinding.owner || activeFinding.rcaResponsible}</span>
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

          {/* Banda de flujo diferenciado según tipo (NC / OBS / OPM) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 text-xs">
            {activeFlow.steps.map((label, i) => (
              <div
                key={label}
                className="p-2.5 hairline-all flex items-center gap-2"
                style={{ backgroundColor: 'var(--bg-page)' }}
              >
                <span
                  className="w-5 h-5 shrink-0 inline-flex items-center justify-center font-mono font-bold text-[11px]"
                  style={{ backgroundColor: 'var(--green-brand)', color: 'var(--ink-primary)' }}
                >
                  {i + 1}
                </span>
                <span className="font-semibold leading-tight">{label}</span>
              </div>
            ))}
          </div>

          {/* Bloques 1 y 2: Identificación, Contención / Situación y Análisis (5 Porqués / Causa potencial / Viabilidad) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider mb-1">1. Descripción y evidencia</h4>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>{activeFinding.description}</p>
                <p className="text-xs mt-1.5" style={{ color: 'var(--ink-muted)' }}>
                  <strong>Evidencia:</strong> <FormattedText text={activeFinding.evidence} />
                </p>
              </div>

              <div className="pt-3 hairline-t">
                <h4 className="text-sm font-bold uppercase tracking-wider mb-1">{activeFlow.containmentTitle}</h4>
                <p className="text-sm" style={{ color: 'var(--ink-secondary)' }}>{activeFinding.immediateAction}</p>
                <p className="text-xs mt-1 flex flex-wrap gap-x-4 gap-y-1" style={{ color: 'var(--ink-muted)' }}>
                  <span><strong>Responsable:</strong> {activeFinding.immediateResponsible}</span>
                  <span><strong>Fecha prevista:</strong> {activeFinding.immediateDate}</span>
                </p>
              </div>
            </div>

            <div className="space-y-3 lg:pl-8 lg:border-l" style={{ borderColor: 'var(--border-hairline)' }}>
              <h4 className="text-sm font-bold uppercase tracking-wider">
                {activeFlow.analysisTitle} ({activeFinding.rcaMethod})
              </h4>
              <ol className="space-y-1.5 text-xs sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
                {activeFinding.rcaSteps.map((step, idx) => (
                  <li key={idx} className="pl-2 border-l-2" style={{ borderColor: 'var(--green-border)' }}>
                    {step}
                  </li>
                ))}
              </ol>
              <div className="p-3 border" style={{ backgroundColor: 'var(--green-soft)', borderColor: 'var(--green-border)' }}>
                <p className="text-xs font-bold uppercase">{activeFlow.causeBoxLabel}</p>
                <p className="text-sm font-semibold mt-0.5">{activeFinding.rootCause}</p>
              </div>
              <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                <strong>Extensión potencial:</strong> <FormattedText text={activeFinding.similarProcesses} />
              </p>
            </div>
          </div>

          {/* Bloque 3: Tabla del Plan de Acción */}
          <div className="pt-4 hairline-t space-y-2">
            <h4 className="text-sm font-bold uppercase tracking-wider">{activeFlow.actionPlanTitle}</h4>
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
              <h4 className="text-sm font-bold uppercase tracking-wider">{activeFlow.verifyTitle}</h4>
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

      {/* Formulario interactivo adaptado a NC / OBS / OPM con soporte multi-acción */}
      {viewMode === 'nuevo' && (
        <form
          onSubmit={handleSubmit}
          className="p-5 sm:p-6 hairline-all space-y-5"
          style={{ backgroundColor: 'var(--bg-surface)' }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 hairline-b">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-xl font-bold">Registrar nuevo hallazgo</h3>
              <span className="pill-norm text-xs">{formFlow.isoRef}</span>
              {draftFromAudit && (
                <span className="px-2 py-0.5 text-xs font-bold inline-flex flex-wrap items-center gap-1.5" style={{ backgroundColor: 'var(--green-soft)' }}>
                  <FormattedText text={`Precargado desde ${C.AUDIT_CHECKLIST} ítem #${draftFromAudit.n}`} />
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={handleLoadDemoPreset}
              className="btn-green-soft inline-flex items-center gap-1.5 px-3 py-1 text-xs cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Cargar ejemplo: Peso húmedo 272 g</span>
            </button>
          </div>

          {/* Flujo visual del tipo seleccionado */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 text-xs">
            {formFlow.steps.map((step, i) => (
              <div key={step} className="p-2 hairline-all flex items-center gap-2" style={{ backgroundColor: 'var(--bg-page)' }}>
                <span className="font-mono font-bold px-1.5 py-0.5 text-[11px]" style={{ backgroundColor: 'var(--green-soft)' }}>
                  {i + 1}
                </span>
                <span className="font-semibold">{step}</span>
              </div>
            ))}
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
              <label className="block text-xs font-bold uppercase mb-1">Tipo (adapta flujo)</label>
              <select
                value={formState.type}
                onChange={(e) => handleTypeChange(e.target.value)}
                className="w-full px-2.5 py-1.5 border"
                style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg-page)' }}
              >
                <option value="No conformidad">No conformidad (NC)</option>
                <option value="Observación">Observación (OBS)</option>
                <option value="Oportunidad de mejora">Oportunidad de mejora (OPM)</option>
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
            <div className="lg:col-span-2">
              <label className="block text-xs font-bold uppercase mb-1">{formFlow.containmentTitle}</label>
              <input
                type="text"
                placeholder={
                  formState.type === 'Oportunidad de mejora'
                    ? 'Describí la situación actual y el beneficio esperado...'
                    : 'Acción de contención inmediata o preventiva...'
                }
                value={formState.immediateAction}
                onChange={(e) => setFormState({ ...formState, immediateAction: e.target.value })}
                className="w-full px-2.5 py-1.5 border"
                style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg-page)' }}
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase mb-1">
                {formState.type === 'Oportunidad de mejora'
                  ? 'Análisis de viabilidad (recursos, costo, plazo)'
                  : formState.type === 'Observación'
                    ? 'Desarrollo de causa potencial'
                    : 'Análisis 5 Porqués'}
              </label>
              <textarea
                rows={3}
                value={formState.rcaChain}
                onChange={(e) => setFormState({ ...formState, rcaChain: e.target.value })}
                className="w-full px-2.5 py-1.5 border"
                style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg-page)' }}
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase mb-1">{formFlow.causeBoxLabel}</label>
              <textarea
                rows={3}
                placeholder="Síntesis de causa o conclusión de viabilidad..."
                value={formState.rootCause}
                onChange={(e) => setFormState({ ...formState, rootCause: e.target.value })}
                className="w-full px-2.5 py-1.5 border"
                style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg-page)' }}
              />
            </div>
          </div>

          {/* Plan multi-acción dinámico */}
          <div className="space-y-2.5 pt-3 hairline-t">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="text-xs font-bold uppercase">{formFlow.actionPlanTitle}</label>
              <button
                type="button"
                onClick={addFormAction}
                className="btn-green-soft inline-flex items-center gap-1 px-2.5 py-1 text-xs cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Agregar acción</span>
              </button>
            </div>
            {formState.actions.map((act, idx) => (
              <div key={idx} className="grid grid-cols-1 md:grid-cols-12 gap-2 items-center text-xs">
                <input
                  type="text"
                  placeholder={`Acción ${idx + 1}...`}
                  value={act.action}
                  onChange={(e) => updateFormAction(idx, 'action', e.target.value)}
                  className="md:col-span-6 px-2.5 py-1.5 border"
                  style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg-page)' }}
                />
                <input
                  type="text"
                  placeholder="Responsable"
                  value={act.resp}
                  onChange={(e) => updateFormAction(idx, 'resp', e.target.value)}
                  className="md:col-span-3 px-2.5 py-1.5 border"
                  style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg-page)' }}
                />
                <input
                  type="date"
                  value={act.due}
                  onChange={(e) => updateFormAction(idx, 'due', e.target.value)}
                  className="md:col-span-2 px-2 py-1.5 border"
                  style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg-page)' }}
                />
                <div className="md:col-span-1 text-right">
                  {formState.actions.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeFormAction(idx)}
                      aria-label={`Quitar acción ${idx + 1}`}
                      className="btn-green-soft p-1.5 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <button type="submit" className="btn-green px-4 py-2 text-sm cursor-pointer inline-flex items-center gap-2">
              <span>Agregar a Matriz</span>
              <span className="pill-code pill-on-brand text-xs">{C.FINDINGS_MATRIX}</span>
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
