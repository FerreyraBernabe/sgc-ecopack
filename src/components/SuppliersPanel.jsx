import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CRITICAL_SUPPLIERS, SIMULATED_SUPPLIERS, SUPPLIER_METHOD } from '../data/tfiData.js';
import { FormattedText } from './InlineBadges.jsx';

// Calcula puntaje y decisión según PROD-COM-SYEP-01 v01 (4.1.1 Alta / 4.1.3 Evaluación anual)
function evaluateSupplier(type, scores) {
  const applicable = Object.values(scores)
    .filter((v) => v !== 'NA' && v !== '' && v != null)
    .map(Number)
    .filter(Number.isFinite);

  if (!applicable.length) {
    return { valid: false, message: 'Debe existir al menos un criterio aplicable.' };
  }

  if (type === 'alta') {
    const maxCount = applicable.filter((v) => v === 10).length;
    const exact = (maxCount / applicable.length) * 100;
    const approved = exact >= 75;
    return {
      valid: true,
      maxCount,
      applicable: applicable.length,
      exact,
      score: Math.round(exact),
      decision: approved ? 'Alta aprobada' : 'Alta no aprobada',
      tone: approved ? 'ok' : 'err',
    };
  }

  const sum = applicable.reduce((acc, v) => acc + v, 0);
  const max = applicable.length * 10;
  const exact = (sum / max) * 100;
  const score = Math.round(exact);
  const decision = score >= 67 ? 'Aprobado' : score >= 36 ? 'Condicional' : 'Desaprobado';
  const tone = score >= 67 ? 'ok' : score >= 36 ? 'warn' : 'err';
  return { valid: true, sum, max, applicable: applicable.length, exact, score, decision, tone };
}

export default function SuppliersPanel() {
  const [provTab, setProvTab] = useState('simulados');
  const [selectedPresetId, setSelectedPresetId] = useState(null);

  // Estado del simulador de Alta Inicial (escala 1–10 + N/A con fundamento)
  const [altaScores, setAltaScores] = useState({ cal: '10', pre: '10', mar: '10', amb: '10' });
  const [altaReasons, setAltaReasons] = useState({ cal: '', pre: '', mar: '', amb: '' });

  // Estado del simulador de Evaluación Anual (1 / 5 / 10 / N/A + pregunta condicional de reclamos)
  const [hadComplaints, setHadComplaints] = useState('No');
  const [evalScores, setEvalScores] = useState({ ent: '10', cal: '10', rec: 'NA', amb: '10', asi: 'NA' });
  const [evalReasons, setEvalReasons] = useState({
    ent: '',
    cal: '',
    rec: 'Sin reclamos en el período evaluado.',
    amb: '',
    asi: 'No se requirió asistencia técnica.',
  });

  const loadPresetIntoSimulator = (sup) => {
    setSelectedPresetId(sup.id);
    if (sup.evalType === 'alta') {
      setAltaScores({ cal: '10', pre: '10', mar: '10', amb: '10', ...sup.scores });
      setAltaReasons({ cal: '', pre: '', mar: '', amb: '', ...sup.naReasons });
      setProvTab('alta');
    } else {
      setHadComplaints(sup.complaints || 'No');
      setEvalScores({ ent: '10', cal: '10', rec: 'NA', amb: '10', asi: 'NA', ...sup.scores });
      setEvalReasons({ ent: '', cal: '', rec: '', amb: '', asi: '', ...sup.naReasons });
      setProvTab('eval');
    }
  };

  const handleComplaintsChange = (nextVal) => {
    setHadComplaints(nextVal);
    if (nextVal === 'No') {
      setEvalScores((prev) => ({ ...prev, rec: 'NA' }));
      setEvalReasons((prev) => ({ ...prev, rec: prev.rec || 'Sin reclamos en el período.' }));
    } else if (evalScores.rec === 'NA') {
      setEvalScores((prev) => ({ ...prev, rec: '10' }));
    }
  };

  const altaResult = evaluateSupplier('alta', altaScores);
  const evalResult = evaluateSupplier('eval', evalScores);
  const activePreset = SIMULATED_SUPPLIERS.find((s) => s.id === selectedPresetId);

  const toneStyle = (tone) => {
    if (tone === 'ok') return { backgroundColor: 'var(--ok-bg)', color: 'var(--ok-ink)' };
    if (tone === 'warn') return { backgroundColor: 'var(--warn-bg)', color: 'var(--warn-ink)' };
    return { backgroundColor: 'var(--err-bg)', color: 'var(--err-ink)' };
  };

  return (
    <div className="space-y-6">
      {/* Cabecera y enlace oficial al procedimiento */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h4 className="text-lg font-bold">Proveedores Críticos</h4>
          <p className="text-xs mt-1 flex flex-wrap items-center gap-1.5" style={{ color: 'var(--ink-muted)' }}>
            <FormattedText text={`ISO 9001:2015 (Cap. 8: 8.4) y ${SUPPLIER_METHOD.code}`} />
            <span>{SUPPLIER_METHOD.version}</span>
          </p>
        </div>
        <a
          href={SUPPLIER_METHOD.docUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-green-soft inline-flex items-center gap-1.5 px-2.5 py-1 text-xs"
        >
          <span>Ver procedimiento</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Tabla compacta de suministros críticos y planes de contingencia */}
      <div className="overflow-x-auto">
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

      {/* Selector de sub-vistas del módulo de proveedores */}
      <div className="p-4 hairline-all space-y-4" style={{ backgroundColor: 'var(--bg-page)' }}>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setProvTab('simulados')}
            className={`px-3 py-1 text-xs cursor-pointer ${provTab === 'simulados' ? 'btn-green-active' : 'btn-green-soft'}`}
          >
            8 Críticos (Simulación 2026)
          </button>
          <button
            type="button"
            onClick={() => setProvTab('alta')}
            className={`px-3 py-1 text-xs cursor-pointer ${provTab === 'alta' ? 'btn-green-active' : 'btn-green-soft'}`}
          >
            Simulador Alta (4.1.1)
          </button>
          <button
            type="button"
            onClick={() => setProvTab('eval')}
            className={`px-3 py-1 text-xs cursor-pointer ${provTab === 'eval' ? 'btn-green-active' : 'btn-green-soft'}`}
          >
            Evaluación Anual (4.1.3)
          </button>
        </div>

        {/* Vista 1: Los 8 proveedores críticos precargados con su evaluación simulada */}
        {provTab === 'simulados' && (
          <div className="space-y-3">
            <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
              <strong>Simulación académica (noviembre 2026):</strong> casos de demostración para aplicar los criterios de{' '}
              <FormattedText text={SUPPLIER_METHOD.code} />. Hacé clic en <em>Cargar en simulador</em> para editar sus puntajes en vivo.
            </p>
            <div className="divide-y" style={{ borderColor: 'var(--border-hairline)' }}>
              {SIMULATED_SUPPLIERS.map((sup) => {
                const res = evaluateSupplier(sup.evalType, sup.scores);
                return (
                  <div key={sup.id} className="py-3 space-y-1.5 hairline-b">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="font-mono text-[11px] font-bold mr-1.5" style={{ color: 'var(--ink-muted)' }}>{sup.id}</span>
                        <strong className="text-sm" style={{ color: 'var(--ink-primary)' }}>{sup.name}</strong>
                        {sup.monopoly && (
                          <span className="ml-2 px-1.5 py-0.5 text-[10px] font-bold uppercase" style={{ backgroundColor: 'var(--bg-surface-alt)', color: 'var(--ink-muted)' }}>
                            Servicio público
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 text-[11px] font-bold tabular-nums" style={toneStyle(res.tone)}>
                          {res.decision} ({res.score}%)
                        </span>
                        <button
                          type="button"
                          onClick={() => loadPresetIntoSimulator(sup)}
                          className="btn-green-soft px-2 py-0.5 text-[11px] cursor-pointer"
                        >
                          Cargar en simulador
                        </button>
                      </div>
                    </div>
                    <p className="text-xs" style={{ color: 'var(--ink-secondary)' }}>
                      <strong>Suministro:</strong> {sup.supply} ({sup.evalType === 'alta' ? 'Selección inicial' : 'Evaluación anual'} {sup.date})
                    </p>
                    <p className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                      <strong>Evidencia simulada:</strong> {sup.evidence} <strong>Seguimiento:</strong> {sup.actions}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Vista 2: Simulador Alta de Proveedor Nuevo (escala 1-10 + N/A con fundamento) */}
        {provTab === 'alta' && (
          <div className="space-y-3">
            {activePreset && activePreset.evalType === 'alta' && (
              <p className="text-xs font-semibold" style={{ color: 'var(--ink-primary)' }}>
                Caso cargado: {activePreset.name} (simulación)
              </p>
            )}
            <p className="text-xs">
              Regla <FormattedText text={SUPPLIER_METHOD.code} /> (punto 4.1.1): escala <strong>1 a 10</strong> o <strong>N/A</strong> (excluido con fundamento). Obtiene el alta si al menos el <strong>75%</strong> de los criterios aplicables alcanza 10 puntos.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {SUPPLIER_METHOD.initialCriteria.map((c) => (
                <div key={c.key} className="p-2.5 hairline-all space-y-1.5" style={{ backgroundColor: 'var(--bg-surface)' }}>
                  <label className="block space-y-1">
                    <span className="font-bold block">{c.label}</span>
                    <span className="block text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                      1: {c.low} | 10: {c.high}
                    </span>
                    <select
                      value={altaScores[c.key]}
                      onChange={(e) => setAltaScores({ ...altaScores, [c.key]: e.target.value })}
                      className="w-full border px-2 py-1"
                      style={{ backgroundColor: 'var(--bg-page)', color: 'var(--ink-primary)', borderColor: 'var(--border-strong)' }}
                    >
                      {Array.from({ length: 10 }, (_, idx) => String(10 - idx)).map((val) => (
                        <option key={val} value={val}>
                          {val}{val === '10' ? ' - Cumple' : val === '1' ? ' - No cumple' : ''}
                        </option>
                      ))}
                      <option value="NA">N/A - No aplica</option>
                    </select>
                  </label>
                  {altaScores[c.key] === 'NA' && (
                    <input
                      type="text"
                      placeholder="Fundamento obligatorio de N/A..."
                      value={altaReasons[c.key] || ''}
                      onChange={(e) => setAltaReasons({ ...altaReasons, [c.key]: e.target.value })}
                      className="w-full border px-2 py-1 text-[11px]"
                      style={{ backgroundColor: 'var(--bg-page)', color: 'var(--ink-primary)', borderColor: 'var(--border-strong)' }}
                    />
                  )}
                </div>
              ))}
            </div>
            <div
              className="p-3 border text-xs font-bold"
              style={{
                ...(altaResult.valid ? toneStyle(altaResult.tone) : toneStyle('err')),
                borderColor: 'var(--border-strong)',
              }}
            >
              {!altaResult.valid
                ? altaResult.message
                : `${altaResult.decision.toUpperCase()} (${altaResult.maxCount}/${altaResult.applicable} aplicables con 10 pts = ${altaResult.exact.toFixed(1)}%)`}
            </div>
          </div>
        )}

        {/* Vista 3: Simulador Evaluación Anual (5 criterios + pregunta condicional de reclamos) */}
        {provTab === 'eval' && (
          <div className="space-y-3">
            {activePreset && activePreset.evalType === 'eval' && (
              <p className="text-xs font-semibold" style={{ color: 'var(--ink-primary)' }}>
                Caso cargado: {activePreset.name} {activePreset.monopoly ? '(monopolio de servicio público: control de contingencia, sin baja comercial)' : '(simulación)'}
              </p>
            )}
            <p className="text-xs">
              Fórmula <strong>(punto 4.1.3)</strong>: (Suma / Máximo aplicable) × 100 redondeado al entero. Obligatoria de septiembre a diciembre para críticos. Los <strong>N/A</strong> no participan del denominador.
            </p>

            {/* Control condicional de reclamos del período */}
            <div className="flex flex-wrap items-center gap-3 text-xs p-2.5 hairline-all" style={{ backgroundColor: 'var(--bg-surface)' }}>
              <label htmlFor="prov-complaints" className="font-bold">
                ¿Hubo reclamos en el período?
              </label>
              <select
                id="prov-complaints"
                value={hadComplaints}
                onChange={(e) => handleComplaintsChange(e.target.value)}
                className="border px-2 py-1 font-semibold"
                style={{ backgroundColor: 'var(--bg-page)', color: 'var(--ink-primary)', borderColor: 'var(--border-strong)' }}
              >
                <option value="No">No (Respuesta a reclamos = N/A)</option>
                <option value="Sí">Sí (Evaluar Respuesta a reclamos)</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {SUPPLIER_METHOD.annualCriteria.map((c) => {
                const isRecLocked = c.key === 'rec' && hadComplaints === 'No';
                return (
                  <div key={c.key} className="p-2.5 hairline-all space-y-1.5" style={{ backgroundColor: 'var(--bg-surface)' }}>
                    <label className="block space-y-1">
                      <span className="font-bold block">{c.label}</span>
                      <span className="block text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                        10: {c.h10} | 5: {c.h5} | 1: {c.h1}
                      </span>
                      <select
                        value={evalScores[c.key]}
                        disabled={isRecLocked}
                        onChange={(e) => setEvalScores({ ...evalScores, [c.key]: e.target.value })}
                        className="w-full border px-2 py-1 disabled:opacity-70"
                        style={{ backgroundColor: 'var(--bg-page)', color: 'var(--ink-primary)', borderColor: 'var(--border-strong)' }}
                      >
                        <option value="10">10 - Cumplimiento total</option>
                        <option value="5">5 - Cumplimiento parcial</option>
                        <option value="1">1 - Incumplimiento</option>
                        <option value="NA">N/A - No aplica</option>
                      </select>
                    </label>
                    {evalScores[c.key] === 'NA' && (
                      <input
                        type="text"
                        placeholder="Fundamento de N/A..."
                        value={evalReasons[c.key] || ''}
                        onChange={(e) => setEvalReasons({ ...evalReasons, [c.key]: e.target.value })}
                        className="w-full border px-2 py-1 text-[11px]"
                        style={{ backgroundColor: 'var(--bg-page)', color: 'var(--ink-primary)', borderColor: 'var(--border-strong)' }}
                      />
                    )}
                  </div>
                );
              })}
            </div>

            <div
              className="p-3 border text-xs font-bold"
              style={{
                ...(evalResult.valid ? toneStyle(evalResult.tone) : toneStyle('err')),
                borderColor: 'var(--border-strong)',
              }}
            >
              {!evalResult.valid
                ? evalResult.message
                : evalResult.decision === 'Aprobado'
                  ? `APROBADO (${evalResult.sum}/${evalResult.max} = ${evalResult.score}%) - Emisión continua de órdenes de compra`
                  : evalResult.decision === 'Condicional'
                    ? `CONDICIONAL (${evalResult.sum}/${evalResult.max} = ${evalResult.score}%) - Plan de mejora (baja tras 2 años consecutivos)`
                    : `DESAPROBADO (${evalResult.sum}/${evalResult.max} = ${evalResult.score}%) - Aviso formal con plazo de 30 días o baja`}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
