import { useState } from 'react';
import { ArrowUpRight, Plus, RotateCcw, Trash2, X } from 'lucide-react';
import { DOC_CODES as C, DOC_URLS as U } from '../data/docCodes.js';

const RISK_PROCESSES = [
  'Producción de Maples de Huevo',
  'Dosificación y recortes de papel',
  'Secado térmico (hornos a gas)',
  'Inspección de calidad y trazabilidad',
  'Mantenimiento de maquinaria',
  'Compras y proveedores críticos',
  'Recursos Humanos y competencias',
  'Sistema de Gestión de la Calidad',
  'Dirección y contexto comercial',
];

const RISK_SOURCES = ['Operación planta', 'FODA', 'Partes Int.', 'Auditoría interna', 'Hallazgo SGC'];

const getLevelMeta = (score) => {
  if (score <= 2) {
    return { label: 'Bajo', style: { backgroundColor: 'var(--ok-bg)', color: 'var(--ok-ink)' } };
  }
  if (score <= 4) {
    return { label: 'Medio', style: { backgroundColor: 'var(--warn-bg)', color: 'var(--warn-ink)' } };
  }
  return { label: 'Alto', style: { backgroundColor: 'var(--err-bg)', color: 'var(--err-ink)' } };
};

export default function RisksPanel({ risks, onUpdateRiskScore, onAddRisk, onDeleteRisk, onResetRisks }) {
  const [showForm, setShowForm] = useState(false);
  const [selectedCell, setSelectedCell] = useState(null); // { imp, prob } o null
  const [lastAddedId, setLastAddedId] = useState(null);

  const [form, setForm] = useState({
    kind: 'R',
    title: '',
    process: RISK_PROCESSES[0],
    source: 'Operación planta',
    i: 2,
    p: 2,
    action: '',
  });

  // Contadores en tiempo real por nivel de criticidad
  const summary = {
    total: risks.length,
    high: risks.filter((r) => r.i * r.p >= 6).length,
    mid: risks.filter((r) => {
      const s = r.i * r.p;
      return s >= 3 && s <= 4;
    }).length,
    low: risks.filter((r) => r.i * r.p <= 2).length,
  };

  // Genera próximo código correlativo (R13..., OP6...)
  const nextCode = (() => {
    const prefix = form.kind === 'OP' ? 'OP' : 'R';
    const maxNum = risks.reduce((max, r) => {
      const match = new RegExp(`^${prefix}(\\d+)$`).exec(r.id);
      return match ? Math.max(max, Number(match[1])) : max;
    }, prefix === 'OP' ? 5 : 12);
    return `${prefix}${maxNum + 1}`;
  })();

  const previewScore = Number(form.i) * Number(form.p);
  const previewMeta = getLevelMeta(previewScore);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    const newRisk = {
      id: nextCode,
      source: form.source,
      process: form.process,
      title: form.title.trim(),
      i: Number(form.i),
      p: Number(form.p),
      action: form.action.trim() || 'Definir plan de mitigación y seguimiento en revisión SGC.',
      custom: true,
    };
    onAddRisk(newRisk);
    setLastAddedId(newRisk.id);
    setSelectedCell({ imp: newRisk.i, prob: newRisk.p });
    setForm({
      kind: 'R',
      title: '',
      process: RISK_PROCESSES[0],
      source: 'Operación planta',
      i: 2,
      p: 2,
      action: '',
    });
    setShowForm(false);
  };

  const visibleRisks = selectedCell
    ? risks.filter((r) => r.i === selectedCell.imp && r.p === selectedCell.prob)
    : risks;

  return (
    <div className="space-y-5">
      {/* Encabezado y controles rápidos */}
      <div className="flex flex-wrap items-start justify-between gap-2">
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
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setShowForm((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs cursor-pointer ${
              showForm ? 'btn-green-active' : 'btn-green'
            }`}
          >
            {showForm ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
            <span>{showForm ? 'Cerrar alta' : 'Nuevo riesgo / oportunidad'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              onResetRisks();
              setSelectedCell(null);
              setLastAddedId(null);
            }}
            className="btn-green-soft inline-flex items-center gap-1 px-2.5 py-1 text-xs cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Restaurar GRIE</span>
          </button>
        </div>
      </div>

      {/* Formulario interactivo para dar de alta un nuevo riesgo u oportunidad */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="p-4 hairline-all space-y-3 text-xs"
          style={{ backgroundColor: 'var(--bg-page)' }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="font-bold text-sm" style={{ color: 'var(--ink-primary)' }}>
              Registrar nuevo ítem ({nextCode})
            </div>
            <span className="px-2 py-0.5 font-bold" style={previewMeta.style}>
              Nivel calculado: {previewScore} ({previewMeta.label})
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <label className="space-y-1 block">
              <span className="font-bold block">Tipo</span>
              <select
                value={form.kind}
                onChange={(e) => setForm({ ...form, kind: e.target.value })}
                className="w-full border px-2 py-1.5"
                style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--ink-primary)', borderColor: 'var(--border-strong)' }}
              >
                <option value="R">Riesgo (R)</option>
                <option value="OP">Oportunidad (OP)</option>
              </select>
            </label>

            <label className="space-y-1 block">
              <span className="font-bold block">Proceso asociado</span>
              <select
                value={form.process}
                onChange={(e) => setForm({ ...form, process: e.target.value })}
                className="w-full border px-2 py-1.5"
                style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--ink-primary)', borderColor: 'var(--border-strong)' }}
              >
                {RISK_PROCESSES.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </label>

            <label className="space-y-1 block">
              <span className="font-bold block">Origen</span>
              <select
                value={form.source}
                onChange={(e) => setForm({ ...form, source: e.target.value })}
                className="w-full border px-2 py-1.5"
                style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--ink-primary)', borderColor: 'var(--border-strong)' }}
              >
                {RISK_SOURCES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </label>
          </div>

          <label className="space-y-1 block">
            <span className="font-bold block">Descripción del riesgo / oportunidad *</span>
            <input
              type="text"
              required
              placeholder="Ej. Demora en calibración de balanza electrónica de moldeo"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full border px-2.5 py-1.5"
              style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--ink-primary)', borderColor: 'var(--border-strong)' }}
            />
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <label className="space-y-1 block">
              <span className="font-bold block">Impacto / Severidad (1–3)</span>
              <select
                aria-label="Impacto nuevo riesgo"
                value={form.i}
                onChange={(e) => setForm({ ...form, i: Number(e.target.value) })}
                className="w-full border px-2 py-1.5"
                style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--ink-primary)', borderColor: 'var(--border-strong)' }}
              >
                <option value={1}>1 - Débil / Bajo</option>
                <option value={2}>2 - Medio</option>
                <option value={3}>3 - Fuerte / Alto</option>
              </select>
            </label>

            <label className="space-y-1 block">
              <span className="font-bold block">Probabilidad (1–3)</span>
              <select
                aria-label="Probabilidad nuevo riesgo"
                value={form.p}
                onChange={(e) => setForm({ ...form, p: Number(e.target.value) })}
                className="w-full border px-2 py-1.5"
                style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--ink-primary)', borderColor: 'var(--border-strong)' }}
              >
                <option value={1}>1 - Baja</option>
                <option value={2}>2 - Media</option>
                <option value={3}>3 - Alta</option>
              </select>
            </label>

            <label className="space-y-1 block">
              <span className="font-bold block">Acción planificada</span>
              <input
                type="text"
                placeholder="Medida preventiva o de aprovechamiento..."
                value={form.action}
                onChange={(e) => setForm({ ...form, action: e.target.value })}
                className="w-full border px-2 py-1.5"
                style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--ink-primary)', borderColor: 'var(--border-strong)' }}
              />
            </label>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            <button type="submit" className="btn-green px-3.5 py-1.5 text-xs cursor-pointer">
              Guardar y reflejar en Matriz
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="btn-green-soft px-3 py-1.5 text-xs cursor-pointer"
            >
              Cancelar
            </button>
          </div>
        </form>
      )}

      {/* Resumen de conteos en vivo */}
      <div className="grid grid-cols-4 gap-2 text-center text-xs">
        <div className="p-2 hairline-all" style={{ backgroundColor: 'var(--bg-page)' }}>
          <div className="font-display text-lg font-bold tabular-nums" style={{ color: 'var(--ink-primary)' }}>{summary.total}</div>
          <div style={{ color: 'var(--ink-muted)' }}>Total</div>
        </div>
        <div className="p-2 hairline-all" style={{ backgroundColor: 'var(--err-bg)', color: 'var(--err-ink)' }}>
          <div className="font-display text-lg font-bold tabular-nums">{summary.high}</div>
          <div className="font-semibold">Alto (6–9)</div>
        </div>
        <div className="p-2 hairline-all" style={{ backgroundColor: 'var(--warn-bg)', color: 'var(--warn-ink)' }}>
          <div className="font-display text-lg font-bold tabular-nums">{summary.mid}</div>
          <div className="font-semibold">Medio (3–4)</div>
        </div>
        <div className="p-2 hairline-all" style={{ backgroundColor: 'var(--ok-bg)', color: 'var(--ok-ink)' }}>
          <div className="font-display text-lg font-bold tabular-nums">{summary.low}</div>
          <div className="font-semibold">Bajo (1–2)</div>
        </div>
      </div>

      {/* Mapa de calor 3x3 interactivo (clic en cuadrante filtra la tabla inferior) */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-bold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
            Matriz 3×3 (hacé clic en un cuadrante para filtrar)
          </span>
          {selectedCell && (
            <button
              type="button"
              onClick={() => setSelectedCell(null)}
              className="btn-green-soft px-2 py-0.5 text-[11px] cursor-pointer"
            >
              Quitar filtro (Imp. {selectedCell.imp} × Prob. {selectedCell.prob})
            </button>
          )}
        </div>

        <div className="grid grid-cols-4 gap-1.5 text-xs text-center">
          <div className="flex items-center justify-center text-[11px] font-bold" style={{ color: 'var(--ink-muted)' }}>
            Imp. ↓ / Prob. →
          </div>
          <div className="font-bold py-1.5 hairline-all" style={{ backgroundColor: 'var(--bg-surface-alt)' }}>Prob. 1 (Baja)</div>
          <div className="font-bold py-1.5 hairline-all" style={{ backgroundColor: 'var(--bg-surface-alt)' }}>Prob. 2 (Media)</div>
          <div className="font-bold py-1.5 hairline-all" style={{ backgroundColor: 'var(--bg-surface-alt)' }}>Prob. 3 (Alta)</div>

          {[3, 2, 1].map((imp) => (
            <div key={imp} className="contents">
              <div className="font-bold flex items-center justify-center p-1 hairline-all" style={{ backgroundColor: 'var(--bg-surface-alt)' }}>
                Imp. {imp}
              </div>
              {[1, 2, 3].map((prob) => {
                const val = imp * prob;
                const meta = getLevelMeta(val);
                const cellItems = risks.filter((r) => r.i === imp && r.p === prob);
                const isSelected = selectedCell?.imp === imp && selectedCell?.prob === prob;
                return (
                  <button
                    key={prob}
                    type="button"
                    onClick={() =>
                      setSelectedCell(isSelected ? null : { imp, prob })
                    }
                    className="p-2 min-h-[56px] border flex flex-col items-center justify-center gap-1 cursor-pointer transition-all"
                    style={{
                      backgroundColor: meta.style.backgroundColor,
                      color: meta.style.color,
                      borderColor: isSelected ? 'var(--ink-primary)' : 'var(--border-hairline)',
                      borderWidth: isSelected ? '2px' : '1px',
                    }}
                  >
                    <span className="text-[10px] font-bold opacity-75">
                      {val} ({cellItems.length})
                    </span>
                    <div className="flex flex-wrap gap-1 justify-center font-mono font-bold text-[11px]">
                      {cellItems.length
                        ? cellItems.map((item) => (
                            <span
                              key={item.id}
                              className="px-1 py-0.2"
                              style={
                                item.id === lastAddedId
                                  ? { backgroundColor: 'var(--btn-bg)', color: 'var(--btn-text)' }
                                  : undefined
                              }
                            >
                              {item.id}
                            </span>
                          ))
                        : '—'}
                    </div>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Tabla editable de riesgos y oportunidades */}
      <div className="overflow-x-auto">
        <table className="w-full text-xs text-left border-collapse">
          <thead>
            <tr className="hairline-b" style={{ backgroundColor: 'var(--bg-surface-alt)' }}>
              <th className="py-2 px-2">ID</th>
              <th className="py-2 px-2">Riesgo / Oportunidad</th>
              <th className="py-2 px-1">I</th>
              <th className="py-2 px-1">P</th>
              <th className="py-2 px-2">Nivel</th>
              <th className="py-2 px-1" />
            </tr>
          </thead>
          <tbody>
            {visibleRisks.map((r) => {
              const score = r.i * r.p;
              const meta = getLevelMeta(score);
              return (
                <tr
                  key={r.id}
                  className="hairline-b"
                  style={r.id === lastAddedId ? { backgroundColor: 'var(--green-soft)' } : undefined}
                >
                  <td className="py-2 px-2 font-mono font-bold align-top whitespace-nowrap">
                    {r.id}
                    {r.custom && (
                      <span className="block text-[10px] font-sans font-semibold" style={{ color: 'var(--ok-ink)' }}>
                        Nuevo
                      </span>
                    )}
                  </td>
                  <td className="py-2 px-2 align-top">
                    <strong style={{ color: 'var(--ink-primary)' }}>{r.title}</strong>
                    <div className="text-[11px] mt-0.5" style={{ color: 'var(--ink-muted)' }}>
                      {r.process ? `${r.process} | ` : ''}{r.source}: {r.action}
                    </div>
                  </td>
                  <td className="py-2 px-1 align-top">
                    <select
                      aria-label={`Impacto ${r.id}`}
                      value={r.i}
                      onChange={(e) => onUpdateRiskScore(r.id, 'i', Number(e.target.value))}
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
                      onChange={(e) => onUpdateRiskScore(r.id, 'p', Number(e.target.value))}
                      className="border px-1 py-0.5"
                      style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--ink-primary)', borderColor: 'var(--border-strong)' }}
                    >
                      <option value={1}>1</option>
                      <option value={2}>2</option>
                      <option value={3}>3</option>
                    </select>
                  </td>
                  <td className="py-2 px-2 font-bold tabular-nums align-top whitespace-nowrap">
                    <span className="px-1.5 py-0.5" style={meta.style}>
                      {score} ({meta.label})
                    </span>
                  </td>
                  <td className="py-2 px-1 align-top text-right">
                    {r.custom && (
                      <button
                        type="button"
                        onClick={() => onDeleteRisk(r.id)}
                        aria-label={`Eliminar ${r.id}`}
                        className="btn-green-soft p-1 cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
