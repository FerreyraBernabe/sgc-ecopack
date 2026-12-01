// Bloque 4 (Pilar 2): Auditoría Interna
// Fuentes: PROG-SGC-AUDMH-01, PLAN-SGC-AUDMH-01 y LV-SGC-AUDMH-01 (ISO 9001:2015 ap. 9.2 + ISO 19011:2018)
import { AUDIT_TEAM, DOC_CODES as C, DOC_URLS as U } from './docCodes.js';

export const AUDIT_DOC_LINKS = {
  program: U.AUDIT_PROGRAM,
  plan: U.AUDIT_PLAN,
  checklist: U.AUDIT_CHECKLIST,
};

export const AUDIT_PROGRAM_MILESTONES = [
  {
    code: C.AUDIT_PLAN,
    hito: 'Hito 1: Auditoría Interna Integral',
    type: 'Interna',
    period: 'Marzo – Abril 2027',
    process: 'Producción de Maples de Huevo (cláusulas 4 a 10)',
    objective: 'Validar integralmente el cumplimiento de la norma antes de la auditoría externa.',
    scope:
      'Revisión exhaustiva sin fragmentar la norma: documentación, política, objetivos, indicadores, RRHH, operación del proceso, acciones correctivas y encuestas.',
    team: AUDIT_TEAM,
    status: 'Planificada',
  },
  {
    code: C.AUDIT_EXTERNAL,
    hito: 'Hito 2: Auditoría Externa IRAM',
    type: 'Externa',
    period: 'Mayo 2027',
    process: 'Certificación o Seguimiento anual (ciclo trienal)',
    objective: 'Auditoría de certificación/seguimiento ante ente certificador y acompañamiento en planta.',
    scope: 'Todo el alcance del proceso y sistema documental, presentando papeles de trabajo y evidencias.',
    team: 'Ente Certificador (IRAM)',
    status: 'Planificada',
  },
  {
    code: C.AUDIT_PLAN_FOLLOWUP,
    hito: 'Hito 3: Auditoría Interna de Seguimiento',
    type: 'Interna',
    period: 'Octubre 2027',
    process: 'Seguimiento de hallazgos y mejora continua',
    objective: 'Verificar el cierre de observaciones dejadas por IRAM y evaluar la Revisión por la Dirección.',
    scope:
      'Seguimiento de acciones correctivas (Cap. 10), encuestas de satisfacción/capacitación, evidencia documental y Revisión por la Dirección (ap. 9.3).',
    team: AUDIT_TEAM,
    status: 'Planificada',
  },
];

export const AUDIT_PLAN_META = {
  objective:
    'Evaluar la conformidad y eficacia del proceso de Producción de Maples de Huevo, verificando el cumplimiento de los requisitos aplicables de ISO 9001:2015 y de los procedimientos internos de Ecopack S.A.',
  scope:
    'Todo el proceso de Producción de Maples de Huevo, desde la recepción y clasificación de recortes de papel hasta la fabricación, inspección de calidad, embalaje y almacenamiento en depósito.',
  process: 'Producción de Maples de Huevo',
  team: `${AUDIT_TEAM}, con las competencias necesarias para evaluar el Sistema de Gestión de la Calidad.`,
  criteria: `ISO 9001:2015, ficha ${C.PROCESS_SHEET}, procedimiento ${C.PROCEDURE} y requisitos internos aplicables.`,
  method: 'Entrevistas al personal, observación directa, revisión documental y muestreo de registros y productos.',
  resources: `Documentación del proceso, registros, lista de verificación ${C.AUDIT_CHECKLIST}, equipos informáticos y elementos de protección personal.`,
  location: 'Instalaciones de Ecopack S.A., San Pablo, Tucumán.',
  openingDate: '08/03/2027',
  closingDate: '16/03/2027',
};

export const AUDIT_ISO19011_FRAMEWORK = {
  objectives52: [
    'Evaluar la conformidad y eficacia del proceso de Producción de Maples de Huevo de Ecopack S.A.',
    'Verificar el cumplimiento de los requisitos aplicables de ISO 9001:2015 y de los procedimientos internos.',
    'Comprobar que las actividades y controles productivos contribuyan a los objetivos de calidad.',
    'Identificar posibles no conformidades y oportunidades de mejora para optimizar el proceso.',
    'Contribuir a la mejora continua del SGC y a la satisfacción del cliente.',
  ],
  risks53: [
    { id: 'R1', text: 'Incumplimiento del calendario de auditoría', p: 2, i: 3, plan: 'Establecer fechas alternativas y coordinar reprogramaciones.' },
    { id: 'R2', text: 'Pérdida o deterioro de información de auditoría', p: 2, i: 2, plan: 'Realizar copias de seguridad de documentos y registros.' },
    { id: 'R3', text: 'Divulgación de información confidencial de Ecopack S.A.', p: 2, i: 3, plan: 'Acuerdos de confidencialidad y acceso restringido.' },
    { id: 'R4', text: 'Falta de cooperación o de evidencias suficientes', p: 2, i: 3, plan: 'Informar previamente la auditoría y asegurar acceso a registros.' },
    { id: 'R5', text: 'Falta de disponibilidad del personal en planta', p: 3, i: 2, plan: 'Coordinar en bloques cortos considerando turnos y horarios.' },
    { id: 'R6', text: 'Acceso limitado a documentos y registros', p: 2, i: 3, plan: 'Solicitar anticipadamente la documentación requerida.' },
  ],
  opportunities53: [
    { id: 'O1', text: `Disponibilidad de fichas ${C.PROCESS_SHEET} y ${C.PROCEDURE}`, p: 3, i: 3, plan: 'Usarlas como referencia directa de actividades, responsables y controles.' },
    { id: 'O2', text: 'Coordinación previa con personal clave', p: 2, i: 2, plan: 'Confirmar fechas y franjas horarias con anticipación.' },
    { id: 'O3', text: 'Disponibilidad del modelado BPMN del proceso', p: 3, i: 3, plan: 'Usar el BPMN para ubicar etapas productivas y puntos críticos.' },
    { id: 'O4', text: 'Selección de auditores con competencias adecuadas', p: 2, i: 3, plan: `Aplicar matriz de competencias y ficha ${C.JOB_RPAUD}.` },
  ],
  extensionAndResources: {
    duration: '7 días hábiles, 20 h 35 min efectivas (08/03/2027 al 16/03/2027)',
    methods: 'Entrevistas al personal, observación directa en planta, revisión documental y muestreo de registros/productos.',
    resources: [
      `Humanos: ${AUDIT_TEAM} (Auditor Líder + apoyo) y disponibilidad de personal de planta sin frenar turnos.`,
      'Financieros: Presupuesto para servicio de auditoría externa.',
      `Documentales: ${C.PROCESS_SHEET}, ${C.PROCEDURE}, registros diarios, plan ${C.AUDIT_PLAN}, checklist ${C.AUDIT_CHECKLIST} e informes.`,
      'Materiales y Seguridad: Equipos informáticos, acceso autorizado a planta y EPP para el equipo auditor.',
    ],
  },
};

// Plan de Auditoría Interna (PLAN-SGC-AUDMH-01 - 28 actividades - 08/03/2027 al 16/03/2027)
export const AUDIT_PLAN_ACTIVITIES = [
  { n: 1, date: '08/03/2027', day: 'Día 1 (Lun 08/03)', time: '08:00 – 08:30', activity: 'Reunión de apertura', check: 'Presentar objetivos, alcance, criterios y agenda.', auditor: 'Líder de auditoría', auditee: 'Dirección, Encargado de Calidad y SGC, Encargado de Producción y Mantenimiento', criteria: 'ISO 19011 (6.4.3)' },
  { n: 2, date: '08/03/2027', day: 'Día 1 (Lun 08/03)', time: '08:30 – 10:45', activity: 'Revisión documental', check: `Verificar ficha ${C.PROCESS_SHEET}, procedimiento ${C.PROCEDURE}, instructivos y registros.`, auditor: 'Auditor externo designado', auditee: 'Encargado de Calidad y SGC, Encargado de Producción y Mantenimiento', criteria: 'ISO 9001 (4.4, 7.5)' },
  { n: 3, date: '08/03/2027', day: 'Día 1 (Lun 08/03)', time: '10:45 – 11:45', activity: 'Planificación y riesgos del proceso', check: `Comprobar recursos, controles y matriz ${C.RISKS}.`, auditor: 'Auditor externo designado', auditee: 'Encargado de Producción y Mantenimiento, Encargado de Calidad y SGC', criteria: 'ISO 9001 (6.1, 8.1)' },

  { n: 4, date: '09/03/2027', day: 'Día 2 (Mar 09/03)', time: '08:00 – 08:40', activity: 'Recepción de materia prima', check: 'Control de recepción y aptitud de recortes de papel.', auditor: 'Auditor externo designado', auditee: 'Encargado de Compras, Operadores de línea y depósito', criteria: 'ISO 9001 (8.4)' },
  { n: 5, date: '09/03/2027', day: 'Día 2 (Mar 09/03)', time: '08:00 – 10:30 (flujo continuo)', activity: 'Clasificación y pesaje', check: 'Separación de Kraft/diario/revista y cumplimiento fórmula 50/30/20.', auditor: 'Auditor externo designado', auditee: 'Operadores de línea y depósito', criteria: 'ISO 9001 (8.5.1)' },
  { n: 6, date: '09/03/2027', day: 'Día 2 (Mar 09/03)', time: '08:40 – 09:30', activity: 'Pulpado e hidratación', check: 'Mezcla con agua y trituración en hidropulper (15–20 min).', auditor: 'Auditor externo designado', auditee: 'Operadores de línea y depósito', criteria: 'ISO 9001 (8.5.1)' },
  { n: 7, date: '09/03/2027', day: 'Día 2 (Mar 09/03)', time: '08:40 – 09:30 (flujo continuo)', activity: 'Regulación de consistencia de la pasta', check: 'Control y ajuste continuo de proporción agua/fibra antes del moldeo.', auditor: 'Auditor externo designado', auditee: 'Operadores de línea y depósito', criteria: 'ISO 9001 (8.5.1)' },
  { n: 8, date: '09/03/2027', day: 'Día 2 (Mar 09/03)', time: '08:40 – 09:30 (flujo continuo)', activity: 'Moldeado y peso húmedo', check: 'Formación de 30 cavidades y control riguroso de 250 g.', auditor: 'Auditor externo designado', auditee: 'Operadores de línea y depósito', criteria: 'ISO 9001 (8.5.1)' },
  { n: 9, date: '09/03/2027', day: 'Día 2 (Mar 09/03)', time: '09:30 – 10:30', activity: 'Secado térmico', check: 'Control de hornos a gas (280 °C / 180 °C) y humedad.', auditor: 'Auditor externo designado', auditee: 'Operadores de línea y depósito', criteria: 'ISO 9001 (8.5.1)' },
  { n: 10, date: '09/03/2027', day: 'Día 2 (Mar 09/03)', time: '09:30 – 10:30 (flujo continuo)', activity: 'Inspección de calidad', check: 'Dimensiones 30×30 cm, peso seco 100 g ± 5 g, integridad y flexibilidad.', auditor: 'Auditor externo designado', auditee: 'Encargado de Calidad y SGC, Operadores de línea y depósito', criteria: 'ISO 9001 (8.6)' },
  { n: 11, date: '09/03/2027', day: 'Día 2 (Mar 09/03)', time: '09:30 – 10:30 (flujo continuo)', activity: 'Control de productos no conformes', check: 'Identificación, separación y reproceso en cuba/horno.', auditor: 'Auditor externo designado', auditee: 'Encargado de Calidad y SGC, Encargado de Producción y Mantenimiento', criteria: 'ISO 9001 (8.7)' },
  { n: 12, date: '09/03/2027', day: 'Día 2 (Mar 09/03)', time: '10:30 – 11:30', activity: 'Revisión de evidencias de la primera semana', check: 'Organizar evidencias recopiladas en planta e identificar posibles hallazgos.', auditor: 'Equipo auditor', auditee: '—', criteria: 'ISO 19011 (6.4.7, 6.4.8)' },

  { n: 13, date: '10/03/2027', day: 'Día 3 (Mié 10/03)', time: '08:00 – 09:00', activity: 'Mantenimiento de maquinaria', check: 'Mantenimiento preventivo/correctivo de maplera y hornos y conservación de registros.', auditor: 'Auditor externo designado', auditee: 'Encargado de Producción y Mantenimiento, Auxiliar de Mantenimiento', criteria: 'ISO 9001 (7.1.3)' },
  { n: 14, date: '10/03/2027', day: 'Día 3 (Mié 10/03)', time: '09:00 – 09:45', activity: 'Control de equipos de medición', check: 'Verificación/calibración de balanzas electrónicas y reglas.', auditor: 'Auditor externo designado', auditee: 'Encargado de Producción y Mantenimiento, Encargado de Calidad y SGC', criteria: 'ISO 9001 (7.1.5)' },
  { n: 15, date: '10/03/2027', day: 'Día 3 (Mié 10/03)', time: '09:45 – 10:30', activity: 'Capacitación y competencias del personal', check: `Fichas FIPT-RRHH, encuesta ${C.SURVEY_TRAINING} y evaluación de eficacia.`, auditor: 'Auditor externo designado', auditee: 'Encargado de Personal, Encargado de Producción y Mantenimiento', criteria: 'ISO 9001 (7.2, 7.3)' },

  { n: 16, date: '11/03/2027', day: 'Día 4 (Jue 11/03)', time: '08:00 – 08:40', activity: 'Pesaje y ensamblado (prensado y atado)', check: 'Control de peso, prensa compactadora y atado con hilo en fardos de 100 u.', auditor: 'Auditor externo designado', auditee: 'Operadores de línea y depósito', criteria: 'ISO 9001 (8.5.1)' },
  { n: 17, date: '11/03/2027', day: 'Día 4 (Jue 11/03)', time: '08:40 – 09:25', activity: 'Paletizado y almacenamiento', check: 'Pallets de 3.200 maples y condiciones adecuadas de preservación.', auditor: 'Auditor externo designado', auditee: 'Operadores de línea y depósito, Encargado de Logística', criteria: 'ISO 9001 (8.5.4)' },
  { n: 18, date: '11/03/2027', day: 'Día 4 (Jue 11/03)', time: '09:25 – 10:30', activity: 'Liberación del producto terminado', check: 'Controles finales y registros que autorizan la liberación de lote.', auditor: 'Auditor externo designado', auditee: 'Encargado de Calidad y SGC, Encargado de Producción y Mantenimiento', criteria: 'ISO 9001 (8.6)' },

  { n: 19, date: '12/03/2027', day: 'Día 5 (Vie 12/03)', time: '08:00 – 08:45', activity: 'Seguimiento de indicadores de producción', check: `Medición y evaluación de fichas ${C.FIIN_CONF}, ${C.FIIN_MERMAS}, ${C.FIIN_DISP} y ${C.FIIN_PROD}.`, auditor: 'Auditor externo designado', auditee: 'Encargado de Producción y Mantenimiento, Encargado de Calidad y SGC', criteria: 'ISO 9001 (9.1)' },
  { n: 20, date: '12/03/2027', day: 'Día 5 (Vie 12/03)', time: '08:45 – 09:30', activity: 'Revisión de acciones correctivas', check: `Tratamiento de desvíos previos y eficacia en ${C.FINDINGS_MATRIX}.`, auditor: 'Auditor externo designado', auditee: 'Encargado de Calidad y SGC, Encargado de Producción y Mantenimiento', criteria: 'ISO 9001 (10.2)' },
  { n: 21, date: '12/03/2027', day: 'Día 5 (Vie 12/03)', time: '09:30 – 10:10', activity: 'Mejora continua', check: 'Identificación e implementación de oportunidades de mejora del proceso.', auditor: 'Auditor externo designado', auditee: 'Encargado de Calidad y SGC, Encargado de Producción y Mantenimiento', criteria: 'ISO 9001 (10.3)' },

  { n: 22, date: '15/03/2027', day: 'Día 6 (Lun 15/03)', time: '08:00 – 08:50', activity: 'Verificación de trazabilidad', check: 'Rastreo de materias primas, lote y pallet en depósito.', auditor: 'Auditor externo designado', auditee: 'Encargado de Producción y Mantenimiento, Operadores de línea y depósito', criteria: 'ISO 9001 (8.5.2)' },
  { n: 23, date: '15/03/2027', day: 'Día 6 (Lun 15/03)', time: '08:50 – 09:40', activity: 'Verificación cruzada de registros', check: `Contrastar ${C.REG_DAILY} y ${C.REG_QUALITY} con observaciones en planta.`, auditor: 'Equipo auditor', auditee: 'Encargado de Calidad y SGC, Encargado de Producción y Mantenimiento', criteria: 'ISO 19011 (6.4.7)' },
  { n: 24, date: '15/03/2027', day: 'Día 6 (Lun 15/03)', time: '09:40 – 10:20', activity: 'Consolidación de evidencias', check: 'Validar que cada hallazgo tenga evidencia objetiva suficiente y verificable.', auditor: 'Equipo auditor', auditee: '—', criteria: 'ISO 19011 (6.4.8)' },
  { n: 25, date: '15/03/2027', day: 'Día 6 (Lun 15/03)', time: '10:20 – 11:30', activity: 'Evaluación de hallazgos', check: 'Clasificar Conformidades, NC, OBS y OPM.', auditor: 'Equipo auditor', auditee: '—', criteria: 'ISO 19011 (6.4.8)' },

  { n: 26, date: '16/03/2027', day: 'Día 7 (Mar 16/03)', time: '08:00 – 08:45', activity: 'Elaboración de conclusiones', check: 'Evaluar grado de conformidad y eficacia global del proceso.', auditor: 'Equipo auditor', auditee: '—', criteria: 'ISO 19011 (6.4.9)' },
  { n: 27, date: '16/03/2027', day: 'Día 7 (Mar 16/03)', time: '08:45 – 10:40', activity: 'Preparación del informe', check: 'Documentar resultados, evidencias y conclusiones de auditoría.', auditor: 'Líder de auditoría', auditee: '—', criteria: 'ISO 19011 (6.5.1)' },
  { n: 28, date: '16/03/2027', day: 'Día 7 (Mar 16/03)', time: '11:00 – 11:45', activity: 'Reunión de cierre', check: 'Comunicar hallazgos y acordar plazos de seguimiento.', auditor: 'Líder de auditoría', auditee: 'Dirección, Encargado de Calidad y SGC, Encargado de Producción y Mantenimiento', criteria: 'ISO 19011 (6.4.10)' },
];

// Lista de Verificación completa (LV-SGC-AUDMH-01 - 29 ítems reales)
// Resultado inicial: ítem 1 = 'No Conforme' (dispara REG-SGC-NC-01), ítem 19 = 'Observación' (dispara REG-SGC-OBS-01)
export const AUDIT_CHECKLIST_INITIAL = [
  { n: 1, stage: 'Revisión documental', question: '¿La ficha de proceso y el procedimiento están disponibles y actualizados?', criteria: 'ISO 9001 (4.4, 7.5)', evidence: `Ficha ${C.PROCESS_SHEET} y procedimiento ${C.PROCEDURE}.`, result: 'No Conforme' },
  { n: 2, stage: 'Revisión documental', question: '¿Se conservan los registros necesarios para controlar la producción?', criteria: 'ISO 9001 (7.5)', evidence: `Registros de producción (${C.REG_DAILY}).`, result: 'Sin evaluar' },
  { n: 3, stage: 'Recepción de materia prima', question: '¿Se verifica que los recortes de papel sean adecuados para su utilización?', criteria: 'ISO 9001 (8.4.2, 8.5.1)', evidence: 'Controles de recepción y observación directa.', result: 'Sin evaluar' },
  { n: 4, stage: 'Recepción de materia prima', question: '¿Se aplican controles a los proveedores externos de materia prima?', criteria: 'ISO 9001 (8.4.1)', evidence: `Registros de evaluación y seguimiento (${C.SUPPLIERS}).`, result: 'Sin evaluar' },
  { n: 5, stage: 'Clasificación y pesaje', question: '¿Los recortes se clasifican según el tipo de papel?', criteria: 'ISO 9001 (8.5.1)', evidence: 'Observación directa de separación de Kraft, diario y revistas.', result: 'Sin evaluar' },
  { n: 6, stage: 'Clasificación y pesaje', question: '¿Se respetan las cantidades y proporciones de la fórmula de mezcla?', criteria: 'ISO 9001 (8.5.1)', evidence: 'Fórmula de mezcla 50/30/20, pesaje y registros.', result: 'Sin evaluar' },
  { n: 7, stage: 'Pulpado e hidratación', question: '¿La preparación de la pulpa se realiza según el procedimiento establecido?', criteria: 'ISO 9001 (8.5.1)', evidence: 'Observación directa de carga del hidropulper y parámetros.', result: 'Sin evaluar' },
  { n: 8, stage: 'Regulación de consistencia', question: '¿Se controla la consistencia de la pasta antes del moldeo?', criteria: 'ISO 9001 (8.5.1)', evidence: 'Controles realizados por los operarios en tina de pulpa.', result: 'Sin evaluar' },
  { n: 9, stage: 'Regulación de consistencia', question: '¿Se realizan ajustes cuando la pasta no presenta la consistencia requerida?', criteria: 'ISO 9001 (8.5.1)', evidence: 'Entrevista al Operador de Línea ante pasta fuera de rango.', result: 'Sin evaluar' },
  { n: 10, stage: 'Moldeo', question: '¿Se controla el peso húmedo de los maples según las especificaciones establecidas?', criteria: 'ISO 9001 (8.5.1)', evidence: 'Control de peso (250 g) y observación directa.', result: 'Sin evaluar' },
  { n: 11, stage: 'Secado', question: '¿Se controlan las condiciones de secado para evitar humedad residual?', criteria: 'ISO 9001 (8.5.1)', evidence: 'Parámetros de hornos (280 °C / 180 °C) y revisión manual.', result: 'Sin evaluar' },
  { n: 12, stage: 'Inspección de calidad', question: '¿Se controla la humedad y el peso seco de los maples?', criteria: 'ISO 9001 (8.6)', evidence: 'Observación y controles de peso seco (100 g ± 5 g).', result: 'Sin evaluar' },
  { n: 13, stage: 'Inspección de calidad', question: '¿Se verifican las dimensiones, integridad y flexibilidad de los maples?', criteria: 'ISO 9001 (8.6)', evidence: 'Inspección visual y medición con regla (30×30 cm).', result: 'Sin evaluar' },
  { n: 14, stage: 'Inspección de calidad', question: '¿Existen criterios definidos para determinar cuándo un maple es aceptable?', criteria: 'ISO 9001 (8.5.1, 8.6)', evidence: 'Especificaciones y entrevistas a operarios.', result: 'Sin evaluar' },
  { n: 15, stage: 'Liberación del producto', question: '¿Se conserva registro de quien autoriza la liberación del producto antes de almacenar?', criteria: 'ISO 9001 (8.6, 7.5)', evidence: 'Registros de liberación o inspección final de muestra de lotes.', result: 'Sin evaluar' },
  { n: 16, stage: 'Control de productos no conformes', question: '¿Se identifican y separan los maples que presentan defectos?', criteria: 'ISO 9001 (8.7)', evidence: 'Observación y registros de productos no conformes.', result: 'Sin evaluar' },
  { n: 17, stage: 'Control de productos no conformes', question: '¿Se establece qué tratamiento reciben los productos defectuosos?', criteria: 'ISO 9001 (8.7)', evidence: 'Registros de rechazo, reproceso en cuba o rehorneado.', result: 'Sin evaluar' },
  { n: 18, stage: 'Prensado, atado y paletizado', question: '¿El prensado, atado y paletizado se realizan según las condiciones establecidas?', criteria: 'ISO 9001 (8.5.1)', evidence: 'Observación directa (100 u/paquete, 3.200 u/pallet).', result: 'Sin evaluar' },
  { n: 19, stage: 'Identificación y trazabilidad', question: '¿Los lotes y pallets están identificados?', criteria: 'ISO 9001 (8.5.2)', evidence: 'Observación de tarjetas o etiquetas de lote en depósito.', result: 'Observación' },
  { n: 20, stage: 'Identificación y trazabilidad', question: '¿Es posible rastrear un lote terminado hasta su fecha de producción y materias primas?', criteria: 'ISO 9001 (8.5.2)', evidence: 'Prueba de trazabilidad reconstruyendo origen de un lote.', result: 'Sin evaluar' },
  { n: 21, stage: 'Almacenamiento', question: '¿Los maples terminados se almacenan en condiciones que evitan su deterioro?', criteria: 'ISO 9001 (8.5.4)', evidence: 'Observación de condiciones de depósito y estiba.', result: 'Sin evaluar' },
  { n: 22, stage: 'Mantenimiento de maquinaria', question: '¿Se realizan los mantenimientos necesarios de la maquinaria?', criteria: 'ISO 9001 (7.1.3)', evidence: 'Registros y plan de mantenimiento preventivo.', result: 'Sin evaluar' },
  { n: 23, stage: 'Mantenimiento de maquinaria', question: '¿Se registran las fallas y las intervenciones realizadas en los equipos?', criteria: 'ISO 9001 (7.1.3, 7.5)', evidence: 'Registros de fallas y novedades de mantenimiento.', result: 'Sin evaluar' },
  { n: 24, stage: 'Calibración de balanzas', question: '¿Las balanzas usadas para el peso húmedo y seco se calibran o verifican a intervalos definidos?', criteria: 'ISO 9001 (7.1.5)', evidence: 'Certificados o registros de calibración y última verificación.', result: 'Sin evaluar' },
  { n: 25, stage: 'Calibración de balanzas', question: '¿Las balanzas están identificadas y protegidas de ajustes que invaliden la medición?', criteria: 'ISO 9001 (7.1.5)', evidence: 'Observación física de balanzas en planta e identificación.', result: 'Sin evaluar' },
  { n: 26, stage: 'Capacitación y competencias', question: '¿Los operarios cuentan con las competencias necesarias para sus tareas?', criteria: 'ISO 9001 (7.2)', evidence: 'Competencias definidas en FIPT-RRHH y entrevistas.', result: 'Sin evaluar' },
  { n: 27, stage: 'Capacitación y competencias', question: '¿Se conservan registros de las capacitaciones realizadas?', criteria: 'ISO 9001 (7.2)', evidence: 'Plan de capacitación y registros ejecutados.', result: 'Sin evaluar' },
  { n: 28, stage: 'Capacitación y competencias', question: '¿Se evalúa la eficacia de las capacitaciones realizadas?', criteria: 'ISO 9001 (7.2)', evidence: 'Registro de observaciones y conclusiones sobre eficacia.', result: 'Sin evaluar' },
  { n: 29, stage: 'Toma de conciencia', question: '¿El personal conoce la política de calidad y cómo su trabajo influye en la calidad del maple?', criteria: 'ISO 9001 (7.3)', evidence: 'Entrevista a operarios y verificación de difusión.', result: 'Sin evaluar' },
];

// Catálogos y casos base para Hallazgos Operativos / Externos a la Lista de Verificación
export const EXTERNAL_FINDING_SOURCES = [
  'Reporte de operario en planta',
  'Supervisión de turno',
  'Control de proceso / inspección',
  'Reclamo de cliente',
  'Evaluación de proveedores',
  'Desvío de indicador FIIN',
  'Otro',
];

export const EXTERNAL_FINDING_AREAS = [
  'Dosificación 50/30/20',
  'Pulpado e hidratación',
  'Ajuste de consistencia',
  'Moldeo (control 250 g)',
  'Secado térmico (hornos)',
  'Inspección final y prensado',
  'Atado, paletizado y depósito',
  'Mantenimiento de maquinaria',
  'Compras / Recepción de insumos',
  'Calidad y SGC',
];

export const EXTERNAL_EVALUATION_STATES = [
  'Pendiente de evaluación',
  'Evaluado: No Conforme',
  'Evaluado: Observación',
  'Evaluado: OPM',
  'Descartado (sin desvío)',
];

export const EXTERNAL_FINDINGS_INITIAL = [
  {
    id: 'EXT-01',
    date: '2027-03-10',
    source: 'Reporte de operario en planta',
    area: 'Ajuste de consistencia',
    reportedBy: 'Operador de Línea (Turno Mañana)',
    description:
      'Al cambiar de proveedor de recorte de diario la pasta salió más densa y elevó el peso húmedo a 265 g en tres tandas consecutivas.',
    evidence: `Anotación en parte de turno (${C.REG_DAILY}) y pesaje en balanza electrónica de moldeo.`,
    evaluationStatus: 'Pendiente de evaluación',
    evaluationNote: 'Revisar criterio de ajuste inicial agua/fibra al inicio de cada nuevo lote de recortes.',
    derivedCode: '',
  },
  {
    id: 'EXT-02',
    date: '2027-03-14',
    source: 'Supervisión de turno',
    area: 'Secado térmico (hornos)',
    reportedBy: 'Encargado de Producción y Mantenimiento',
    description:
      'El indicador de temperatura del Horno 2 presentó oscilaciones de ±15 °C durante el arranque, obligando a rehornear 1 carro.',
    evidence: 'Registro de novedades de mantenimiento e inspección manual de humedad post-horno.',
    evaluationStatus: 'Evaluado: Observación',
    evaluationNote: 'Programar verificación del pirómetro y limpieza preventiva de quemadores antes de que escale a NC.',
    derivedCode: '',
  },
];
