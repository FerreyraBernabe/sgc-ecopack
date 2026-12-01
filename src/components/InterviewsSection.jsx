import { ArrowUpRight, MessageSquareQuote } from 'lucide-react';
import { INTERVIEWS_SUMMARY } from '../data/tfiData.js';
import { FormattedText } from './InlineBadges.jsx';
import PhvaCycle from './PhvaCycle.jsx';

export default function InterviewsSection({ onOpenSupport, onNavigateSection }) {
  return (
    /* Acto 2: Síntesis de entrevistas con Ecopack S.A. y diagnóstico real del SGC */
    <section id="entrevistas" className="py-12 hairline-b">
      {/* Encabezado de sección con banda verde sutil */}
      <div className="flex flex-wrap items-end justify-between gap-4 pb-6 hairline-b">
        <div>
          <span
            className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold uppercase tracking-wider mb-3 border"
            style={{ backgroundColor: 'var(--green-brand)', color: 'var(--ink-primary)', borderColor: 'var(--brand-border)' }}
          >
            <MessageSquareQuote className="w-3.5 h-3.5" />
            <span>Relevamiento</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold">
            Entrevistas y diagnóstico
          </h2>
        </div>
        <p className="text-sm max-w-md" style={{ color: 'var(--ink-muted)' }}>
          Relevamiento realizado junto a Dirección de Ecopack S.A. (octubre 2026) y lineamientos de cátedra sobre
          auditoría interna.
        </p>
      </div>

      {/* Tres bloques horizontales apilados con separadores finos (sin formato de tarjetas) */}
      <div className="divide-y" style={{ borderColor: 'var(--border-hairline)' }}>
        {INTERVIEWS_SUMMARY.map((block) => (
          <article key={block.id} className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start hairline-b">
            {/* Columna izquierda: eje de la entrevista y cita textual destacada */}
            <div className="lg:col-span-5 space-y-3">
              <p className="text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--ink-muted)' }}>
                {block.tag}
              </p>
              <h3 className="text-xl sm:text-2xl font-bold leading-snug">
                <FormattedText text={block.title} />
              </h3>
              <blockquote
                className="pl-4 py-1 text-sm italic border-l-2"
                style={{ borderColor: 'var(--green-border)', color: 'var(--ink-secondary)' }}
              >
                <FormattedText text={block.quote} />
              </blockquote>
            </div>

            {/* Columna derecha: puntos clave relevados */}
            <div className="lg:col-span-7">
              <ul className="space-y-2.5 text-sm sm:text-base" style={{ color: 'var(--ink-secondary)' }}>
                {block.points.map((point, idx) => (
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
        ))}
      </div>

      {/* Franja inferior: conexión orgánica con los respaldos estratégicos del SGC */}
      <div className="pt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm" style={{ color: 'var(--ink-secondary)' }}>
          <strong>Lo que surge de las entrevistas:</strong> necesidades de partes interesadas, amenazas de insumos/energía y
          riesgos operativos que originan el análisis de contexto y la política de calidad.
        </p>

        {/* Botones verdes para abrir paneles laterales de contexto bajo demanda */}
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
            <span>Riesgos y Oportunidades</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onOpenSupport('politica')}
            className="btn-green-soft inline-flex items-center gap-1.5 px-3 py-1.5 text-xs cursor-pointer"
          >
            <span>Política de la Calidad</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Puente interactivo del Ciclo PHVA conectando Planificar, Hacer, Verificar y Actuar */}
      <PhvaCycle onOpenSupport={onOpenSupport} onNavigateSection={onNavigateSection} />
    </section>
  );
}
