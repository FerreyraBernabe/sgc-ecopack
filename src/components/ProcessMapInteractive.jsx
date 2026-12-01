import { useState } from 'react';
import { PROCESS_MAP_DATA } from '../data/tfiData.js';
import { FormattedText } from './InlineBadges.jsx';

// Nodos interactivos del Mapa de Procesos (Primer Nivel) sincronizados con PROCESS_MAP_DATA
const MAP_NODES = {
  entrada: {
    group: 'Entrada del sistema',
    title: 'Necesidades y expectativas',
    scopeBadge: 'ISO 9001:2015 (ap. 4.2)',
    desc: 'Requerimientos técnicos, plazos, sustentabilidad y expectativas de clientes industriales (azucareras, fast food, avícolas) y partes interesadas pertinentes.',
  },
  direccion: {
    group: '4.1 Proceso Estratégico',
    title: PROCESS_MAP_DATA.strategic[0].name,
    scopeBadge: 'Transversal al SGC',
    desc: PROCESS_MAP_DATA.strategic[0].desc,
  },
  sgc: {
    group: '4.1 Proceso Estratégico',
    title: PROCESS_MAP_DATA.strategic[1].name,
    scopeBadge: 'Transversal al SGC',
    desc: PROCESS_MAP_DATA.strategic[1].desc,
  },
  recepcion: {
    group: '4.2 Proceso Clave',
    title: PROCESS_MAP_DATA.key[0].name,
    scopeBadge: 'Dentro del alcance TFI',
    desc: PROCESS_MAP_DATA.key[0].desc,
  },
  'bolsas-cuadrado': {
    group: '4.2 Proceso Clave',
    title: PROCESS_MAP_DATA.key[1].name,
    scopeBadge: 'Fuera del alcance TFI',
    desc: PROCESS_MAP_DATA.key[1].desc,
  },
  'bolsas-americano': {
    group: '4.2 Proceso Clave',
    title: PROCESS_MAP_DATA.key[2].name,
    scopeBadge: 'Fuera del alcance TFI',
    desc: PROCESS_MAP_DATA.key[2].desc,
  },
  maples: {
    group: '4.2 Proceso Clave (Foco TFI)',
    title: PROCESS_MAP_DATA.key[3].name,
    scopeBadge: 'Foco principal del TFI',
    desc: PROCESS_MAP_DATA.key[3].desc,
  },
  almacenamiento: {
    group: '4.2 Proceso Clave',
    title: PROCESS_MAP_DATA.key[4].name,
    scopeBadge: 'Límite final del alcance TFI',
    desc: PROCESS_MAP_DATA.key[4].desc,
  },
  entrega: {
    group: '4.2 Proceso Clave (Organizacional)',
    title: PROCESS_MAP_DATA.key[5].name,
    scopeBadge: 'Excluido del alcance TFI',
    desc: PROCESS_MAP_DATA.key[5].desc,
  },
  'apoyo-propio': {
    group: '4.3 Procesos de Apoyo (Personal Propio)',
    title: PROCESS_MAP_DATA.supportInternal.join(', '),
    scopeBadge: 'Soporte interno',
    desc: 'Compras (evaluación de proveedores críticos), Recursos Humanos (competencias y capacitación), Mantenimiento (preventivo/correctivo de planta) y Ventas (gestión comercial fuera del alcance operativo de maples).',
  },
  'apoyo-externo': {
    group: '4.3 Procesos de Apoyo (Personal Externo)',
    title: PROCESS_MAP_DATA.supportExternal.join(', '),
    scopeBadge: 'ISO 9001:2015 (ap. 8.4)',
    desc: 'Servicios tercerizados que respaldan el cumplimiento legal, contable, asesoramiento de calidad, marketing y soporte técnico informático.',
  },
  salida: {
    group: 'Salida del sistema',
    title: 'Satisfacción del cliente',
    scopeBadge: 'ISO 9001:2015 (ap. 9.1.2)',
    desc: 'Envases de papel y maples conformes entregados según especificaciones, medidos mediante seguimiento de reclamos y encuesta de satisfacción.',
  },
};

export default function ProcessMapInteractive() {
  const [selectedId, setSelectedId] = useState('maples');
  const active = MAP_NODES[selectedId] || MAP_NODES.maples;

  const nodeStyle = (id, variant = 'normal') => {
    const isSelected = selectedId === id;
    if (isSelected) {
      return { fill: 'var(--btn-bg)', text: 'var(--btn-text)', stroke: 'var(--btn-bg)', width: 2.2 };
    }
    if (variant === 'focus') {
      return { fill: 'var(--green-brand)', text: 'var(--ink-primary)', stroke: 'var(--border-strong)', width: 2 };
    }
    if (variant === 'scope') {
      return { fill: 'var(--green-soft)', text: 'var(--ink-primary)', stroke: 'var(--green-border)', width: 1.5 };
    }
    if (variant === 'excluded') {
      return { fill: 'var(--bg-surface-alt)', text: 'var(--ink-muted)', stroke: 'var(--border-hairline)', width: 1.2 };
    }
    return { fill: 'var(--bg-surface)', text: 'var(--ink-primary)', stroke: 'var(--border-strong)', width: 1.2 };
  };

  const renderRectNode = (id, x, y, w, h, lines, variant = 'normal') => {
    const st = nodeStyle(id, variant);
    const midX = x + w / 2;
    const startY = lines.length === 1 ? y + h / 2 + 4 : y + h / 2 - (lines.length - 1) * 6 + 3;
    return (
      <g
        key={id}
        role="button"
        tabIndex={0}
        onClick={() => setSelectedId(id)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setSelectedId(id);
          }
        }}
        className="cursor-pointer"
        aria-label={MAP_NODES[id].title}
      >
        <rect
          x={x}
          y={y}
          width={w}
          height={h}
          rx={4}
          fill={st.fill}
          stroke={st.stroke}
          strokeWidth={st.width}
          strokeDasharray={variant === 'excluded' && selectedId !== id ? '4 3' : undefined}
        />
        {lines.map((line, i) => (
          <text
            key={line}
            x={midX}
            y={startY + i * 13}
            textAnchor="middle"
            fontSize="10.5"
            fontWeight={variant === 'focus' || selectedId === id ? '700' : '600'}
            fill={st.text}
          >
            {line}
          </text>
        ))}
      </g>
    );
  };

  const entryStyle = nodeStyle('entrada', 'normal');
  const exitStyle = nodeStyle('salida', 'normal');

  return (
    <div className="space-y-4">
      <div>
        <h4 className="text-lg font-bold">Mapa de Procesos</h4>
        <p className="text-xs mt-1" style={{ color: 'var(--ink-muted)' }}>
          <FormattedText text="Primer nivel organizacional (ISO 9001:2015, Cap. 4: 4.4)" />
        </p>
      </div>

      {/* Aclaración destacada del alcance real del TFI frente al mapa organizacional */}
      <div
        className="p-3 border text-xs leading-relaxed"
        style={{ backgroundColor: 'var(--green-soft)', borderColor: 'var(--green-border)', color: 'var(--ink-primary)' }}
      >
        <FormattedText text={PROCESS_MAP_DATA.scopeNote} />
      </div>

      {/* Esquema SVG interactivo de Primer Nivel */}
      <div className="overflow-x-auto hairline-all p-2" style={{ backgroundColor: 'var(--bg-page)' }}>
        <svg
          viewBox="0 0 880 392"
          className="w-full min-w-[660px] h-auto select-none"
          role="img"
          aria-label="Mapa de procesos interactivo de Ecopack S.A."
        >
          <defs>
            <marker id="pm-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ink-muted)" />
            </marker>
          </defs>

          {/* Entrada: Necesidades y expectativas */}
          <g
            role="button"
            tabIndex={0}
            onClick={() => setSelectedId('entrada')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelectedId('entrada');
              }
            }}
            className="cursor-pointer"
          >
            <polygon
              points="10,36 88,36 118,196 88,356 10,356"
              fill={entryStyle.fill}
              stroke={entryStyle.stroke}
              strokeWidth={entryStyle.width}
            />
            <text x="55" y="182" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={entryStyle.text}>Necesidades</text>
            <text x="55" y="197" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={entryStyle.text}>y</text>
            <text x="55" y="212" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={entryStyle.text}>expectativas</text>
          </g>

          {/* Banda 4.1 Procesos Estratégicos */}
          <rect x="138" y="12" width="604" height="78" rx="4" fill="var(--bg-surface-alt)" stroke="var(--border-hairline)" />
          <text x="150" y="28" fontSize="10" fontWeight="700" fill="var(--ink-muted)">4.1 PROCESOS ESTRATÉGICOS</text>
          {renderRectNode('direccion', 175, 38, 250, 40, ['Dirección y Planificación Estratégica'])}
          {renderRectNode('sgc', 455, 38, 250, 40, ['Sistema de Gestión de la Calidad'])}

          {/* Banda 4.2 Procesos Claves */}
          <rect x="138" y="102" width="604" height="156" rx="4" fill="var(--bg-surface-alt)" stroke="var(--border-hairline)" />
          <text x="150" y="118" fontSize="10" fontWeight="700" fill="var(--ink-muted)">4.2 PROCESOS CLAVES (CADENA DE VALOR)</text>

          {/* Recuadro de demarcación del Alcance TFI (Recepción -> Maples -> Almacenamiento) */}
          <rect
            x="148"
            y="124"
            width="444"
            height="126"
            rx="4"
            fill="none"
            stroke="var(--green-border)"
            strokeWidth="1.5"
            strokeDasharray="5 3"
          />
          <text x="156" y="244" fontSize="9.5" fontWeight="700" fill="var(--ok-ink)">
            Alcance TFI Maples (hasta Almacenamiento)
          </text>

          {renderRectNode('recepcion', 156, 148, 122, 48, ['Recepción y', 'control insumos'], 'scope')}
          {renderRectNode('bolsas-cuadrado', 298, 130, 146, 30, ['Bolsas fondo cuadrado'], 'excluded')}
          {renderRectNode('bolsas-americano', 298, 166, 146, 30, ['Bolsas fondo americano'], 'excluded')}
          {renderRectNode('maples', 298, 202, 146, 32, ['Maples de Huevo ★'], 'focus')}
          {renderRectNode('almacenamiento', 464, 148, 118, 48, ['Almacenamiento'], 'scope')}
          {renderRectNode('entrega', 606, 148, 124, 48, ['Entrega al cliente', '(fuera alcance TFI)'], 'excluded')}

          {/* Flechas de flujo clave */}
          <path d="M 278 172 H 296 M 444 172 H 462 M 582 172 H 604" stroke="var(--ink-muted)" strokeWidth="1.4" markerEnd="url(#pm-arrow)" fill="none" />
          <path d="M 118 196 H 136 M 742 196 H 760" stroke="var(--ink-muted)" strokeWidth="1.4" markerEnd="url(#pm-arrow)" fill="none" />

          {/* Banda 4.3 Procesos de Apoyo */}
          <rect x="138" y="270" width="604" height="110" rx="4" fill="var(--bg-surface-alt)" stroke="var(--border-hairline)" />
          <text x="150" y="286" fontSize="10" fontWeight="700" fill="var(--ink-muted)">4.3 PROCESOS DE APOYO</text>
          {renderRectNode('apoyo-propio', 158, 298, 272, 68, ['Personal propio', 'Compras, RRHH, Mantenimiento, Ventas'])}
          {renderRectNode('apoyo-externo', 450, 298, 272, 68, ['Personal externo (ap. 8.4)', 'Legal, Contable, Calidad, Mkt, Soporte IT'])}

          {/* Salida: Satisfacción del cliente */}
          <g
            role="button"
            tabIndex={0}
            onClick={() => setSelectedId('salida')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelectedId('salida');
              }
            }}
            className="cursor-pointer"
          >
            <polygon
              points="762,36 840,36 870,196 840,356 762,356"
              fill={exitStyle.fill}
              stroke={exitStyle.stroke}
              strokeWidth={exitStyle.width}
            />
            <text x="810" y="182" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={exitStyle.text}>Satisfacción</text>
            <text x="810" y="197" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={exitStyle.text}>del</text>
            <text x="810" y="212" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={exitStyle.text}>cliente</text>
          </g>
        </svg>
      </div>

      {/* Leyenda breve */}
      <div className="flex flex-wrap gap-3 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
        <span className="inline-flex items-center gap-1.5">
          <i className="w-3 h-3 inline-block border" style={{ backgroundColor: 'var(--green-brand)', borderColor: 'var(--border-strong)' }} />
          Proceso foco TFI
        </span>
        <span className="inline-flex items-center gap-1.5">
          <i className="w-3 h-3 inline-block border" style={{ backgroundColor: 'var(--green-soft)', borderColor: 'var(--green-border)' }} />
          Dentro del alcance TFI
        </span>
        <span className="inline-flex items-center gap-1.5">
          <i className="w-3 h-3 inline-block border border-dashed" style={{ backgroundColor: 'var(--bg-surface-alt)', borderColor: 'var(--border-hairline)' }} />
          Organizacional (fuera alcance TFI)
        </span>
      </div>

      {/* Ficha explicativa del nodo seleccionado */}
      <div className="p-4 hairline-all space-y-1.5" style={{ backgroundColor: 'var(--bg-surface-alt)' }}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
            {active.group}
          </span>
          <span className="px-2 py-0.5 text-[11px] font-bold" style={{ backgroundColor: 'var(--green-soft)', color: 'var(--ink-primary)' }}>
            <FormattedText text={active.scopeBadge} />
          </span>
        </div>
        <p className="text-base font-bold" style={{ color: 'var(--ink-primary)' }}>{active.title}</p>
        <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
          <FormattedText text={active.desc} />
        </p>
      </div>
    </div>
  );
}
