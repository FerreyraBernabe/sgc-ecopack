// Bloque 3 (Pilar 1): Proceso y Procedimiento de Producción de Maples de Huevo
// Fuentes: PROC-PYM-PMH-01 y PROD-PYM-PMH-01 (Alcance hasta almacenamiento en pallets)
import { DOC_CODES as C, DOC_URLS as U } from './docCodes.js';

export const PROCESS_HEADER = {
  procCode: C.PROCESS_SHEET,
  prodCode: C.PROCEDURE,
  name: 'Producción de Maples de Huevo',
  owner: 'Encargado de Producción y Mantenimiento',
  scope:
    'Inicia con la recolección, clasificación y dosificación de recortes de papel según fórmula 50/30/20, abarca pulpado, ajuste, moldeo, control de peso húmedo, secado térmico en hornos, inspección final, prensado y empaque, hasta el almacenamiento paletizado (alcance del TFI).',
  records: [
    { code: C.REG_DAILY, name: 'Planilla de producción diaria', retention: 'Digital (3 años)' },
    { code: C.REG_QUALITY, name: 'Registro de control de calidad', retention: 'Digital (3 años)' },
  ],
  kpis: [
    `${C.FIIN_CONF} (≥ 95%)`,
    `${C.FIIN_MERMAS} (≥ 80%)`,
    `${C.FIIN_PROD} (≥ 90%)`,
    `${C.FIIN_DISP} (≥ 90%)`,
  ],
  links: {
    bpmnProcess: U.BPMN_PROCESS,
    bpmnSubprocess: U.BPMN_SUBPROCESS,
    processSheet: U.PROCESS_SHEET,
    procedure: U.PROCEDURE,
  },
};

export const PROCESS_SUBPROCESS = {
  title: 'Subproceso de Salidas No Conformes',
  isoRef: 'ISO 9001:2015 (4.4, 8.1 y 8.7)',
  summary:
    'Modelado BPMN específico para el tratamiento controlado de bandejas fuera de especificación sin generar desperdicio industrial: separación inmediata, clasificación del desvío y destino de reproceso (retorno a cuba de pulpado o reingreso a horno).',
  routes: [
    'Peso húmedo distinto de 250 g (Etapa 4) → Retorno directo a cuba de pulpado (Etapa 2) antes de consumir gas natural.',
    'Humedad residual tras secado (Etapa 6) → Reingreso controlado a hornos de secado (Etapa 5).',
    'Desvío de peso seco (fuera de 95–105 g), medida (≠ 30×30 cm) o integridad → Descarte reutilizable a cuba de pulpado (Etapa 2, scrap cero).',
  ],
  bpmnUrl: U.BPMN_SUBPROCESS,
};

export const PROCESS_STAGES = [
  {
    step: 1,
    short: 'Dosificación 50/30/20',
    shortLines: ['Dosificación', '50 / 30 / 20'],
    title: '1. Dosificación de materia prima',
    responsible: 'Producción y Mantenimiento',
    equipment: 'Balanza electrónica',
    timing: 'Al inicio de cada turno',
    critical: false,
    description:
      'Se recolectan mermas propias de bolsera (bolsas defectuosas que deben destruirse legalmente) y recortes externos. Se pesan para cumplir la fórmula estándar: 50% papel Kraft grueso, 30% papel diario (delgado) y 20% papel revista (intermedio).',
    acceptance: 'Fórmula exacta 50% Kraft / 30% diario / 20% revista para lograr rigidez + flexibilidad.',
  },
  {
    step: 2,
    short: 'Pulpado e hidratación',
    shortLines: ['Pulpado e', 'hidratación'],
    title: '2. Pulpado e hidratación',
    responsible: 'Producción y Mantenimiento',
    equipment: 'Máquina Maplera (cuba de agitación / hidropulper)',
    timing: '15–20 min por bache',
    critical: false,
    description:
      'Se introduce la mezcla clasificada en la cuba de la maplera junto con agua industrial. La máquina tritura y agita mecánicamente la fibra hasta obtener una pasta homogénea libre de grumos. También recibe el reproceso de maples descartados.',
    acceptance: 'Pasta homogénea sin grumos; reingreso integral de descarte sin desperdicio.',
  },
  {
    step: 3,
    short: 'Ajuste de consistencia',
    shortLines: ['Ajuste de', 'consistencia'],
    title: '3. Ajuste de consistencia',
    responsible: 'Producción y Mantenimiento',
    equipment: 'Válvulas de control y tina de pulpa',
    timing: 'Continuo durante la operación',
    critical: false,
    description:
      'Se regula en forma continua la proporción agua/fibra. Si la mezcla presenta exceso de fibra Kraft dura, se incorpora agua para garantizar fluidez uniforme y evitar sobrepeso al moldear.',
    acceptance: 'Fluidez estable de la pulpa antes de pasar al cabezal de moldeo.',
  },
  {
    step: 4,
    short: 'Moldeo + Control 250 g',
    shortLines: ['Moldeo y peso', 'húmedo 250 g'],
    title: '4. Moldeo por succión y control de peso húmedo',
    responsible: 'Producción y Mantenimiento',
    equipment: 'Moldes de succión (30 cavidades) y balanza electrónica',
    timing: 'En cada ciclo de formación',
    critical: true,
    controlLabel: 'Punto de Control Crítico 1 (ISO 9001: 8.5.1 / 8.6)',
    description:
      'Los moldes de succión forman el maple húmedo de 30 cavidades. Antes de enviarlo al horno se pesa en balanza electrónica para evitar consumir gas natural en piezas fuera de fórmula.',
    acceptance: 'Peso húmedo estándar: 250 g. Si difiere, retorna directo a la etapa 2 (reproceso 100%).',
    reworkTarget: 'Si peso ≠ 250 g → Reproceso inmediato en Etapa 2 (Cuba de pulpado).',
  },
  {
    step: 5,
    short: 'Secado en hornos',
    shortLines: ['Secado térmico', 'en hornos a gas'],
    title: '5. Secado térmico',
    responsible: 'Producción y Mantenimiento',
    equipment: 'Cinta transportadora, carros de carga y 2 hornos a gas natural',
    timing: '15 min a 280 °C o 25 min a 180 °C',
    critical: false,
    description:
      'Las bandejas conformes de 250 g pasan por cinta transportadora hacia carros de secado que ingresan en los dos hornos alimentados a gas natural para evaporar el agua residual.',
    acceptance: 'Cumplimiento del par tiempo/temperatura (15 min @ 280 °C o 25 min @ 180 °C).',
  },
  {
    step: 6,
    short: 'Inspección y Prensado',
    shortLines: ['Inspección final', 'y prensado'],
    title: '6. Inspección final de calidad y prensado',
    responsible: 'Producción y Mantenimiento',
    equipment: 'Regla metálica, balanza y prensa compactadora',
    timing: 'Inmediatamente al salir del horno',
    critical: true,
    controlLabel: 'Punto de Control Crítico 2 (ISO 9001: 8.6 / 8.7)',
    description:
      'Se verifican dimensiones, peso seco e integridad estética y estructural. Las unidades aprobadas ingresan a la prensa compactadora para lograr uniformidad de apilado.',
    acceptance: '30 × 30 cm, peso seco 100 g (± 5 g), sin agujeros, quemaduras ni humedad.',
    reworkTarget:
      'Humedad residual → reingresa al Horno (Etapa 5). Falla peso/dimensión/agujeros → vuelve a Pulpado (Etapa 2).',
  },
  {
    step: 7,
    short: 'Atado y Paletizado',
    shortLines: ['Atado (100 u)', 'y pallet (3.200)'],
    title: '7. Salida: atado, paletizado y registro',
    responsible: 'Producción y Mantenimiento',
    equipment: `Cúter de seguridad, hilo, pallets y planilla digital ${C.REG_DAILY}`,
    timing: 'Post-prensado, hasta almacenamiento',
    critical: false,
    description:
      'Los maples conformes se apilan en paquetes de 100 unidades atados con hilo (usando cúter de seguridad) y se estiban en pallets de 32 paquetes (3.200 maples/pallet) listos en depósito, asentando la producción diaria.',
    acceptance: 'Paquetes de 100 u, pallets de 3.200 u, registro diario completo.',
  },
];
