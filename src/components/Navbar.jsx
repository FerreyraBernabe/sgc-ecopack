import { BookOpen, Moon, Sun, Type } from 'lucide-react';

// Opciones del selector de fuentes locales (todas funcionan sin internet)
const FONT_OPTIONS = [
  { id: 'ranade-manrope', label: 'Ranade + Manrope' },
  { id: 'baskerville-manrope', label: 'Libre Baskerville + Manrope' },
  { id: 'arvo-manrope', label: 'Arvo + Manrope' },
  { id: 'manrope-only', label: 'Solo Manrope' },
  { id: 'ranade-only', label: 'Solo Ranade' },
];

// Enlaces a los 5 actos principales de la exposición
const NAV_ITEMS = [
  { href: '#empresa', label: '1. Empresa' },
  { href: '#entrevistas', label: '2. Entrevistas' },
  { href: '#proceso', label: '3. Proceso Maples', core: true },
  { href: '#auditoria', label: '4. Auditoría Interna', core: true },
  { href: '#acciones', label: '5. Acciones Correctivas', core: true },
];

export default function Navbar({
  theme,
  onToggleTheme,
  activeFont,
  onChangeFont,
  activeSection,
  onOpenSupport,
  scrollProgress = 0,
}) {
  const isDark = theme === 'dark';

  return (
    /* Barra de navegación fija superior con fondo verde de marca */
    <header
      className="sticky top-0 z-30 border-b"
      style={{ backgroundColor: 'var(--green-brand)', borderColor: 'var(--brand-border)' }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Fila superior: Marca del proyecto, selector de fuentes, tema y respaldos */}
        <div className="flex flex-wrap items-center justify-between gap-3 py-2.5 hairline-b">
          {/* Identificador principal del TFI */}
          <div className="flex items-center gap-3">
            <span
              className="font-display text-base sm:text-lg font-bold tracking-tight"
              style={{ color: 'var(--ink-primary)' }}
            >
              SGC ECOPACK S.A.
            </span>
            <span className="pill-norm pill-on-brand hidden md:inline-flex text-xs uppercase tracking-wider">
              ISO 9001:2015
            </span>
          </div>

          {/* Controles derechos: selector de tipografías locales, modo oscuro y acceso a respaldos */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Selector de fuentes offline */}
            <label className="flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--ink-primary)' }}>
              <Type className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Fuente:</span>
              <select
                aria-label="Selector de fuente tipográfica"
                value={activeFont}
                onChange={(e) => onChangeFont(e.target.value)}
                className="px-2 py-1 text-xs font-semibold border cursor-pointer focus:outline-none"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--ink-primary)',
                  borderColor: 'var(--border-strong)',
                }}
              >
                {FONT_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>

            {/* Botón para alternar entre modo claro y modo oscuro */}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
              title={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
              className="btn-green-soft inline-flex items-center gap-1.5 px-2.5 py-1 text-xs cursor-pointer"
            >
              {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{isDark ? 'Claro' : 'Oscuro'}</span>
            </button>

            {/* Botón para abrir el panel lateral de anexos y temas de apoyo */}
            <button
              type="button"
              onClick={() => onOpenSupport('identidad')}
              className="btn-green-soft inline-flex items-center gap-1.5 px-3 py-1 text-xs cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Respaldos TFI</span>
            </button>
          </div>
        </div>

        {/* Fila inferior: navegación rápida por los 5 actos de la presentación */}
        <nav aria-label="Secciones principales" className="flex items-center gap-1.5 overflow-x-auto py-2">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.href.slice(1);
            return (
              <a
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap px-3 py-1 text-xs sm:text-sm transition-colors ${
                  isActive ? 'btn-green-active' : 'hover:underline'
                }`}
                style={
                  isActive
                    ? undefined
                    : {
                        color: 'var(--ink-primary)',
                        fontWeight: item.core ? 700 : 500,
                      }
                }
              >
                {item.label}
                {item.core && !isActive && <span className="ml-1 text-[10px] uppercase opacity-75">★</span>}
              </a>
            );
          })}
        </nav>
      </div>
      {/* Indicador discreto de avance de la exposición */}
      <div className="h-[3px] w-full" style={{ backgroundColor: 'rgba(16, 27, 36, 0.14)' }} aria-hidden="true">
        <div
          className="h-full transition-[width] duration-150"
          style={{ width: `${scrollProgress}%`, backgroundColor: 'var(--btn-bg)' }}
        />
      </div>
    </header>
  );
}
