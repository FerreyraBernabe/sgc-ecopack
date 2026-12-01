import { useState } from 'react';
import { ArrowUpRight, MessageSquareQuote } from 'lucide-react';
import { INTERVIEWS_SUMMARY } from '../data/tfiData.js';
import { FormattedText } from './InlineBadges.jsx';
import PhvaCycle from './PhvaCycle.jsx';

export default function InterviewsSection({ onOpenSupport, onNavigateSection }) {
  // Despliegue progresivo por eje de entrevista para evitar un bloque vertical extenso
  const [activeAxisId, setActiveAxisId] = useState(INTERVIEWS_SUMMARY[0].id);
  const activeBlock = INTERVIEWS_SUMMARY.find((b) => b.id === activeAxisId) || INTERVIEWS_SUMMARY[0];

  return (
    /* Acto 2: Síntesis ejecutiva de entrevistas + puente interactivo del Ciclo PHVA */
    <section id="entrevistas" className="py-10 hairline-b">
      {/* Encabezado conciso de sección */}
      <div className="flex flex-wrap items-end justify-between gap-4 pb-5 hairline-b">
        <div>
          <span
            className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold uppercase tracking-wider mb-2.5 border"
            style={{ backgroundColor: 'var(--green-brand)', color: 'var(--ink-primary)', borderColor: 'var(--brand-border)' }}
          >
            <MessageSquareQuote className="w-3.5 h-3.5" />
            <span>Relevamiento</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold">Entrevistas y diagnóstico</h2>
        </div>
        <p className="text-xs sm:text-sm max-w-md" style={{ color: 'var(--ink-muted)' }}>
          Relevamiento con Dirección de Ecopack S.A. (octubre 2026) y criterios de cátedra sobre auditoría interna.
        </p>
      </div>

      {/* Selector horizontal de los 3 ejes relevados (despliegue progresivo) */}
      <div className="pt-5 flex flex-wrap gap-2" role="tablist" aria-label="Ejes de entrevista">
        {INTERVIEWS_SUMMARY.map((block) => {
          const isSelected = block.id === activeBlock.id;
          return (
            <button
              key={block.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveAxisId(block.id)}
              className={`px-3.5 py-2 text-xs sm:text-sm cursor-pointer ${
                isSelected ? 'btn-green-active' : 'btn-green-soft'
              }`}
            >
              {block.tag}
            </button>
          );
        })}
      </div>

      {/* Panel limpio del eje seleccionado */}
      <article
        className="mt-4 p-5 sm:p-6 hairline-all grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
        style={{ backgroundColor: 'var(--bg-surface)' }}
      >
        <div className="lg:col-span-5 space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--ink-muted)' }}>
            {activeBlock.tag}
          </p>
          <h3 className="text-xl sm:text-2xl font-bold leading-snug">
            <FormattedText text={activeBlock.title} />
          </h3>
          <blockquote
            className="pl-4 py-1 text-sm italic border-l-2"
            style={{ borderColor: 'var(--green-border)', color: 'var(--ink-secondary)' }}
          >
            <FormattedText text={activeBlock.quote} />
          </blockquote>
        </div>

        <div className="lg:col-span-7 lg:pl-6 lg:border-l" style={{ borderColor: 'var(--border-hairline)' }}>
          <ul className="space-y-2.5 text-sm" style={{ color: 'var(--ink-secondary)' }}>
            {activeBlock.points.map((point, idx) => (
              <li key={idx} className="flex gap-3 items-start">
                <span
                  className="mt-2 w-2 h-2 shrink-0"
                  style={{ backgroundColor: 'var(--green-brand)', border: '1px solid var(--border-strong)' }}
                />
                <span><FormattedText text={point} /></span>
              </li>
            ))}
          </ul>
        </div>
      </article>

      {/* Franja compacta: conexión con los respaldos estratégicos del SGC */}
      <div className="pt-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
          <strong>Salidas del diagnóstico:</strong> contexto, partes interesadas, riesgos operativos y política de calidad.
        </p>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onOpenSupport('partes')}
            className="btn-green-soft inline-flex items-center gap-1.5 px-3 py-1.5 text-xs cursor-pointer"
          >
            <span>Partes Interesadas</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onOpenSupport('foda')}
            className="btn-green-soft inline-flex items-center gap-1.5 px-3 py-1.5 text-xs cursor-pointer"
          >
            <span>FODA</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onOpenSupport('riesgos')}
            className="btn-green inline-flex items-center gap-1.5 px-3 py-1.5 text-xs cursor-pointer"
          >
            <span>Matriz de Riesgos</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onOpenSupport('politica')}
            className="btn-green-soft inline-flex items-center gap-1.5 px-3 py-1.5 text-xs cursor-pointer"
          >
            <span>Política de Calidad</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Puente interactivo del Ciclo PHVA conectando Planificar, Hacer, Verificar y Actuar */}
      <PhvaCycle onOpenSupport={onOpenSupport} onNavigateSection={onNavigateSection} />
    </section>
  );
}
