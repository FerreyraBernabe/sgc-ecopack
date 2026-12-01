import { ArrowUpRight, ChevronDown, Factory, MapPin } from 'lucide-react';
import { COMPANY_FACTS, COMPANY_MILESTONES, PRESENTATION_META } from '../data/tfiData.js';
import { FormattedText } from './InlineBadges.jsx';

export default function HeroCompany({ onOpenSupport }) {
  return (
    /* Acto 1: Portada ejecutiva y presentación concisa de Ecopack S.A. */
    <section id="empresa" className="pt-8 pb-10 hairline-b">
      {/* Banner superior introductorio con acento verde */}
      <div
        className="px-4 py-2 mb-7 flex flex-wrap items-center justify-between gap-2 border"
        style={{ backgroundColor: 'var(--green-brand)', borderColor: 'var(--brand-border)' }}
      >
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--ink-primary)' }}>
          <Factory className="w-4 h-4" />
          <span>Introducción</span>
        </div>
        <div className="flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--ink-primary)' }}>
          <MapPin className="w-3.5 h-3.5" />
          <span>{PRESENTATION_META.location}</span>
        </div>
      </div>

      {/* Grilla asimétrica de portada: síntesis ejecutiva a la izquierda, cifras clave a la derecha */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Columna izquierda: título principal y puntos clave escaneables */}
        <div className="lg:col-span-7 space-y-4">
          <p className="text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--ink-muted)' }}>
            {PRESENTATION_META.subjectPlaceholder}
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold leading-[1.08]">Ecopack S.A.</h1>
          <p className="text-base sm:text-lg leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            Empresa familiar industrial radicada en <strong>San Pablo (Tucumán)</strong> desde <strong>1984</strong>.
            Fabrica bolsas de papel reciclables y <strong>maples de huevo en pulpa moldeada</strong> valorizando recortes
            propios bajo economía circular.
          </p>

          {/* Franja de foco y alcance del trabajo */}
          <div className="pt-3 hairline-t space-y-1">
            <p className="text-xs font-bold uppercase tracking-wider flex flex-wrap items-center gap-1.5" style={{ color: 'var(--ink-muted)' }}>
              <FormattedText text="Alcance del trabajo ISO 9001:2015" />
            </p>
            <p className="text-sm" style={{ color: 'var(--ink-secondary)' }}>
              Proceso clave: <strong>Producción de Maples de Huevo</strong>, desde dosificación de recortes hasta{' '}
              <strong>almacenamiento en pallets</strong> (sin Ventas ni Entrega; excluye <FormattedText text="ap. 8.3" />).
            </p>
          </div>

          {/* Accesos rápidos bajo demanda a los paneles de contexto */}
          <div className="pt-2 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onOpenSupport('identidad')}
              className="btn-green inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm cursor-pointer"
            >
              <span>Misión, Visión y Valores</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onOpenSupport('legal')}
              className="btn-green-soft inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm cursor-pointer"
            >
              <span>Marco Legal</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onOpenSupport('mapa')}
              className="btn-green-soft inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm cursor-pointer"
            >
              <span>Mapa de Procesos</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Columna derecha: 4 métricas estructurales en grilla compacta 2x2 */}
        <div className="lg:col-span-5">
          <p className="text-xs font-bold uppercase tracking-wider pb-2 hairline-b" style={{ color: 'var(--ink-muted)' }}>
            Datos clave
          </p>
          <dl className="grid grid-cols-2 gap-x-5 gap-y-4 pt-3">
            {COMPANY_FACTS.map((item) => (
              <div key={item.metric} className="pb-3 hairline-b">
                <dt className="font-display text-xl sm:text-2xl font-bold tabular-nums" style={{ color: 'var(--ink-primary)' }}>
                  <FormattedText text={item.metric} />
                </dt>
                <dd className="text-xs mt-1 leading-snug" style={{ color: 'var(--ink-secondary)' }}>
                  <FormattedText text={item.label} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Evolución industrial plegable para no saturar la vista inicial de portada */}
      <details className="mt-7 pt-4 hairline-t group">
        <summary className="cursor-pointer list-none flex items-center justify-between gap-2 text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
          <span>Evolución industrial (1984–Actualidad)</span>
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold">
            <span>Desplegar hitos</span>
            <ChevronDown className="w-3.5 h-3.5 transition-transform group-open:rotate-180" />
          </span>
        </summary>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {COMPANY_MILESTONES.map((m) => (
            <div key={m.year} className="space-y-1">
              <span
                className="inline-block px-2 py-0.5 text-xs font-bold"
                style={{ backgroundColor: 'var(--green-soft)', color: 'var(--ink-primary)' }}
              >
                {m.year}
              </span>
              <p className="text-xs sm:text-sm leading-snug" style={{ color: 'var(--ink-secondary)' }}>
                {m.detail}
              </p>
            </div>
          ))}
        </div>
      </details>
    </section>
  );
}
