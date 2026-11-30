import { ArrowUpRight } from 'lucide-react';
import { PRESENTATION_META } from '../data/tfiData.js';

export default function FooterSection({ onOpenSupport }) {
  return (
    /* Cierre de presentación: Conclusión PHVA (§17) y placeholders de autores y documentos */
    <footer className="pt-12 pb-16 space-y-10">
      {/* Bloque de conclusión ejecutiva (§17) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pb-10 hairline-b">
        <div className="lg:col-span-5 space-y-2">
          <span
            className="inline-block px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider"
            style={{ backgroundColor: 'var(--green-brand)', color: 'var(--ink-primary)' }}
          >
            Cierre · Ciclo PHVA (§17)
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold">Conclusión del Trabajo Final</h2>
        </div>

        <div className="lg:col-span-7 space-y-3 text-sm sm:text-base" style={{ color: 'var(--ink-secondary)' }}>
          <p>
            Abordar la implementación de <strong>ISO 9001:2015</strong> en <strong>Ecopack S.A.</strong> permitió
            transformar un proceso real de economía circular en un sistema estandarizado con controles cuantitativos
            (<strong>250 g húmedo</strong>, <strong>100 g ± 5 g seco</strong>), evaluación de proveedores críticos,
            programa de auditoría integral bajo <strong>ISO 19011:2018</strong> y trazabilidad de acciones correctivas.
          </p>
          <p>
            El proyecto deja una enseñanza clave para nuestra formación en sistemas: <strong>antes de informatizar o
            desarrollar una API</strong>, es indispensable ordenar procesos, definir responsables y sostener la disciplina
            del registro diario.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => onOpenSupport('anexos')}
              className="btn-green inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm cursor-pointer"
            >
              <span>Ver índice de enlaces / papeles de trabajo</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Pie con placeholders para los 7 integrantes y datos de la cátedra */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm" style={{ color: 'var(--ink-muted)' }}>
        <div className="space-y-1.5">
          <p className="font-bold uppercase tracking-wider" style={{ color: 'var(--ink-primary)' }}>
            Equipo expositor (7 integrantes · Placeholders)
          </p>
          <p>{PRESENTATION_META.teamPlaceholders.join(' · ')}</p>
        </div>
        <div className="space-y-1.5 md:text-right">
          <p className="font-bold uppercase tracking-wider" style={{ color: 'var(--ink-primary)' }}>
            Cátedra y Trabajo Final
          </p>
          <p>{PRESENTATION_META.subjectPlaceholder}</p>
          <p>Ecopack S.A. · Sistema de Gestión de la Calidad · 2026–2027</p>
        </div>
      </div>
    </footer>
  );
}
