import { useState } from 'react';
import { ArrowUpRight, Calculator, CheckCircle2, Cog, GitBranch, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { PROCESS_HEADER, PROCESS_STAGES, PROCESS_SUBPROCESS } from '../data/processData.js';
import { FormattedText } from './InlineBadges.jsx';

export default function ProcessSection({ onOpenSupport }) {
  // Etapa activa del flujo SVG de 7 pasos
  const [selectedStep, setSelectedStep] = useState(4);
  // Pestaña activa de herramientas interactivas para desaturar el scroll vertical
  const [toolTab, setToolTab] = useState('simulador');
  // Estado para la calculadora de dosificación 50 / 30 / 20
  const [batchKg, setBatchKg] = useState(200);
  // Estados para el simulador de decisión de calidad y reproceso
  const [wetGrams, setWetGrams] = useState(250);
  const [dryGrams, setDryGrams] = useState(100);
  const [hasHumidity, setHasHumidity] = useState(false);
  const [hasDefects, setHasDefects] = useState(false);

  const activeStage = PROCESS_STAGES.find((s) => s.step === selectedStep) || PROCESS_STAGES[0];

  // Cálculos en vivo para fórmula 50% Kraft / 30% Diario / 20% Revista
  const safeKg = Math.max(0, Number(batchKg) || 0);
  const kraftKg = (safeKg * 0.5).toFixed(1);
  const newsKg = (safeKg * 0.3).toFixed(1);
  const magKg = (safeKg * 0.2).toFixed(1);
  const estimatedUnits = Math.round(safeKg / 0.1);
  const estimatedPallets = (estimatedUnits / 3200).toFixed(2);

  // Lógica del simulador de disposición según PROD-PYM-PMH-01 (Etapas 4 y 6)
  const evaluateInspection = () => {
    if (Number(wetGrams) !== 250) {
      return {
        status: 'warn',
        badge: 'REPROCESO EN ETAPA 2 (PRE-HORNO)',
        detail: `Peso húmedo de ${wetGrams} g ≠ 250 g. Se retira antes del secado para no gastar gas natural y vuelve a cuba de pulpado.`,
      };
    }
    if (hasDefects || Number(dryGrams) < 95 || Number(dryGrams) > 105) {
      return {
        status: 'err',
        badge: 'DESCARTE REUTILIZABLE → ETAPA 2 (PULPADO)',
        detail: `Peso seco (${dryGrams} g, estándar 95–105 g) o integridad fuera de tolerancia. Reingresa a la cuba de pulpado (scrap cero).`,
      };
    }
    if (hasHumidity) {
      return {
        status: 'warn',
        badge: 'REINGRESO A HORNO → ETAPA 5 (SECADO)',
        detail: 'Cumple peso y dimensiones, pero presenta humedad residual. Vuelve al horno junto con otra tanda.',
      };
    }
    return {
      status: 'ok',
      badge: 'CONFORME → PRENSADO, ATADO (100 u) Y PALLET (3.200 u)',
      detail: 'Cumple 250 g húmedo, 30×30 cm y 100 g ± 5 g seco sin defectos. Pasa a prensa, atado y depósito.',
    };
  };

  const simOutcome = evaluateInspection();

  return (
    /* Acto 3 (Pilar Central 01): Proceso y Procedimiento de Producción de Maples de Huevo */
    <section id="proceso" className="py-10 hairline-b">
      {/* Encabezado compacto del Pilar 1 */}
      <div
        className="p-5 sm:p-6 mb-7 border"
        style={{ backgroundColor: 'var(--green-brand)', borderColor: 'var(--brand-border)' }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest">
              <Cog className="w-4 h-4" />
              <span>Pilar 1: Procesos y Procedimientos</span>
            </span>
            <span className="pill-norm pill-on-brand text-[11px] uppercase">Ciclo PHVA: Hacer</span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="pill-code pill-on-brand text-xs">{PROCESS_HEADER.procCode}</span>
            <span className="pill-code pill-on-brand text-xs">{PROCESS_HEADER.prodCode}</span>
          </div>
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold">{PROCESS_HEADER.name}</h2>
        <p className="text-sm mt-2 max-w-4xl" style={{ color: 'var(--ink-primary)' }}>
          7 etapas estandarizadas con fórmula <strong>50/30/20</strong>, dos puntos críticos cuantitativos (
          <strong>250 g húmedo</strong> y <strong>100 g ± 5 g seco</strong>) y reproceso integral hasta pallets de{' '}
          <strong>3.200 unidades</strong>.
        </p>
        <div className="mt-3.5 flex flex-wrap gap-2">
          <a
            href={PROCESS_HEADER.links.bpmnProcess}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-green-soft inline-flex items-center gap-1.5 px-3 py-1 text-xs"
          >
            <span>BPMN Proceso</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <a
            href={PROCESS_HEADER.links.processSheet}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-green-soft inline-flex items-center gap-1.5 px-3 py-1 text-xs"
          >
            <span>Ficha {PROCESS_HEADER.procCode}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <a
            href={PROCESS_HEADER.links.procedure}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-green-soft inline-flex items-center gap-1.5 px-3 py-1 text-xs"
          >
            <span>Procedimiento {PROCESS_HEADER.prodCode}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Sub-bloque A: Diagrama interactivo de las 7 etapas con bucles de reproceso */}
      <div className="mb-8">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h3 className="text-lg font-bold">Flujo de 7 etapas</h3>
          <span className="text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
            Hacé clic en una etapa para ver su estándar operativo
          </span>
        </div>

        <div className="overflow-x-auto pb-2">
          <svg
            viewBox="0 0 1000 245"
            className="w-full min-w-[780px] h-auto select-none"
            role="img"
            aria-label="Flujo de 7 etapas de Producción de Maples de Huevo"
          >
            <defs>
              <marker id="flow-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ink-primary)" />
              </marker>
              <marker id="flow-arrow-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn-ink)" />
              </marker>
              <marker id="flow-arrow-err" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--err-ink)" />
              </marker>
            </defs>

            {[0, 1, 2, 3, 4, 5].map((idx) => {
              const xStart = 12 + idx * 140 + 122;
              const xEnd = 12 + (idx + 1) * 140 - 2;
              return (
                <line
                  key={idx}
                  x1={xStart}
                  y1={60}
                  x2={xEnd}
                  y2={60}
                  stroke="var(--ink-primary)"
                  strokeWidth="1.5"
                  markerEnd="url(#flow-arrow)"
                />
              );
            })}

            <path
              d="M 493 98 L 493 142 L 221 142 L 221 101"
              fill="none"
              stroke="var(--warn-ink)"
              strokeWidth="1.5"
              strokeDasharray="5 3"
              markerEnd="url(#flow-arrow-warn)"
            />
            <text x="357" y="135" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--warn-ink)">
              Peso ≠ 250 g → Reproceso en Cuba (Etapa 2)
            </text>

            <path
              d="M 762 98 L 762 142 L 633 142 L 633 101"
              fill="none"
              stroke="var(--warn-ink)"
              strokeWidth="1.5"
              strokeDasharray="4 3"
              markerEnd="url(#flow-arrow-warn)"
            />
            <text x="698" y="160" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--warn-ink)">
              Humedad → Vuelve a Horno
            </text>

            <path
              d="M 786 98 L 786 205 L 198 205 L 198 101"
              fill="none"
              stroke="var(--err-ink)"
              strokeWidth="1.5"
              markerEnd="url(#flow-arrow-err)"
            />
            <text x="492" y="226" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--err-ink)">
              Falla peso seco (100 g ± 5 g), medida (30×30 cm) o integridad → Vuelve a Pulpado (Etapa 2)
            </text>

            {PROCESS_STAGES.map((stage, idx) => {
              const x = 12 + idx * 140;
              const isSelected = stage.step === selectedStep;
              const fill = isSelected ? 'var(--btn-bg)' : stage.critical ? 'var(--green-soft)' : 'var(--bg-surface)';
              const textColor = isSelected ? 'var(--btn-text)' : 'var(--ink-primary)';
              const subColor = isSelected ? 'var(--btn-text)' : 'var(--ink-muted)';
              const strokeWidth = isSelected ? 2.5 : stage.critical ? 2 : 1.2;
              return (
                <g key={stage.step} onClick={() => setSelectedStep(stage.step)} className="cursor-pointer">
                  <rect
                    x={x}
                    y={22}
                    width={122}
                    height={76}
                    fill={fill}
                    stroke={isSelected ? 'var(--btn-bg)' : 'var(--border-strong)'}
                    strokeWidth={strokeWidth}
                  />
                  <text x={x + 61} y={40} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={textColor}>
                    ETAPA {stage.step} {stage.critical ? '★' : ''}
                  </text>
                  <text x={x + 61} y={57} textAnchor="middle" fontSize="11" fontWeight="600" fill={textColor}>
                    {stage.shortLines[0]}
                  </text>
                  <text x={x + 61} y={71} textAnchor="middle" fontSize="11" fontWeight="600" fill={textColor}>
                    {stage.shortLines[1]}
                  </text>
                  <text x={x + 61} y={88} textAnchor="middle" fontSize="9.5" fill={subColor} opacity={isSelected ? 0.85 : 1}>
                    {stage.critical ? 'Control crítico' : 'Operación'}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Panel de detalle ejecutivo de la etapa seleccionada */}
        <div
          className="mt-3 p-4 sm:p-5 hairline-all grid grid-cols-1 lg:grid-cols-12 gap-5"
          style={{ backgroundColor: 'var(--bg-surface)' }}
        >
          <div className="lg:col-span-7 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="px-2 py-0.5 text-xs font-bold uppercase"
                style={{ backgroundColor: 'var(--green-brand)', color: 'var(--ink-primary)' }}
              >
                Etapa {activeStage.step} de 7
              </span>
              {activeStage.critical && (
                <span
                  className="px-2 py-0.5 text-xs font-bold inline-flex flex-wrap items-center gap-1.5"
                  style={{ backgroundColor: 'var(--warn-bg)', color: 'var(--warn-ink)' }}
                >
                  <FormattedText text={activeStage.controlLabel} />
                </span>
              )}
            </div>
            <h4 className="text-lg sm:text-xl font-bold">{activeStage.title}</h4>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              <FormattedText text={activeStage.description} />
            </p>
            {activeStage.reworkTarget && (
              <p className="text-xs font-semibold pt-1" style={{ color: 'var(--err-ink)' }}>
                ↳ Lazo de control: <FormattedText text={activeStage.reworkTarget} />
              </p>
            )}
          </div>

          <dl className="lg:col-span-5 grid grid-cols-2 gap-3 text-xs sm:text-sm pt-2 lg:pt-0 lg:pl-5 lg:border-l" style={{ borderColor: 'var(--border-hairline)' }}>
            <div>
              <dt className="text-[11px] font-bold uppercase" style={{ color: 'var(--ink-muted)' }}>Responsable</dt>
              <dd className="font-semibold">{activeStage.responsible}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-bold uppercase" style={{ color: 'var(--ink-muted)' }}>Frecuencia</dt>
              <dd>{activeStage.timing}</dd>
            </div>
            <div className="col-span-2">
              <dt className="text-[11px] font-bold uppercase" style={{ color: 'var(--ink-muted)' }}>Medio / Equipo</dt>
              <dd><FormattedText text={activeStage.equipment} /></dd>
            </div>
            <div className="col-span-2">
              <dt className="text-[11px] font-bold uppercase" style={{ color: 'var(--ink-muted)' }}>Criterio de aceptación</dt>
              <dd className="font-semibold">{activeStage.acceptance}</dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Sub-bloque B: Herramientas interactivas unificadas en pestañas para evitar sobrecarga vertical */}
      <div className="py-6 hairline-t hairline-b space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Herramientas interactivas del proceso">
            <button
              type="button"
              role="tab"
              aria-selected={toolTab === 'simulador'}
              onClick={() => setToolTab('simulador')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm cursor-pointer ${
                toolTab === 'simulador' ? 'btn-green-active' : 'btn-green-soft'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Simulador de Control (250 g / 100 g)</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={toolTab === 'calculadora'}
              onClick={() => setToolTab('calculadora')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm cursor-pointer ${
                toolTab === 'calculadora' ? 'btn-green-active' : 'btn-green-soft'
              }`}
            >
              <Calculator className="w-3.5 h-3.5" />
              <span>Calculadora de Mezcla 50/30/20</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={toolTab === 'subproceso'}
              onClick={() => setToolTab('subproceso')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm cursor-pointer ${
                toolTab === 'subproceso' ? 'btn-green-active' : 'btn-green-soft'
              }`}
            >
              <GitBranch className="w-3.5 h-3.5" />
              <span>Subproceso Salidas NC (ap. 8.7)</span>
            </button>
          </div>
        </div>

        {/* Pestaña 1: Simulador interactivo de control en línea y reproceso */}
        {toolTab === 'simulador' && (
          <div className="p-5 hairline-all space-y-4" style={{ backgroundColor: 'var(--bg-surface)' }}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm" style={{ color: 'var(--ink-secondary)' }}>
                Ajustá el peso húmedo (<strong>250 g</strong>) o las condiciones post-horno (<strong>100 g ± 5 g</strong>) para probar la disposición del procedimiento.
              </p>
              <button
                type="button"
                onClick={() => {
                  setWetGrams(250);
                  setDryGrams(100);
                  setHasHumidity(false);
                  setHasDefects(false);
                }}
                className="btn-green-soft inline-flex items-center gap-1 px-2.5 py-1 text-xs cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Estándar</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center text-sm">
              <div>
                <label className="block text-xs font-bold uppercase mb-1" htmlFor="wet-grams">
                  Peso húmedo: <span className="font-mono">{wetGrams} g</span>
                </label>
                <input
                  id="wet-grams"
                  type="range"
                  min="220"
                  max="280"
                  step="5"
                  value={wetGrams}
                  onChange={(e) => setWetGrams(Number(e.target.value))}
                  className="w-full cursor-pointer"
                  style={{ accentColor: 'var(--accent-control)' }}
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase mb-1" htmlFor="dry-grams">
                  Peso seco: <span className="font-mono">{dryGrams} g</span>
                </label>
                <input
                  id="dry-grams"
                  type="range"
                  min="85"
                  max="115"
                  step="1"
                  value={dryGrams}
                  onChange={(e) => setDryGrams(Number(e.target.value))}
                  className="w-full cursor-pointer"
                  style={{ accentColor: 'var(--accent-control)' }}
                />
              </div>

              <label className="flex items-center gap-2 cursor-pointer text-xs sm:text-sm">
                <input
                  type="checkbox"
                  checked={hasHumidity}
                  onChange={(e) => setHasHumidity(e.target.checked)}
                  className="w-4 h-4"
                  style={{ accentColor: 'var(--accent-control)' }}
                />
                <span>Humedad residual</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer text-xs sm:text-sm">
                <input
                  type="checkbox"
                  checked={hasDefects}
                  onChange={(e) => setHasDefects(e.target.checked)}
                  className="w-4 h-4"
                  style={{ accentColor: 'var(--accent-control)' }}
                />
                <span>Agujeros / ≠ 30×30 cm</span>
              </label>
            </div>

            <div
              className="p-3.5 border space-y-1"
              style={{
                backgroundColor:
                  simOutcome.status === 'ok'
                    ? 'var(--ok-bg)'
                    : simOutcome.status === 'warn'
                      ? 'var(--warn-bg)'
                      : 'var(--err-bg)',
                color:
                  simOutcome.status === 'ok'
                    ? 'var(--ok-ink)'
                    : simOutcome.status === 'warn'
                      ? 'var(--warn-ink)'
                      : 'var(--err-ink)',
                borderColor: 'var(--border-strong)',
              }}
            >
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{simOutcome.badge}</span>
              </div>
              <p className="text-sm font-medium">{simOutcome.detail}</p>
            </div>
          </div>
        )}

        {/* Pestaña 2: Calculadora de dosificación 50 / 30 / 20 */}
        {toolTab === 'calculadora' && (
          <div className="p-5 hairline-all space-y-4" style={{ backgroundColor: 'var(--bg-surface)' }}>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <label className="text-xs font-bold uppercase tracking-wider" htmlFor="batch-kg">
                  Peso del bache (kg):
                </label>
                <input
                  id="batch-kg"
                  type="number"
                  min="10"
                  max="10000"
                  value={batchKg}
                  onChange={(e) => setBatchKg(e.target.value)}
                  className="w-28 px-3 py-1.5 text-sm font-bold tabular-nums border"
                  style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-strong)' }}
                />
              </div>
              <p className="text-sm font-semibold" style={{ color: 'var(--ink-primary)' }}>
                Rendimiento (100 g/u):{' '}
                <span className="px-2 py-0.5 font-mono" style={{ backgroundColor: 'var(--green-soft)' }}>
                  ~{estimatedUnits.toLocaleString('es-AR')} maples
                </span>{' '}
                ({estimatedPallets} pallets)
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
              {[
                ['Papel Kraft (merma propia)', '50%', 'Rigidez estructural', `${kraftKg} kg`],
                ['Papel Diario (delgado)', '30%', 'Flexibilidad y peso', `${newsKg} kg`],
                ['Papel Revista (intermedio)', '20%', 'Cohesión de pulpa', `${magKg} kg`],
              ].map(([name, pct, fn, val]) => (
                <div key={name} className="p-3 hairline-all flex items-center justify-between gap-2" style={{ backgroundColor: 'var(--bg-page)' }}>
                  <div>
                    <div className="font-bold text-xs sm:text-sm">{name}</div>
                    <div className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>{pct} ({fn})</div>
                  </div>
                  <div className="font-display text-lg font-bold tabular-nums">{val}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Pestaña 3: Subproceso BPMN de Salidas No Conformes (ISO 9001:2015, ap. 8.7) */}
        {toolTab === 'subproceso' && (
          <div className="p-5 hairline-all space-y-3" style={{ backgroundColor: 'var(--bg-surface)' }}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <h4 className="text-base font-bold">{PROCESS_SUBPROCESS.title}</h4>
                <span className="text-xs"><FormattedText text={PROCESS_SUBPROCESS.isoRef} /></span>
              </div>
              <a
                href={PROCESS_SUBPROCESS.bpmnUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-green-soft inline-flex items-center gap-1.5 px-3 py-1 text-xs"
              >
                <span>Ver BPMN Subproceso (Drive)</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
            <p className="text-sm" style={{ color: 'var(--ink-secondary)' }}>
              {PROCESS_SUBPROCESS.summary}
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
              {PROCESS_SUBPROCESS.routes.map((route) => (
                <li key={route} className="p-3 hairline-all" style={{ backgroundColor: 'var(--bg-page)' }}>
                  {route}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Sub-bloque C: Registros, indicadores y accesos rápidos a respaldos operativos */}
      <div className="pt-5 flex flex-wrap items-center justify-between gap-4">
        <div className="text-xs space-y-1" style={{ color: 'var(--ink-secondary)' }}>
          <p className="flex flex-wrap items-center gap-1.5">
            <strong>Registros:</strong>{' '}
            <FormattedText text={PROCESS_HEADER.records.map((r) => `${r.code} (${r.retention})`).join(', ')} />
          </p>
          <p className="flex flex-wrap items-center gap-1.5">
            <strong>Indicadores:</strong>{' '}
            <FormattedText text={PROCESS_HEADER.kpis.join(', ')} />
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onOpenSupport('objetivos')}
            className="btn-green inline-flex items-center gap-1.5 px-3 py-1.5 text-xs cursor-pointer"
          >
            <span>Simular Indicadores FIIN</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onOpenSupport('rrhh')}
            className="btn-green-soft inline-flex items-center gap-1.5 px-3 py-1.5 text-xs cursor-pointer"
          >
            <span>RRHH y Puestos</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onOpenSupport('proveedores')}
            className="btn-green-soft inline-flex items-center gap-1.5 px-3 py-1.5 text-xs cursor-pointer"
          >
            <span>Proveedores</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onOpenSupport('capacitacion')}
            className="btn-green-soft inline-flex items-center gap-1.5 px-3 py-1.5 text-xs cursor-pointer"
          >
            <span>Capacitación</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
