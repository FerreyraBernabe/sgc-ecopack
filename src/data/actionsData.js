// Bloque 5 (Pilar 3): Acciones Correctivas y Seguimiento de Hallazgos
// Fuentes: REG-SGC-HALL-01, REG-SGC-NC-01, REG-SGC-OBS-01 y MAT-SGC-RYSH-01 (ISO 9001:2015 ap. 10.2 y 10.3)
import { DOC_CODES as C, DOC_URLS as U } from './docCodes.js';

export const ACTIONS_DOC_LINKS = {
  form: U.FINDINGS_FORM,
  matrix: U.FINDINGS_MATRIX,
};

// Flujo diferenciado según clasificación del hallazgo (sincronizado con pagina1.html)
export const FINDING_FLOWS = {
  'No conformidad': {
    shortTag: 'NC',
    isoRef: 'ISO 9001:2015, ap. 10.2',
    steps: [
      'Corrección inmediata (contención)',
      'Análisis de causa raíz (5 Porqués)',
      'Plan de acción correctiva',
      'Verificación de eficacia',
    ],
    containmentTitle: '2a. Corrección inmediata (contención)',
    analysisTitle: '2b. Análisis de causa raíz',
    causeBoxLabel: 'Causa raíz identificada',
    actionPlanTitle: '3. Plan de acción correctiva',
    verifyTitle: '4 y 5. Verificación de eficacia y cambios al SGC',
  },
  Observación: {
    shortTag: 'OBS',
    isoRef: 'ISO 9001:2015, ap. 6.1 y 10.2',
    steps: [
      'Acción preventiva / contención inicial',
      'Análisis de causa potencial',
      'Plan de mitigación',
      'Verificación de control',
    ],
    containmentTitle: '2a. Contención preventiva inicial',
    analysisTitle: '2b. Análisis de causa potencial',
    causeBoxLabel: 'Causa potencial identificada',
    actionPlanTitle: '3. Plan de mitigación / acción preventiva',
    verifyTitle: '4 y 5. Verificación de control y actualización de riesgos',
  },
  'Oportunidad de mejora': {
    shortTag: 'OPM',
    isoRef: 'ISO 9001:2015, ap. 10.3',
    steps: [
      'Situación actual y beneficio esperado',
      'Análisis de viabilidad',
      'Propuesta de mejora continua',
      'Verificación de impacto',
    ],
    containmentTitle: '2a. Situación actual y beneficio esperado',
    analysisTitle: '2b. Análisis de viabilidad (recursos, costo, plazo)',
    causeBoxLabel: 'Alternativa viable seleccionada',
    actionPlanTitle: '3. Plan de implementación de mejora continua',
    verifyTitle: '4 y 5. Verificación de impacto y cambios al SGC',
  },
};

export const FINDINGS_INITIAL = [
  {
    code: C.FINDING_NC_01,
    detectionDate: '2027-03-08',
    area: 'Producción y mantenimiento',
    owner: 'Encargado de Calidad y SGC',
    detectedBy: 'Auditor Interno',
    origin: 'Auditoría interna',
    type: 'No conformidad',
    requirement: 'ISO 9001:2015 (4.4.2 y 7.5) Información Documentada',
    brief: 'Ausencia de documentación formal del proceso.',
    description:
      'Durante el relevamiento inicial se identificó que el proceso de fabricación de maples de huevo no cuenta con fichas de proceso y procedimiento formalmente documentadas. El personal desarrolla sus actividades basándose en su experiencia previa.',
    evidence: 'Ausencia de documentación vigente en planta donde se detalle el proceso.',
    impact: 2,
    probability: 3,
    status: 'En tratamiento',
    needsImmediateCorrection: true,
    immediateAction:
      'Entrevistar a los responsables del proceso para elaborar una versión borrador de las fichas del proceso y del procedimiento y disponibilizarlas.',
    immediateEvidence: `Borrador de fichas ${C.PROCESS_SHEET} y ${C.PROCEDURE} en repositorio digital.`,
    immediateResponsible: 'Encargado de Producción y Mantenimiento',
    immediateDate: '2027-03-17',
    rcaMethod: '5 porqués',
    rcaSteps: [
      '1. ¿Por qué las fichas no estaban actualizadas? Porque se modificó el proceso sin actualizar el documento.',
      '2. ¿Por qué no se actualizaron? Porque no hay un momento definido de revisión.',
      '3. ¿Por qué no hay una revisión definida? Porque no hay un responsable asignado.',
      '4. ¿Por qué no hay responsables? Porque no existe un procedimiento de control documental.',
      '5. ¿Por qué no existe? Porque no se definió el control de información documentada.',
    ],
    rootCause:
      'Inexistencia de un procedimiento de control documental y de responsables asignados para relevar, revisar y mantener vigentes las fichas y códigos.',
    rcaResponsible: 'Encargado de Calidad y SGC',
    similarProcesses: `Sí: la falta de control documental puede replicarse en las líneas de bolsas y documentos de soporte (${C.SUPPLIERS}, FIPT-RRHH, programa de auditorías).`,
    needsCorrectiveAction: true,
    justification: 'Eliminar la causa raíz para evitar recurrencia y desactualización en otros procesos del SGC.',
    actionPlan: [
      { action: 'Elaborar, revisar y aprobar fichas de proceso y procedimiento actualizadas', resp: 'Encargado de Producción y Mantenimiento', due: '2027-03-22', actual: '-', evidence: 'Fichas aprobadas', state: 'Planificada' },
      { action: 'Definir responsables de elaborar, revisar, aprobar y actualizar documentación', resp: 'Dirección', due: '2027-03-24', actual: '-', evidence: 'Fichas de puesto actualizadas', state: 'Planificada' },
      { action: 'Establecer criterios de identificación, revisión y actualización de documentos', resp: 'Encargado de Calidad y SGC', due: '2027-03-26', actual: '-', evidence: 'Instructivo de control documental', state: 'Planificada' },
      { action: 'Subir las fichas al repositorio digital de la empresa', resp: 'Encargado de Calidad y SGC', due: '2027-03-31', actual: '-', evidence: 'Documentos en repositorio', state: 'Planificada' },
      { action: 'Definir objetivos para evaluar la eficacia', resp: 'Encargado de Calidad y SGC', due: '2027-04-02', actual: '-', evidence: 'Registro de objetivos e indicadores', state: 'Planificada' },
    ],
    approvedBy: 'Dirección',
    verificationMethod:
      'Revisión documental y entrevistas al personal involucrado, verificando el cumplimiento de objetivos e indicadores y la aplicación del control documental.',
    verificationResponsible: 'Auditor interno independiente de la implementación',
    plannedVerificationDate: '2027-04-26',
    verificationDate: '',
    verificationEvidence: '',
    efficacy: 'Pendiente',
    sgcChangeScope: 'Riesgos y Documentación',
    sgcChanges: 'Riesgos y oportunidades / SGC: incorporar riesgo de ausencia o desactualización documental y formalizar control de información documentada.',
    closedBy: 'Dirección / Encargado de Calidad y SGC',
    closedDate: '',
  },
  {
    code: C.FINDING_OBS_01,
    detectionDate: '2027-03-12',
    area: 'Producción y mantenimiento',
    owner: 'Encargado de Producción y Mantenimiento',
    detectedBy: 'Auditor Interno',
    origin: 'Auditoría interna',
    type: 'Observación',
    requirement: 'ISO 9001:2015 (8.5.2) Identificación y trazabilidad',
    brief: 'Ausencia de etiquetado e identificación de lotes y pallets.',
    description:
      'Durante la inspección del depósito se identificó que los lotes y pallets de maples de huevo no cuentan con etiquetas de identificación, lo que dificulta su trazabilidad.',
    evidence: 'Pallet sin etiqueta de identificación en el depósito.',
    impact: 2,
    probability: 3,
    status: 'En tratamiento',
    needsImmediateCorrection: true,
    immediateAction: 'Identificar el lote mediante los registros de producción y colocar etiquetas provisorias.',
    immediateEvidence: 'Registro fotográfico del pallet correctamente identificado.',
    immediateResponsible: 'Encargado de Producción y Mantenimiento',
    immediateDate: '2027-03-17',
    rcaMethod: '5 porqués',
    rcaSteps: [
      '1. ¿Por qué los pallets no están etiquetados? Porque no se realiza esta actividad durante el paletizado.',
      '2. ¿Por qué no se realiza? Porque no se encuentra incorporada a las actividades del procedimiento.',
      '3. ¿Por qué no está incorporada? Porque no se definió un mecanismo formal de identificación de lotes.',
      '4. ¿Por qué no se definió? Porque no se establecieron criterios ni responsabilidades para garantizar la trazabilidad.',
      '5. ¿Por qué no se establecieron? Porque no se formalizó la gestión de identificación y trazabilidad del producto.',
    ],
    rootCause: 'Ausencia de un mecanismo formal de identificación y trazabilidad de los lotes y pallets.',
    rcaResponsible: 'Encargado de Calidad y SGC',
    similarProcesses: 'Sí: posibles dificultades de trazabilidad en otros productos almacenados en depósito.',
    needsCorrectiveAction: true,
    justification: 'Implementar identificación única que vincule cada pallet con su lote y registro diario.',
    actionPlan: [
      { action: 'Diseñar etiqueta de identificación de lotes y pallets', resp: 'Encargado de Calidad y SGC', due: '2027-03-24', actual: '-', evidence: 'Modelo de etiqueta', state: 'Planificada' },
      { action: 'Asignar código único que vincule el lote con su registro de producción', resp: 'Calidad y SGC / Prod. y Mant.', due: '2027-03-26', actual: '-', evidence: 'Registro digital vinculado', state: 'Planificada' },
      { action: `Incorporar el etiquetado al procedimiento ${C.PROCEDURE} y definir responsable`, resp: 'Encargado de Producción y Mantenimiento', due: '2027-03-29', actual: '-', evidence: 'Procedimiento actualizado', state: 'Planificada' },
      { action: 'Capacitar al personal e implementar el etiquetado en depósito', resp: 'Encargado de Producción y Mantenimiento', due: '2027-04-02', actual: '-', evidence: 'Registro de capacitación y pallets etiquetados', state: 'Planificada' },
    ],
    approvedBy: 'Dirección',
    verificationMethod:
      'Inspección física del depósito: los pallets inspeccionados deberán estar identificados y vincularse con sus registros diarios de producción.',
    verificationResponsible: 'Auditor interno independiente de la implementación',
    plannedVerificationDate: '2027-04-26',
    verificationDate: '',
    verificationEvidence: '',
    efficacy: 'Pendiente',
    sgcChangeScope: 'Riesgos y Documentación',
    sgcChanges: 'SGC / Riesgos: incorporar etiquetado al procedimiento productivo y contemplar el riesgo de pérdida de trazabilidad.',
    closedBy: 'Dirección / Encargado de Calidad y SGC',
    closedDate: '',
  },
];

// Ejemplo rápido de simulación en vivo (peso húmedo 272 g fuera del estándar 250 g)
export const DEMO_FINDING_PRESET = {
  type: 'No conformidad',
  requirement: `${C.PROCEDURE} Etapa 4 y ISO 9001:2015 (8.5.1)`,
  brief: 'Desvío de peso húmedo en moldeo (272 g vs 250 g)',
  description:
    'Se detectaron 18 bandejas húmedas consecutivas con peso de 272 g (fuera del estándar de 250 g) ingresando a carro de secado.',
  evidence: `Planilla de control de peso en húmedo (${C.REG_QUALITY}) y lectura de balanza electrónica.`,
  impact: 3,
  probability: 2,
  immediateAction:
    'Retener el carro antes del horno, devolver las 18 bandejas a la cuba de pulpado (reproceso 100%) y reajustar válvula de agua.',
  rcaMethod: '5 porqués',
  rcaChain:
    '1. ¿Por qué pesaron 272 g? Porque la pasta tenía exceso de fibra Kraft densa.\n2. ¿Por qué tenía exceso de Kraft? Porque no se ajustó agua tras cambiar lote de recorte.\n3. ¿Por qué no se detectó en la primera bandeja? Porque el operador pesó recién al completar el carro.',
  rootCause: 'Falta de verificación obligatoria en las primeras 3 bandejas de cada bache tras el ajuste de consistencia.',
  actions: [
    {
      action: `Incorporar control obligatorio en las 3 primeras bandejas de cada bache dentro de ${C.PROCEDURE}`,
      resp: 'Encargado de Producción y Mantenimiento',
      due: '2027-04-10',
    },
    {
      action: 'Reforzar instrucción práctica de ajuste agua/fibra a operadores de ambos turnos',
      resp: 'Encargado de Producción y Mantenimiento',
      due: '2027-04-15',
    },
  ],
  verificationMethod: 'Observación directa y control de 10 turnos consecutivos sin desvíos de peso húmedo.',
  plannedVerificationDate: '2027-05-05',
};

export const FINDING_STATUSES = ['Pendiente', 'En tratamiento', 'En verificación', 'Cerrado'];
