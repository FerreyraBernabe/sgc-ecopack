import { ArrowUpRight, Factory, MapPin } from 'lucide-react';
import { COMPANY_FACTS, COMPANY_MILESTONES, PRESENTATION_META } from '../data/tfiData.js';
import { FormattedText } from './InlineBadges.jsx';

export default function HeroCompany({ onOpenSupport }) {
  return (
    /* Acto 1: Portada y presentación breve de Ecopack S.A. */
    <section id="empresa" className="pt-8 pb-12 hairline-b">
      {/* Banner superior introductorio con acento verde */}
      <div
        className="px-4 py-2 mb-8 flex flex-wrap items-center justify-between gap-2 border"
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

      {/* Grilla asimétrica de portada: relato a la izquierda, cifras clave abiertas a la derecha */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Columna izquierda: título principal y descripción concisa de la empresa */}
        <div className="lg:col-span-7 space-y-5">
          <p className="text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--ink-muted)' }}>
            {PRESENTATION_META.subjectPlaceholder}
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold leading-[1.08]">
            Ecopack S.A.
          </h1>
          <p className="text-base sm:text-lg leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            Empresa industrial familiar radicada en <strong>San Pablo (Lules, Tucumán)</strong> desde{' '}
            <strong>1984</strong>. Fabrica bolsas de papel reciclables para los sectores azucarero, alimenticio,
            gastronómico y de carbón, y opera una línea de <strong>pulpa moldeada para maples de huevo</strong> que
            revaloriza los recortes propios bajo un enfoque de economía circular.
          </p>

          {/* Franja de foco y alcance del trabajo */}
          <div className="pt-3 hairline-t space-y-1.5">
            <p className="text-xs font-bold uppercase tracking-wider flex flex-wrap items-center gap-1.5" style={{ color: 'var(--ink-muted)' }}>
              <FormattedText text="Alcance del trabajo ISO 9001:2015" />
            </p>
            <p className="text-sm" style={{ color: 'var(--ink-secondary)' }}>
              El diseño del SGC se centra en el proceso clave de <strong>Producción de Maples de Huevo</strong>, desde
              la dosificación de recortes hasta el <strong>almacenamiento en pallets</strong>.
            </p>
          </div>

          {/* Botones verdes de acceso bajo demanda a los temas de contexto (paneles laterales) */}
          <div className="pt-2 flex flex-wrap gap-2.5">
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
              <span>Leyes, Normas y Regulaciones</span>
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

        {/* Columna derecha: lista abierta de indicadores estructurales sin cajas pesadas */}
        <div className="lg:col-span-5">
          <p className="text-xs font-bold uppercase tracking-wider pb-2 hairline-b" style={{ color: 'var(--ink-muted)' }}>
            Datos clave
          </p>
          <dl className="divide-y" style={{ borderColor: 'var(--border-hairline)' }}>
            {COMPANY_FACTS.map((item) => (
              <div key={item.metric} className="py-3.5 hairline-b">
                <dt className="font-display text-2xl sm:text-3xl font-bold tabular-nums" style={{ color: 'var(--ink-primary)' }}>
                  <FormattedText text={item.metric} />
                </dt>
                <dd className="text-sm mt-0.5" style={{ color: 'var(--ink-secondary)' }}>
                  <FormattedText text={item.label} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Línea evolutiva breve al pie del bloque de empresa */}
      <div className="mt-10 pt-6 hairline-t">
        <p className="text-xs font-bold uppercase tracking-wider mb-4" style={{ color: 'var(--ink-muted)' }}>
          Evolución industrial
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {COMPANY_MILESTONES.map((m) => (
            <div key={m.year} className="space-y-1">
              <span
                className="inline-block px-2 py-0.5 text-xs font-bold"
                style={{ backgroundColor: 'var(--green-soft)', color: 'var(--ink-primary)' }}
              >
                {m.year}
              </span>
              <p className="text-sm leading-snug" style={{ color: 'var(--ink-secondary)' }}>
                {m.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
