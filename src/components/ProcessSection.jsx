import { useState } from 'react';
import { ArrowUpRight, Calculator, CheckCircle2, Cog, GitBranch, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { PROCESS_HEADER, PROCESS_STAGES, PROCESS_SUBPROCESS } from '../data/processData.js';
import { FormattedText } from './InlineBadges.jsx';

export default function ProcessSection({ onOpenSupport }) {
  // Estado para seleccionar la etapa activa del flujo de 7 pasos
  const [selectedStep, setSelectedStep] = useState(4);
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
  const estimatedUnits = Math.round(safeKg / 0.1); // 100 g seco por maple
  const estimatedPallets = (estimatedUnits / 3200).toFixed(2);

  // Lógica del simulador de disposición según PROD-PYM-PMH-01 (Etapas 4 y 6)
  const evaluateInspection = () => {
    if (Number(wetGrams) !== 250) {
      return {
        status: 'warn',
        badge: 'REPROCESO EN ETAPA 2 (PRE-HORNO)',
        detail: `Peso húmedo de ${wetGrams} g distinto de 250 g. Se retira antes del secado para no gastar gas natural y vuelve a la cuba de pulpado.`,
      };
    }
    if (hasDefects || Number(dryGrams) < 95 || Number(dryGrams) > 105) {
      return {
        status: 'err',
        badge: 'DESCARTE REUTILIZABLE → ETAPA 2 (PULPADO)',
        detail: `Peso seco (${dryGrams} g, rango 95–105 g) o integridad (agujeros/quemaduras/dimensión ≠ 30×30 cm) fuera de estándar. Reingresa como materia prima a la cuba (scrap cero).`,
      };
    }
    if (hasHumidity) {
      return {
        status: 'warn',
        badge: 'REINGRESO A HORNO → ETAPA 5 (SECADO)',
        detail: 'El maple cumple peso y forma, pero presenta humedad residual. Vuelve al horno junto con otra tanda.',
      };
    }
    return {
      status: 'ok',
      badge: 'CONFORME → PRENSADO, ATADO (100 u) Y PALLET (3.200 u)',
      detail: 'Cumple 250 g húmedo, 30×30 cm, 100 g ± 5 g seco y sin defectos. Pasa a prensa, atado con cúter de seguridad y almacenamiento.',
    };
  };

  const simOutcome = evaluateInspection();

  return (
    /* Acto 3 (Pilar Central 01): Proceso y Procedimiento de Producción de Maples de Huevo */
    <section id="proceso" className="py-12 hairline-b">
      {/* Encabezado destacado del Pilar 1 con banner verde */}
      <div
        className="p-5 sm:p-6 mb-8 border"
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
        <p className="text-sm sm:text-base mt-2 max-w-4xl" style={{ color: 'var(--ink-primary)' }}>
          {PROCESS_HEADER.scope}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <a
            href={PROCESS_HEADER.links.bpmnProcess}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-green-soft inline-flex items-center gap-1.5 px-3 py-1 text-xs"
          >
            <span>BPMN Proceso (Drive)</span>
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
      <div className="mb-10">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h3 className="text-lg sm:text-xl font-bold">
            Flujo de 7 etapas
          </h3>
          <span className="text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
            Hacé clic en cualquier etapa para inspeccionar su estándar
          </span>
        </div>

        {/* Esquema SVG horizontal responsivo de las 7 etapas y sus 2 lazos de retorno */}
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

            {/* Flechas principales entre etapas 1 -> 7 */}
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

            {/* Bucle de retorno 1: Etapa 4 (peso ≠ 250g) vuelve a Etapa 2 (Pulpado) */}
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

            {/* Bucle de retorno 2a: Etapa 6 (humedad residual) vuelve a Etapa 5 (Horno) */}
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

            {/* Bucle de retorno 2b: Etapa 6 (peso/dimensión/agujeros) vuelve a Etapa 2 (Pulpado) */}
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

            {/* Nodos de las 7 etapas */}
            {PROCESS_STAGES.map((stage, idx) => {
              const x = 12 + idx * 140;
              const isSelected = stage.step === selectedStep;
              const fill = isSelected ? 'var(--btn-bg)' : stage.critical ? 'var(--green-soft)' : 'var(--bg-surface)';
              const textColor = isSelected ? 'var(--btn-text)' : 'var(--ink-primary)';
              const subColor = isSelected ? 'var(--btn-text)' : 'var(--ink-muted)';
              const strokeWidth = isSelected ? 2.5 : stage.critical ? 2 : 1.2;
              return (
                <g
                  key={stage.step}
                  onClick={() => setSelectedStep(stage.step)}
                  className="cursor-pointer"
                >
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

        {/* Panel de detalle técnico de la etapa seleccionada */}
        <div
          className="mt-4 p-5 hairline-all grid grid-cols-1 lg:grid-cols-12 gap-6"
          style={{ backgroundColor: 'var(--bg-surface)' }}
        >
          {/* Título, descripción y alerta de reproceso de la etapa activa */}
          <div className="lg:col-span-7 space-y-2.5">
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
            <h4 className="text-xl font-bold">{activeStage.title}</h4>
            <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              <FormattedText text={activeStage.description} />
            </p>
            {activeStage.reworkTarget && (
              <p className="text-xs sm:text-sm font-semibold pt-1" style={{ color: 'var(--err-ink)' }}>
                ↳ Lazo de control: <FormattedText text={activeStage.reworkTarget} />
              </p>
            )}
          </div>

          {/* Ficha técnica lateral de la etapa (responsable, equipo, frecuencia y criterio) */}
          <dl className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 text-sm pt-2 lg:pt-0 lg:pl-6 lg:border-l" style={{ borderColor: 'var(--border-hairline)' }}>
            <div>
              <dt className="text-xs font-bold uppercase" style={{ color: 'var(--ink-muted)' }}>Responsable</dt>
              <dd className="font-semibold">{activeStage.responsible}</dd>
            </div>
            <div>
              <dt className="text-xs font-bold uppercase" style={{ color: 'var(--ink-muted)' }}>Medio / Equipo</dt>
              <dd><FormattedText text={activeStage.equipment} /></dd>
            </div>
            <div>
              <dt className="text-xs font-bold uppercase" style={{ color: 'var(--ink-muted)' }}>Frecuencia / Plazo</dt>
              <dd>{activeStage.timing}</dd>
            </div>
            <div>
              <dt className="text-xs font-bold uppercase" style={{ color: 'var(--ink-muted)' }}>Criterio de aceptación</dt>
              <dd className="font-semibold">{activeStage.acceptance}</dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Sub-bloque B: Dos herramientas interactivas en vivo (Calculadora 50/30/20 + Simulador de Inspección) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 py-8 hairline-t hairline-b">
        {/* Herramienta 1: Calculadora de dosificación de bache 50 / 30 / 20 */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Calculator className="w-4 h-4" />
            <h3 className="text-lg font-bold">Calculadora de mezcla (50/30/20)</h3>
          </div>
          <p className="text-sm" style={{ color: 'var(--ink-secondary)' }}>
            Ingresá los kilos totales de papel para preparar un bache y obtené la dosificación exacta y el rendimiento
            estimado en pallets normalizados (<strong>3.200 maples/pallet</strong>).
          </p>

          {/* Input numérico de kilos */}
          <div className="flex flex-wrap items-center gap-4">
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
              className="w-32 px-3 py-1.5 text-sm font-bold tabular-nums border"
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-strong)' }}
            />
          </div>

          {/* Tabla de resultados de dosificación */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="hairline-b" style={{ backgroundColor: 'var(--bg-surface-alt)' }}>
                  <th className="py-2 px-3 font-bold">Componente</th>
                  <th className="py-2 px-3 font-bold">Proporción</th>
                  <th className="py-2 px-3 font-bold">Función técnica</th>
                  <th className="py-2 px-3 font-bold text-right">Cantidad</th>
                </tr>
              </thead>
              <tbody className="divide-y" style={{ borderColor: 'var(--border-hairline)' }}>
                <tr className="hairline-b">
                  <td className="py-2 px-3 font-semibold">Papel Kraft (merma propia)</td>
                  <td className="py-2 px-3 tabular-nums">50%</td>
                  <td className="py-2 px-3 text-xs" style={{ color: 'var(--ink-muted)' }}>Rigidez estructural</td>
                  <td className="py-2 px-3 text-right font-bold tabular-nums">{kraftKg} kg</td>
                </tr>
                <tr className="hairline-b">
                  <td className="py-2 px-3 font-semibold">Papel Diario (delgado)</td>
                  <td className="py-2 px-3 tabular-nums">30%</td>
                  <td className="py-2 px-3 text-xs" style={{ color: 'var(--ink-muted)' }}>Flexibilidad y peso</td>
                  <td className="py-2 px-3 text-right font-bold tabular-nums">{newsKg} kg</td>
                </tr>
                <tr className="hairline-b">
                  <td className="py-2 px-3 font-semibold">Papel Revista (intermedio)</td>
                  <td className="py-2 px-3 tabular-nums">20%</td>
                  <td className="py-2 px-3 text-xs" style={{ color: 'var(--ink-muted)' }}>Cohesión de pulpa</td>
                  <td className="py-2 px-3 text-right font-bold tabular-nums">{magKg} kg</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-sm font-semibold" style={{ color: 'var(--ink-primary)' }}>
            Rendimiento estimado (a 100 g/u seco):{' '}
            <span className="px-2 py-0.5 font-mono" style={{ backgroundColor: 'var(--green-soft)' }}>
              ~{estimatedUnits.toLocaleString('es-AR')} maples
            </span>{' '}
            ({estimatedPallets} pallets de 3.200 u).
          </p>
        </div>

        {/* Herramienta 2: Simulador interactivo de control en línea y reproceso */}
        <div className="space-y-4 lg:pl-8 lg:border-l" style={{ borderColor: 'var(--border-hairline)' }}>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4" />
              <h3 className="text-lg font-bold">Simulador de control de calidad</h3>
            </div>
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

          <p className="text-sm" style={{ color: 'var(--ink-secondary)' }}>
            Probá desviar el peso húmedo (estándar <strong>250 g</strong>) o las condiciones post-horno (
            <strong>100 g ± 5 g</strong>) para ver la decisión operativa del procedimiento.
          </p>

          {/* Controles del simulador */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div>
              <label className="block text-xs font-bold uppercase mb-1" htmlFor="wet-grams">
                Peso húmedo pre-horno: <span className="font-mono">{wetGrams} g</span>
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
                Peso seco post-horno: <span className="font-mono">{dryGrams} g</span>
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

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={hasHumidity}
                onChange={(e) => setHasHumidity(e.target.checked)}
                className="w-4 h-4"
                style={{ accentColor: 'var(--accent-control)' }}
              />
              <span>Presenta humedad residual</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={hasDefects}
                onChange={(e) => setHasDefects(e.target.checked)}
                className="w-4 h-4"
                style={{ accentColor: 'var(--accent-control)' }}
              />
              <span>Agujeros, quemaduras o ≠ 30×30 cm</span>
            </label>
          </div>

          {/* Resultado de disposición en vivo */}
          <div
            className="p-4 border space-y-1.5"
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
      </div>

      {/* Sub-bloque C: Subproceso BPMN de Salidas No Conformes (ISO 9001:2015, ap. 8.7) */}
      <div className="py-6 hairline-b space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <GitBranch className="w-4 h-4" />
            <h3 className="text-base sm:text-lg font-bold">{PROCESS_SUBPROCESS.title}</h3>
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
            <li key={route} className="p-3 hairline-all" style={{ backgroundColor: 'var(--bg-surface)' }}>
              {route}
            </li>
          ))}
        </ul>
      </div>

      {/* Sub-bloque D: Registros, indicadores y acceso a paneles de apoyo del proceso */}
      <div className="pt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="text-xs sm:text-sm space-y-1.5" style={{ color: 'var(--ink-secondary)' }}>
          <p className="flex flex-wrap items-center gap-1.5">
            <strong>Registros del proceso:</strong>{' '}
            <FormattedText text={PROCESS_HEADER.records.map((r) => `${r.code} (${r.retention})`).join(', ')} />
          </p>
          <p className="flex flex-wrap items-center gap-1.5">
            <strong>Indicadores vinculados:</strong>{' '}
            <FormattedText text={PROCESS_HEADER.kpis.join(', ')} />
          </p>
        </div>

        {/* Botones verdes para desplegar respaldos operativos en el panel lateral */}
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
            <span>Capacitación y Satisfacción</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
