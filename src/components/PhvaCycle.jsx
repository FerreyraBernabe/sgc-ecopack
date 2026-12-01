import { useState } from 'react';
import { ArrowDownRight, ArrowRight, ArrowUpRight, RefreshCw } from 'lucide-react';
import { DOC_CODES as C } from '../data/docCodes.js';
import { FormattedText } from './InlineBadges.jsx';

// Arquitectura transversal del Ciclo PHVA mapeada sobre los 5 actos y respaldos del TFI
const PHVA_PHASES = [
  {
    id: 'P',
    letter: 'P',
    name: 'Planificar',
    english: 'Plan',
    isoRef: 'ISO 9001:2015 (Cap. 4, Cap. 5 y Cap. 6)',
    summary:
      'Establece el contexto real de Ecopack S.A., las necesidades de partes interesadas, el alcance sobre Producción de Maples de Huevo, los riesgos operativos y los objetivos medibles de calidad.',
    deliverables: [
      'Contexto organizacional, Misión, Visión, Valores y Mapa de Procesos (ap. 4.1 y 4.4).',
      'Análisis FODA completo y Partes Interesadas pertinentes (ap. 4.1 y 4.2).',
      `Evaluación de Riesgos y Oportunidades (${C.RISKS}) y Política y Objetivos (${C.OBJECTIVES}).`,
    ],
    stageLinks: [
      { id: 'empresa', label: 'Acto 1: Empresa' },
      { id: 'entrevistas', label: 'Acto 2: Entrevistas' },
    ],
    drawerLinks: [
      { tab: 'mapa', label: 'Mapa de Procesos' },
      { tab: 'foda', label: 'FODA' },
      { tab: 'riesgos', label: 'Riesgos GRIE' },
      { tab: 'objetivos', label: 'Objetivos e Indicadores' },
    ],
  },
  {
    id: 'H',
    letter: 'H',
    name: 'Hacer',
    english: 'Do',
    isoRef: 'ISO 9001:2015 (Cap. 7 y Cap. 8)',
    summary:
      'Estandariza y ejecuta el proceso productivo de maples de huevo bajo parámetros controlados (50/30/20, 250 g húmedo, 100 g ± 5 g seco), respaldado por personal competente y proveedores críticos evaluados.',
    deliverables: [
      `Proceso de 7 etapas y Subproceso de Salidas No Conformes (${C.PROCESS_SHEET} y ${C.PROCEDURE}).`,
      `Dotación, roles y 4 fichas de puesto (${C.JOB_ENPYM}, ${C.JOB_AUXM}, ${C.JOB_OPLIN}, ${C.JOB_RPAUD}).`,
      `Detección de necesidades de capacitación (${C.SURVEY_TRAINING}) y control de proveedores (${C.SUPPLIERS}).`,
    ],
    stageLinks: [{ id: 'proceso', label: 'Acto 3: Proceso Maples' }],
    drawerLinks: [
      { tab: 'rrhh', label: 'RRHH y Puestos' },
      { tab: 'capacitacion', label: 'Capacitación' },
      { tab: 'proveedores', label: 'Proveedores' },
    ],
  },
  {
    id: 'V',
    letter: 'V',
    name: 'Verificar',
    english: 'Check',
    isoRef: 'ISO 9001:2015 (Cap. 9) y ISO 19011:2018',
    summary:
      'Evalúa la conformidad y eficacia real del SGC mediante los 4 indicadores operativos de línea, la satisfacción del cliente y el ciclo anual de auditoría interna sobre las cláusulas 4 a 10.',
    deliverables: [
      `Seguimiento cuantitativo de indicadores (${C.FIIN_CONF}, ${C.FIIN_DISP}, ${C.FIIN_MERMAS}, ${C.FIIN_PROD}) y encuesta ${C.SURVEY_CUSTOMER}.`,
      `Programa Anual 2027 (${C.AUDIT_PROGRAM}) y Plan de Auditoría de 28 actividades (${C.AUDIT_PLAN}).`,
      `Lista de Verificación de 29 preguntas (${C.AUDIT_CHECKLIST}) con derivación directa de hallazgos.`,
    ],
    stageLinks: [{ id: 'auditoria', label: 'Acto 4: Auditoría Interna' }],
    drawerLinks: [
      { tab: 'objetivos', label: 'Simulador de Indicadores' },
      { tab: 'capacitacion', label: 'Satisfacción del Cliente' },
    ],
  },
  {
    id: 'A',
    letter: 'A',
    name: 'Actuar',
    english: 'Act',
    isoRef: 'ISO 9001:2015 (Cap. 10: 10.2 y 10.3)',
    summary:
      'Cierra el ciclo con evidencia objetiva: trata NC desde su causa raíz, mitiga OBS, impulsa OPM y exige Verificación de Eficacia antes de cerrar cada hallazgo y retroalimentar Planificar.',
    deliverables: [
      `Tratamiento diferenciado para NC, OBS y OPM en ficha ${C.FINDINGS_FORM} y matriz ${C.FINDINGS_MATRIX}.`,
      'Verificación de Eficacia obligatoria (método, evidencia objetiva y fecha de seguimiento) como puerta de cierre (ap. 10.2.1 d).',
      `Retroalimentación del ciclo: si es eficaz se cierra y se actualiza ${C.RISKS}; si no es eficaz vuelve a tratamiento.`,
    ],
    stageLinks: [{ id: 'acciones', label: 'Acto 5: Acciones Correctivas' }],
    drawerLinks: [
      { tab: 'riesgos', label: 'Actualizar Riesgos' },
      { tab: 'anexos', label: 'Papeles de Trabajo' },
    ],
  },
];

export default function PhvaCycle({ onOpenSupport, onNavigateSection }) {
  const [activePhaseId, setActivePhaseId] = useState('P');
  const active = PHVA_PHASES.find((p) => p.id === activePhaseId) || PHVA_PHASES[0];

  const jumpToStage = (id) => {
    if (onNavigateSection) {
      onNavigateSection(id);
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    /* Bloque transversal interactivo del Ciclo PHVA (puente narrativo hacia los 3 pilares centrales) */
    <div className="mt-10 pt-8 hairline-t space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <span
            className="inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider border"
            style={{ backgroundColor: 'var(--green-brand)', color: 'var(--ink-primary)', borderColor: 'var(--brand-border)' }}
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Arquitectura del SGC</span>
          </span>
          <h3 className="text-2xl sm:text-3xl font-bold">Ciclo PHVA (Planificar, Hacer, Verificar, Actuar)</h3>
        </div>
        <p className="text-xs sm:text-sm max-w-md" style={{ color: 'var(--ink-muted)' }}>
          Seleccioná cada fase para ver cómo los 5 actos y respaldos de la presentación cierran el ciclo de mejora continua bajo{' '}
          <FormattedText text="ISO 9001:2015" />.
        </p>
      </div>

      {/* Selector horizontal de las 4 fases conectadas secuencialmente */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3" role="tablist" aria-label="Fases del Ciclo PHVA">
        {PHVA_PHASES.map((phase, idx) => {
          const isSelected = phase.id === active.id;
          return (
            <button
              key={phase.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActivePhaseId(phase.id)}
              className={`p-4 text-left border transition-colors cursor-pointer ${
                isSelected ? 'btn-green-active' : 'btn-green-soft'
              }`}
              style={!isSelected ? { backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-strong)' } : undefined}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span
                  className="inline-flex items-center justify-center w-7 h-7 font-display text-sm font-bold border"
                  style={
                    isSelected
                      ? { backgroundColor: 'var(--green-brand)', color: 'var(--ink-primary)', borderColor: 'var(--brand-border)' }
                      : { backgroundColor: 'var(--green-soft)', color: 'var(--ink-primary)', borderColor: 'var(--green-border)' }
                  }
                >
                  {phase.letter}
                </span>
                <span className="text-[11px] font-mono uppercase opacity-80 inline-flex items-center gap-1">
                  <span>{idx + 1}/4</span>
                  {idx < 3 ? <ArrowRight className="w-3 h-3" /> : <RefreshCw className="w-3 h-3" />}
                </span>
              </div>
              <div className="text-base font-bold leading-tight">{phase.name}</div>
              <div className="text-xs mt-0.5 opacity-80">{phase.english}</div>
            </button>
          );
        })}
      </div>

      {/* Panel editorial de detalle de la fase PHVA activa */}
      <div
        className="p-5 sm:p-6 hairline-all grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
        style={{ backgroundColor: 'var(--bg-surface)' }}
      >
        <div className="lg:col-span-7 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="px-2 py-0.5 text-xs font-bold uppercase"
              style={{ backgroundColor: 'var(--green-brand)', color: 'var(--ink-primary)' }}
            >
              Fase {active.letter}: {active.name}
            </span>
            <span className="text-xs"><FormattedText text={active.isoRef} /></span>
          </div>
          <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            {active.summary}
          </p>
          <ul className="space-y-1.5 text-xs sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
            {active.deliverables.map((item, idx) => (
              <li key={idx} className="flex gap-2.5 items-start">
                <span
                  className="mt-1.5 w-1.5 h-1.5 shrink-0"
                  style={{ backgroundColor: 'var(--green-border)' }}
                />
                <span><FormattedText text={item} /></span>
              </li>
            ))}
          </ul>
        </div>

        {/* Accesos directos a actos principales y paneles de respaldo */}
        <div className="lg:col-span-5 space-y-4 lg:pl-6 lg:border-l" style={{ borderColor: 'var(--border-hairline)' }}>
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
              Secciones principales de esta fase
            </p>
            <div className="flex flex-wrap gap-2">
              {active.stageLinks.map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => jumpToStage(st.id)}
                  className="btn-green inline-flex items-center gap-1.5 px-3 py-1.5 text-xs cursor-pointer"
                >
                  <span>{st.label}</span>
                  <ArrowDownRight className="w-3.5 h-3.5" />
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2 pt-3 hairline-t">
            <p className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
              Respaldos y herramientas vinculadas
            </p>
            <div className="flex flex-wrap gap-2">
              {active.drawerLinks.map((dl) => (
                <button
                  key={dl.tab}
                  type="button"
                  onClick={() => onOpenSupport(dl.tab)}
                  className="btn-green-soft inline-flex items-center gap-1.5 px-3 py-1.5 text-xs cursor-pointer"
                >
                  <span>{dl.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
