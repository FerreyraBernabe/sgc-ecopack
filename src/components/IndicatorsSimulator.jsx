import { useState } from 'react';
import { AlertTriangle, ArrowUpRight, Calculator, RotateCcw } from 'lucide-react';
import { OPERATIONAL_INDICATORS } from '../data/tfiData.js';
import { FormattedText } from './InlineBadges.jsx';

const formatNum = (n) => Number(n).toLocaleString('es-AR', { maximumFractionDigits: 2 });

// Calcula el valor, estado y validación de un indicador operativo (sin redondear para evaluar la meta)
function evaluateIndicator(def, numRaw, denRaw) {
  const n = Number(numRaw);
  const d = Number(denRaw);
  if (numRaw === '' || denRaw === '' || !Number.isFinite(n) || !Number.isFinite(d)) {
    return { pct: null, state: 'invalid', error: 'Completá valores numéricos válidos.' };
  }
  if (n < 0 || d <= 0) {
    return { pct: null, state: 'invalid', error: 'El numerador debe ser ≥ 0 y el denominador > 0.' };
  }
  if (def.subset && n > d) {
    return { pct: null, state: 'invalid', error: 'El numerador no puede superar al denominador.' };
  }
  const pct = (n / d) * 100;
  return { pct, state: pct >= def.target ? 'ok' : 'bad', error: '' };
}

export default function IndicatorsSimulator({ onGoToActions }) {
  const initialValues = Object.fromEntries(
    OPERATIONAL_INDICATORS.map((d) => [d.id, { n: d.defaultNum, d: d.defaultDen }])
  );
  const [values, setValues] = useState(initialValues);
  const [openFormulaId, setOpenFormulaId] = useState(null);

  const evaluated = OPERATIONAL_INDICATORS.map((def) => {
    const pair = values[def.id] || { n: def.defaultNum, d: def.defaultDen };
    return { def, pair, result: evaluateIndicator(def, pair.n, pair.d) };
  });

  const deviations = evaluated.filter((item) => item.result.state === 'bad');

  const updateField = (id, key, val) => {
    setValues((prev) => ({
      ...prev,
      [id]: { ...prev[id], [key]: val },
    }));
  };

  const resetAll = () => setValues(initialValues);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h5 className="text-base font-bold">Simulador de Indicadores Operativos</h5>
          <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
            Modificá los valores de demostración para verificar metas y desvíos en vivo (<FormattedText text="ISO 9001:2015, ap. 9.1" />).
          </p>
        </div>
        <button
          type="button"
          onClick={resetAll}
          className="btn-green-soft inline-flex items-center gap-1.5 px-2.5 py-1 text-xs cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Restablecer valores</span>
        </button>
      </div>

      {/* Alerta dinámica cuando uno o más indicadores entran en desvío */}
      {deviations.length > 0 && (
        <div
          className="p-3.5 border space-y-2"
          style={{ backgroundColor: 'var(--err-bg)', color: 'var(--err-ink)', borderColor: 'var(--err-ink)' }}
          role="status"
        >
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>
              {deviations.length} {deviations.length === 1 ? 'indicador en desvío' : 'indicadores en desvío'}
            </span>
          </div>
          <p className="text-xs">
            {deviations
              .map((x) => `${x.def.name} (${formatNum(x.result.pct)}% vs meta ≥ ${x.def.target}%)`)
              .join(' | ')}
          </p>
          <p className="text-[11px]">
            Un desvío exige analizar causas antes de concluir si corresponde abrir una No Conformidad.
          </p>
          {onGoToActions && (
            <button
              type="button"
              onClick={onGoToActions}
              className="btn-green inline-flex items-center gap-1.5 px-3 py-1 text-xs cursor-pointer"
            >
              <span>Ir a Acciones Correctivas</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      )}

      {/* Grilla de 4 fichas operativas FIIN */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {evaluated.map(({ def, pair, result }) => {
          const isOpen = openFormulaId === def.id;
          const barWidth = result.pct === null ? 0 : Math.max(0, Math.min(100, result.pct));
          const gap = result.pct === null ? null : result.pct - def.target;
          const badgeStyle =
            result.state === 'ok'
              ? { backgroundColor: 'var(--ok-bg)', color: 'var(--ok-ink)' }
              : result.state === 'bad'
                ? { backgroundColor: 'var(--err-bg)', color: 'var(--err-ink)' }
                : { backgroundColor: 'var(--warn-bg)', color: 'var(--warn-ink)' };

          return (
            <article
              key={def.id}
              className="p-4 hairline-all space-y-3"
              style={{ backgroundColor: 'var(--bg-page)' }}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="pill-code text-[11px]">{def.code}</span>
                  <h6 className="text-sm font-bold mt-1" style={{ color: 'var(--ink-primary)' }}>
                    {def.name}
                  </h6>
                  <p className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>{def.frequency}</p>
                </div>
                <span className="px-2 py-0.5 text-[11px] font-bold shrink-0" style={badgeStyle}>
                  {result.state === 'ok' ? 'EN META' : result.state === 'bad' ? 'DESVÍO' : 'REVISAR'}
                </span>
              </div>

              {/* Valor calculado + brecha pp */}
              <div className="flex items-baseline justify-between gap-2">
                <strong
                  className="font-display text-2xl font-bold tabular-nums"
                  style={{ color: result.state === 'bad' ? 'var(--err-ink)' : 'var(--ink-primary)' }}
                >
                  {result.pct === null ? '—' : `${formatNum(result.pct)}%`}
                </strong>
                <span className="text-xs font-semibold tabular-nums" style={{ color: 'var(--ink-muted)' }}>
                  Meta ≥ {def.target}% {gap !== null ? `(${gap >= 0 ? '+' : ''}${formatNum(gap)} pp)` : ''}
                </span>
              </div>

              {/* Barra medidora con marca de meta */}
              <div
                className="relative h-2.5 w-full overflow-hidden border"
                style={{ backgroundColor: 'var(--bg-surface-alt)', borderColor: 'var(--border-hairline)' }}
                role="meter"
                aria-label={`${def.name} porcentaje`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(barWidth)}
              >
                <div
                  className="h-full transition-all duration-150"
                  style={{
                    width: `${barWidth}%`,
                    backgroundColor: result.state === 'bad' ? 'var(--err-ink)' : 'var(--green-border)',
                  }}
                />
                <span
                  title={`Meta ${def.target}%`}
                  className="absolute top-0 bottom-0 w-0.5"
                  style={{ left: `${def.target}%`, backgroundColor: 'var(--ink-primary)' }}
                />
              </div>

              {/* Inputs numerador / denominador */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <label className="space-y-1">
                  <span className="block font-semibold" style={{ color: 'var(--ink-secondary)' }}>
                    {def.numLabel} ({def.numVar})
                  </span>
                  <input
                    type="number"
                    min="0"
                    step={def.step}
                    value={pair.n}
                    onChange={(e) => updateField(def.id, 'n', e.target.value)}
                    className="w-full px-2 py-1 border font-mono tabular-nums"
                    style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--ink-primary)', borderColor: 'var(--border-strong)' }}
                  />
                </label>
                <label className="space-y-1">
                  <span className="block font-semibold" style={{ color: 'var(--ink-secondary)' }}>
                    {def.denLabel} ({def.denVar})
                  </span>
                  <input
                    type="number"
                    min={def.step}
                    step={def.step}
                    value={pair.d}
                    onChange={(e) => updateField(def.id, 'd', e.target.value)}
                    className="w-full px-2 py-1 border font-mono tabular-nums"
                    style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--ink-primary)', borderColor: 'var(--border-strong)' }}
                  />
                </label>
              </div>

              {result.error && (
                <p className="text-[11px] font-semibold" style={{ color: 'var(--err-ink)' }}>
                  {result.error}
                </p>
              )}

              {/* Controles de fórmula y enlace a Drive */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setOpenFormulaId(isOpen ? null : def.id)}
                  className="btn-green-soft inline-flex items-center gap-1 px-2 py-1 text-[11px] cursor-pointer"
                >
                  <Calculator className="w-3 h-3" />
                  <span>{isOpen ? 'Ocultar fórmula' : 'Ver fórmula'}</span>
                </button>
                <a
                  href={def.docUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-bold underline"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  <span>Ficha Drive</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>

              {isOpen && (
                <div
                  className="p-2.5 text-[11px] space-y-1 border"
                  style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-hairline)', color: 'var(--ink-secondary)' }}
                >
                  <p className="font-mono font-bold" style={{ color: 'var(--ink-primary)' }}>
                    ({def.numVar} / {def.denVar}) × 100
                    {result.pct !== null ? ` = (${formatNum(pair.n)} / ${formatNum(pair.d)}) × 100 = ${formatNum(result.pct)}%` : ''}
                  </p>
                  <p><strong>Detalle:</strong> {def.detail}</p>
                  <p><strong>Fuente:</strong> <FormattedText text={def.source} /></p>
                  <p><strong>Ante desvío:</strong> <FormattedText text={def.action} /></p>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
