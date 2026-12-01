// Datos generales de la empresa, entrevistas y paneles de respaldo (TFI Ecopack S.A.)
import { DOC_CODES as C, DOC_URLS as U } from './docCodes.js';

export const PRESENTATION_META = {
  company: 'Ecopack S.A.',
  location: 'San Pablo, Lules, Tucumán',
  founded: 1984,
  subjectPlaceholder: 'Cátedra Sistemas de Gestión de la Calidad - UTN-FRT',
  teamPlaceholders: [
    'Brandán Alella, Lourdes Micaela',
    'Coronel Arrieta, Ana Milena',
    'Ferreyra, Bernabé',
    'Giordano, Giuliano',
    'Guzman, Mauro Emir',
    'Maneff, Ana',
    'Sosa, Ariana Valentina',
  ],
  docLinks: [
    {
      code: C.TFI,
      label: 'Documento Final Integrador (Google Docs)',
      href: U.TFI,
    },
    {
      code: C.PROCESS_SHEET,
      label: 'Ficha Técnica de Proceso',
      href: U.PROCESS_SHEET,
    },
    {
      code: C.PROCEDURE,
      label: 'Ficha Técnica de Procedimiento',
      href: U.PROCEDURE,
    },
    {
      code: 'BPMN-GEN',
      label: 'Diagrama BPMN del Proceso (Google Drive)',
      href: U.BPMN_PROCESS,
    },
    {
      code: 'BPMN-SUB',
      label: 'Diagrama BPMN del Subproceso Salidas NC (ap. 8.7)',
      href: U.BPMN_SUBPROCESS,
    },
    {
      code: C.RISKS,
      label: 'Matriz de Riesgos y Oportunidades',
      href: U.RISKS,
    },
    {
      code: C.OBJECTIVES,
      label: 'Matriz de Objetivos e Indicadores (6 FIIN)',
      href: U.OBJECTIVES,
    },
    {
      code: C.SURVEY_TRAINING,
      label: 'Encuesta de Detección de Necesidades de Capacitación',
      href: U.SURVEY_TRAINING,
    },
    {
      code: C.SURVEY_CUSTOMER,
      label: 'Encuesta de Satisfacción del Cliente (Google Forms)',
      href: U.SURVEY_CUSTOMER,
    },
    {
      code: C.SUPPLIERS,
      label: 'Selección y Evaluación de Proveedores',
      href: U.SUPPLIERS,
    },
    {
      code: C.AUDIT_PROGRAM,
      label: 'Programa Anual de Auditorías 2027',
      href: U.AUDIT_PROGRAM,
    },
    {
      code: C.AUDIT_PLAN,
      label: 'Plan de Auditoría Interna',
      href: U.AUDIT_PLAN,
    },
    {
      code: C.AUDIT_CHECKLIST,
      label: 'Lista de Verificación (29 ítems)',
      href: U.AUDIT_CHECKLIST,
    },
    {
      code: C.FINDINGS_FORM,
      label: 'Ficha de Hallazgos y Acciones Correctivas',
      href: U.FINDINGS_FORM,
    },
    {
      code: C.FINDINGS_MATRIX,
      label: 'Matriz de Registro y Seguimiento de Hallazgos',
      href: U.FINDINGS_MATRIX,
    },
  ],
};

// Bloque 1: Quién es Ecopack S.A.
export const COMPANY_FACTS = [
  {
    metric: '1984',
    label: 'Año de fundación (empresa familiar industrial en San Pablo, Tucumán)',
  },
  {
    metric: '9.000.000',
    label: 'Bolsas de papel/mes de capacidad instalada (azucarero, alimenticio, fast food, carbón)',
  },
  {
    metric: '120.000',
    label: 'Maples de huevo/mes por turno (30×30 cm, 30 cavidades, 2 turnos de 8 h)',
  },
  {
    metric: 'ISO 9001:2015',
    label: 'Alcance del TFI: Proceso clave de Producción de Maples de Huevo hasta almacenamiento',
  },
];

export const COMPANY_MILESTONES = [
  {
    year: '1984',
    detail: 'Inicio artesanal elaborando bolsas con papel reciclado de azúcar en desuso.',
  },
  {
    year: '1994–1998',
    detail: 'Incorporación de las dos primeras bolseras automáticas de fondo americano e impresión flexográfica.',
  },
  {
    year: '2002–2007',
    detail: 'Importación de tres máquinas de fondo cuadrado y línea alemana de 4 colores en alta definición.',
  },
  {
    year: 'Actualidad',
    detail: 'Referente del norte argentino y aprovechamiento circular de recortes propios mediante pulpa moldeada.',
  },
];

// Respaldo 2: Misión, Visión y Valores (sincronizado con pagina1.html)
export const IDENTITY_DATA = {
  isoRef: 'ISO 9001:2015 (Cap. 4: 4.1 y Cap. 5: 5.1, 5.2)',
  mission:
    'Ecopack S.A. es una empresa familiar dedicada a la confección de bolsas de papel reciclables y soluciones de empaque ecológico. Brinda a sus clientes productos pensados para sus necesidades en un marco de respeto por el medio ambiente, optimizando la eficiencia de sus negocios mediante envases seguros, competitivos y sustentables.',
  vision:
    'Ser una empresa referente que crezca continuamente a nivel regional y nacional en el mercado de envases biodegradables y reciclables, manteniendo un crecimiento continuo en volumen de producción y capacidad tecnológica, con el objetivo de generar un cambio sustentable en la manera de hacer negocios en la industria.',
  values: [
    {
      name: 'Compromiso ambiental',
      desc: 'Promover el uso responsable de los recursos y reducir los impactos ambientales negativos.',
    },
    {
      name: 'Sustentabilidad',
      desc: 'Equilibrar el crecimiento económico con la responsabilidad ambiental y social mediante envases ecológicos.',
    },
    {
      name: 'Calidad',
      desc: 'Asegurar el cumplimiento de las especificaciones y los requisitos de los clientes.',
    },
    {
      name: 'Orientación al cliente',
      desc: 'Comprender y satisfacer sus necesidades y expectativas.',
    },
    {
      name: 'Compromiso social',
      desc: 'Contribuir al desarrollo económico y social de la comunidad de San Pablo y mantener relaciones responsables con las partes interesadas.',
    },
    {
      name: 'Mejora continua',
      desc: 'Buscar constantemente oportunidades para optimizar procesos, productos y recursos.',
    },
    {
      name: 'Valores familiares y calidad humana',
      desc: 'Promover el respeto, la confianza, la responsabilidad y el compromiso propios de una empresa familiar.',
    },
  ],
};

// Respaldo 3: Leyes, Normas y Regulaciones
export const LEGAL_DATA = [
  {
    norm: 'Ley 19.587 y Decreto 351/79',
    scope: 'Higiene y Seguridad en el Trabajo',
    application:
      'Uso obligatorio de EPP, cúteres de seguridad tipo uña para atado, prevención térmica junto a hornos y ventilación en planta.',
  },
  {
    norm: 'Ley 24.557',
    scope: 'Riesgos del Trabajo (ART)',
    application: 'Cobertura de accidentes laborales y enfermedades profesionales del personal de planta.',
  },
  {
    norm: 'Ley 25.675',
    scope: 'Protección del Medio Ambiente',
    application: 'Gestión responsable del reciclado de mermas propias y cuidado ambiental en la Comuna de San Pablo.',
  },
  {
    norm: 'Clasificación: Envases Secundarios',
    scope: 'Regulación sanitaria / inocuidad',
    application:
      'Al no tener contacto directo con alimentos (las bolsas llevan envoltorios primarios internos), no aplica regulación de inocuidad alimentaria directa.',
  },
  {
    norm: 'Certificación FSC (en proveedores)',
    scope: 'Trazabilidad de materia prima',
    application:
      'El papel provisto cuenta con certificación FSC de origen responsable; no implica certificación FSC directa de Ecopack S.A.',
  },
];

// Respaldo 4: Mapa de Procesos Organizacional (Primer Nivel) + aclaración estricta del alcance del TFI
export const PROCESS_MAP_DATA = {
  scopeNote:
    'Aclaración de alcance del TFI (ISO 9001:2015, ap. 4.3): el Mapa de Primer Nivel representa a toda Ecopack S.A. (incluyendo Entrega al cliente). Sin embargo, el SGC diseñado en este TFI abarca exclusivamente el proceso clave de Producción de Maples de Huevo, desde la recepción y dosificación de recortes hasta el almacenamiento en pallets en depósito (no incluye Ventas ni Entrega al cliente, y se excluye ap. 8.3 Diseño y desarrollo).',
  strategic: [
    {
      id: 'direccion',
      name: 'Dirección y Planificación Estratégica',
      desc: 'Dirección general, asignación de recursos, evaluación de riesgos de contexto y revisiones por la dirección (ISO 9001:2015, ap. 5.1 y 9.3).',
    },
    {
      id: 'sgc',
      name: 'Sistema de Gestión de la Calidad',
      desc: 'Diseño, mantenimiento y mejora del SGC, cumplimiento de la política, objetivos, control de no conformidades y auditorías internas.',
    },
  ],
  key: [
    {
      id: 'recepcion',
      name: 'Recepción y Control de Insumos',
      inTfiScope: true,
      desc: 'Inspección y verificación de materias primas entrantes (recortes Kraft, diario, revista, aditivos e hilo) antes de liberarse a producción.',
    },
    {
      id: 'bolsas-cuadrado',
      name: 'Producción de Bolsas Fondo Cuadrado',
      inTfiScope: false,
      desc: 'Confección industrial de bolsas de fondo cuadrado con impresión flexográfica de alta definición (fuera del alcance directo del TFI).',
    },
    {
      id: 'bolsas-americano',
      name: 'Producción de Bolsas Fondo Americano',
      inTfiScope: false,
      desc: 'Confección industrial de bolsas de fondo americano para azúcar, carbón y comercio (fuera del alcance directo del TFI).',
    },
    {
      id: 'maples',
      name: 'Producción de Maples de Huevo ★',
      focus: true,
      inTfiScope: true,
      desc: `Proceso foco del TFI (${C.PROCESS_SHEET} / ${C.PROCEDURE}): reciclaje de mermas y recortes de papel en bandejas de pulpa moldeada (30×30 cm, 30 cavidades).`,
    },
    {
      id: 'almacenamiento',
      name: 'Almacenamiento',
      inTfiScope: true,
      desc: 'Límite final del alcance del TFI: resguardo en depósito de pallets terminados (3.200 maples/pallet), control de stock e identificación de lotes.',
    },
    {
      id: 'entrega',
      name: 'Entrega al Cliente',
      inTfiScope: false,
      desc: 'Logística de despacho y entrega al cliente a nivel organizacional. Excluida del alcance del SGC de Producción de Maples de Huevo en este TFI.',
    },
  ],
  supportInternal: ['Compras', 'Recursos Humanos', 'Mantenimiento', 'Ventas'],
  supportExternal: ['Asesoría Legal', 'Asesoría Contable', 'Asesoría Calidad', 'Marketing', 'Soporte Técnico'],
};

// Bloque 2: Entrevistas (Diagnóstico real con la empresa y consulta de auditoría)
export const INTERVIEWS_SUMMARY = [
  {
    id: 'certificacion-previa',
    tag: '1. Certificación previa',
    title: 'Experiencia previa con ISO 9001',
    quote:
      '“Cuando se fue Lautaro intentamos seguir un año más, pero si no hacés el control el día que llega el camión o la mercadería, los desvíos se vuelven una bola de nieve.”',
    points: [
      'Implementaron ISO 9001 desde cero junto a la consultora externa GCM, que además realizaba auditorías internas trimestrales previas a la certificación.',
      'Dejaron la certificación formal tras la partida al exterior de su responsable interno (Lautaro) debido al costo de auditorías externas (honorarios y viáticos desde Buenos Aires) y a que sus clientes actuales no la exigen.',
      'El aprendizaje dejó mejoras reales vigentes: controles por muestreo en línea, instalación de bacha de lavado y reemplazo de cuchillos por cúteres de seguridad.',
    ],
  },
  {
    id: 'estado-actual',
    tag: '2. Estado actual',
    title: 'Prácticas vigentes sin registro formal',
    quote:
      '“Aunque no tengamos el certificado vigente, ante un reclamo seguimos trazando qué papel se usó, qué día y quién operó, pero con menos protocolo escrito.”',
    points: [
      'En bolseras conservan filtros de control y trazabilidad ante reclamos, pero con documentación simplificada.',
      'El proceso de Maples de Huevo nació como unidad recicladora de bolsas defectuosas con logos (que legalmente deben destruirse) y funcionó sin estandarización documental ni registro formal bajo ISO.',
      'Los desafíos económicos (precio del gas natural en hornos y escasez de recortes de diario) se abordan en el SGC como riesgos operativos críticos que condicionan la continuidad y rentabilidad del proceso.',
    ],
  },
  {
    id: 'futuro-sgc',
    tag: '3. Proyección futura',
    title: 'Ordenamiento documental y digitalización',
    quote:
      '“Si un cliente grande nos vuelve a exigir ISO 9001, ya sabemos que requiere constancia diaria: hoy nos interesa apoyarnos en herramientas digitales claras y livianas.”',
    points: [
      'La Dirección reconoce que certificar tiene sentido económico cuando respalda contratos de mayor escala, pero que la disciplina diaria es indispensable.',
      `El TFI cubre exactamente esa brecha: formaliza el proceso de Maples de Huevo (${C.PROCESS_SHEET} / ${C.PROCEDURE}), define responsabilidades, indicadores, auditoría interna (${C.AUDIT_PROGRAM}, ${C.AUDIT_PLAN}, ${C.AUDIT_CHECKLIST}) y acciones correctivas (${C.FINDINGS_FORM}).`,
      'Además, sienta las bases documentales para centralizar planillas digitales y acompañar la evaluación de hallazgos con un asistente SGC.',
    ],
  },
];

// Respaldo 5: Partes Interesadas (sincronizado con pagina1.html)
export const STAKEHOLDERS_DATA = [
  {
    actor: 'Dirección / Accionistas',
    desc: 'Decisiones estratégicas e inversiones (Alta Dirección y socios propietarios).',
    n: 'Rentabilidad, sostenibilidad financiera, uso eficiente de recursos y cumplimiento legal.',
    e: 'Crecimiento continuo de la producción, expansión de mercado y prestigio de marca.',
  },
  {
    actor: 'Personal interno',
    desc: 'Procesos productivos y administrativos en relación de dependencia.',
    n: 'Salario en término, estabilidad laboral, seguridad e higiene, buen ambiente laboral y EPP.',
    e: 'Reconocimiento por desempeño, oportunidades de desarrollo y capacitación.',
  },
  {
    actor: 'Clientes',
    desc: 'Industrias azucareras, fraccionadoras, fast food, comercios y sector avícola.',
    n: 'Producto resistente según especificaciones, entrega en plazo y precio competitivo.',
    e: 'Producto sustentable, asesoramiento personalizado y flexibilidad.',
  },
  {
    actor: 'Proveedores',
    desc: 'Abastecedores de materias primas, insumos, repuestos y servicios.',
    n: 'Cumplimiento de condiciones y plazos de pago acordados.',
    e: 'Información ordenada sobre compras y continuidad comercial a largo plazo.',
  },
  {
    actor: 'Comunidad de San Pablo',
    desc: 'Instituciones y entorno social local de la planta.',
    n: 'Operación sin contaminación ambiental, ruidos molestos ni residuos peligrosos.',
    e: 'Prioridad de empleo local y colaboración con el desarrollo social.',
  },
  {
    actor: 'Ente regulador',
    desc: 'Autoridad comunal de San Pablo y organismos de control.',
    n: 'Autorizaciones actualizadas y apego a la legislación ambiental y laboral.',
    e: 'Buena comunicación y participación en actualización normativa.',
  },
  {
    actor: 'Consultora GCM',
    desc: 'Asesoría externa especializada en Sistemas de Gestión de la Calidad.',
    n: 'Acompañamiento con información clara, acceso oportuno a registros y apertura a correcciones.',
    e: 'Compromiso efectivo de Ecopack S.A. con el sostenimiento y la certificación.',
  },
];

// Respaldo 6: FODA completo (sincronizado con swotData de pagina1.html: 6 F, 5 O, 6 D, 9 A)
export const SWOT_DATA = {
  F: [
    { label: 'Atención personalizada', detail: 'Flexibilidad y atención personalizada según necesidades del cliente.' },
    { label: 'Experiencia técnica', detail: 'Personal experimentado y con conocimientos técnicos de la maquinaria.' },
    { label: 'Capacidad instalada', detail: 'Elevada capacidad instalada de producción (9M bolsas/mes).' },
    { label: 'Empresa familiar', detail: 'Empresa familiar atendida por sus dueños con conocimiento del negocio.' },
    { label: 'Maples de papel recuperado', detail: 'Capacidad de fabricación de maples de huevo con pulpa moldeada obtenida del papel sobrante.' },
    { label: 'Maplera versátil', detail: 'Versatilidad de la máquina maplera para fabricar otros productos de pulpa moldeada.' },
  ],
  O: [
    { label: 'Tendencia ecológica', detail: 'Tendencia ecológica a nivel mundial debido al impacto ambiental.' },
    { label: 'Mercado fast food', detail: 'Creciente mercado de fast food y demanda de empaques biodegradables.' },
    { label: 'Ubicación estratégica', detail: 'Ubicación estratégica para acceder a mercados regionales.' },
    { label: 'Demanda avícola', detail: 'Creciente demanda de maples por parte del sector avícola.' },
    { label: 'Nuevos clientes', detail: 'Posibilidad de ampliar la cartera de clientes.' },
  ],
  D: [
    { label: 'Cartera limitada', detail: 'Cartera de productos limitada.' },
    { label: 'Relaciones laborales', detail: 'Dificultades en la gestión de las relaciones laborales.' },
    { label: 'Acceso a la planta', detail: 'Complicada accesibilidad a la planta por calles en mal estado.' },
    { label: 'Capacidad subutilizada', detail: 'Subutilización de la capacidad productiva debido a la limitada disponibilidad de materia prima.' },
    { label: 'Dependencia del gas', detail: 'Dependencia exclusiva del gas natural en los hornos de secado.' },
    { label: 'Dependencia del papel', detail: 'Fuerte dependencia de recortes de papel.' },
  ],
  A: [
    { label: 'Uso de plásticos', detail: 'Mutación del cliente hacia el uso de productos plásticos.' },
    { label: 'Importaciones', detail: 'Nuevas competencias por apertura de importaciones.' },
    { label: 'Inestabilidad del mercado', detail: 'Situación socioeconómica e inestabilidad del mercado.' },
    { label: 'Altas temperaturas', detail: 'Cambio climático y altas temperaturas en verano.' },
    { label: 'Inflación y costos', detail: 'Inflación y aumento de los costos de producción.' },
    { label: 'Variación del sector avícola', detail: 'Variaciones en la actividad del sector avícola.' },
    { label: 'Insumos en dólares', detail: 'Dependencia de insumos cotizados en dólares.' },
    { label: 'Escasez de recortes', detail: 'Escasez de recortes de papel por la digitalización de los diarios.' },
    { label: 'Costo de energía', detail: 'Costo de energía en Tucumán frente a competidores subsidiados.' },
  ],
};

// Respaldo 7: Matriz de Riesgos y Oportunidades (GRIE-SGC-RYO-01, valores exactos)
export const RISKS_INITIAL = [
  {
    id: 'R1',
    source: 'FODA',
    title: 'Disminución de ventas por la situación socioeconómica',
    i: 3,
    p: 3,
    action: 'Analizar costos; resignar márgenes puntuales; trasladar bajas impositivas; buscar nuevos clientes.',
  },
  {
    id: 'R2',
    source: 'FODA',
    title: 'Problemas productivos por altas temperaturas en planta',
    i: 3,
    p: 3,
    action: 'Ventiladores e indumentaria; evaluar horarios rotativos en verano; planificar compra de engrudos por corto vencimiento.',
  },
  {
    id: 'R3',
    source: 'Partes Int.',
    title: 'Baja del personal por accidentes laborales',
    i: 1,
    p: 3,
    action: 'Proveer EPP; señalización de seguridad; capacitaciones en Higiene y Seguridad; mantenimiento de infraestructura.',
  },
  {
    id: 'R4',
    source: 'FODA',
    title: 'Posible pérdida de clientes por cartera de productos limitada',
    i: 2,
    p: 2,
    action: 'Analizar demandas del mercado; evaluar nuevos diseños y medidas; diversificar aprovechando capacidad.',
  },
  {
    id: 'R5',
    source: 'Partes Int.',
    title: 'Reclamos y pérdida de clientes por incumplimiento de requisitos',
    i: 2,
    p: 3,
    action: 'Puesta a punto de máquinas antes de producir; diseños legibles acordados y documentados con el cliente.',
  },
  {
    id: 'R6',
    source: 'Partes Int.',
    title: 'Falta de insumos o servicios por incumplimientos de pago',
    i: 1,
    p: 3,
    action: 'Seguimiento estricto del cronograma de pagos a proveedores.',
  },
  {
    id: 'R7',
    source: 'Partes Int.',
    title: 'Denuncias o multas relacionadas con requisitos ambientales',
    i: 1,
    p: 3,
    action: 'Reciclar/enfardar desperdicios para papeleras; asegurar materia prima con certificación ambiental (FSC).',
  },
  {
    id: 'R8',
    source: 'FODA',
    title: 'Pérdida de rentabilidad por mutación del cliente a plástico',
    i: 2,
    p: 2,
    action: 'Mejorar precio de venta; incorporar nuevas calidades de papel; campaña ecológica contra el plástico.',
  },
  {
    id: 'R9',
    source: 'Partes Int.',
    title: 'Personal poco competente en puestos operativos críticos',
    i: 2,
    p: 2,
    action: 'Desarrollo y seguimiento del plan de formación anual.',
  },
  {
    id: 'R10',
    source: 'FODA',
    title: 'Interrupción productiva por falta o escasez de recortes de papel',
    i: 3,
    p: 3,
    action: 'Identificar proveedores alternativos de recortes; fijar stock mínimo; controlar disponibilidad periódica.',
  },
  {
    id: 'R11',
    source: 'FODA',
    title: 'Interrupción del secado térmico por falta de gas natural o costos',
    i: 1,
    p: 3,
    action: 'Mantenimiento preventivo de hornos; procedimiento ante cortes; evaluar alternativas energéticas viables.',
  },
  {
    id: 'R12',
    source: 'FODA',
    title: 'Interrupciones productivas por fallas en la maquinaria',
    i: 2,
    p: 3,
    action: 'Plan de mantenimiento preventivo; stock de repuestos críticos; registro de fallas y tiempos de parada.',
  },
  {
    id: 'OP1',
    source: 'FODA',
    title: 'Aprovechar la tendencia hacia productos ecológicos',
    i: 2,
    p: 1,
    action: 'Campaña ecológica de concientización sobre el impacto del plástico.',
  },
  {
    id: 'OP2',
    source: 'FODA',
    title: 'Crecimiento de demanda en el mercado Fast Food',
    i: 3,
    p: 3,
    action: 'Nuevas medidas de bolsas; marketing orientado al rubro; contacto con grandes distribuidores de Buenos Aires.',
  },
  {
    id: 'OP3',
    source: 'FODA',
    title: 'Ampliar cartera avícola con comercialización de maples de huevo',
    i: 2,
    p: 2,
    action: 'Identificar clientes avícolas; promocionar maples reciclados; evaluar capacidad sin comprometer calidad.',
  },
  {
    id: 'OP4',
    source: 'Partes Int.',
    title: 'Incorporar clientes que valoran el cuidado ambiental',
    i: 2,
    p: 2,
    action: 'Compras a proveedores certificados y marketing digital ambiental.',
  },
  {
    id: 'OP5',
    source: 'FODA',
    title: 'Diversificación de pulpa moldeada con la capacidad de la maplera',
    i: 2,
    p: 3,
    action: 'Analizar demanda de otros productos moldeados; evaluar viabilidad técnica y económica de nuevos moldes.',
  },
];

// Respaldo 9: Política de Calidad y Objetivos (IOBJ-SGC-OBJC-01 + 6 FIIN)
export const QUALITY_POLICY = {
  intro:
    'Nuestra experiencia y profesionalidad en fabricación y suministro de envases ecológicos avalan nuestro compromiso con la calidad, la sustentabilidad y la economía circular, priorizando el enfoque al cliente bajo 6 compromisos innegociables:',
  commitments: [
    'Cumplimiento legal y reglamentario',
    'Desarrollo y competencia del talento humano',
    'Sostenibilidad ambiental y gestión de recursos',
    'Satisfacer requisitos y expectativas',
    'Compromiso social local (San Pablo)',
    'Mejora continua',
  ],
};

export const OBJECTIVES_MATRIX = [
  {
    commitment: '1. Cumplimiento Legal',
    objective: 'Asegurar actualización normativa legal, ambiental y laboral.',
    formula: '(Dv / Da) × 100',
    target: '90% al día',
    freq: 'Semestral',
    resp: 'Administración',
    code: C.OBJECTIVES,
  },
  {
    commitment: '2. Talento Humano',
    objective: 'Ejecutar capacitación en seguridad, competencias y buenas prácticas.',
    formula: 'Ejec = He/Hp | Asist = Pa/Pc | Comp = Pc/Pt',
    target: '75% hs, 80% asist., ≥ 95% competencia',
    freq: 'Trimestral',
    resp: 'Personal / Prod. y Mant.',
    code: C.FIIN_COMPER,
  },
  {
    commitment: '3. Sostenibilidad y Recursos',
    objective: 'Valorizar mermas en maplera y asegurar disponibilidad operativa.',
    formula: 'Aprov = (Mr/Mt)×100 | Disp = (He/Hp)×100 | Scrap = Bd/Bt',
    target: '≥ 80% pulpa, ≥ 90% disp., ≤ 6% scrap',
    freq: 'Mensual',
    resp: 'Producción y Mantenimiento',
    code: `${C.FIIN_MERMAS} / ${C.FIIN_DISP}`,
  },
  {
    commitment: '4. Satisfacción de Requisitos',
    objective: 'Garantizar conformidad del maple, cumplimiento por turno y satisfacción.',
    formula: 'Conf = Mc/Mi | Cumpl = Pr/Pp | Satisf = Ps/Pm',
    target: '≥ 95% maples, ≥ 90% turno, ≥ 80% encuesta',
    freq: 'Mensual / Anual',
    resp: 'Prod. y Mant. / Ventas',
    code: `${C.FIIN_CONF} / ${C.FIIN_PROD}`,
  },
  {
    commitment: '5. Compromiso Social Local',
    objective: 'Priorizar contratación de residentes de San Pablo.',
    formula: '(Ol / Ot) × 100',
    target: '≥ 70% local',
    freq: 'Semestral',
    resp: 'Personal / RRHH',
    code: C.OBJECTIVES,
  },
  {
    commitment: '6. Mejora Continua',
    objective: 'Resolver desvíos y hallazgos con acciones correctivas sostenibles.',
    formula: '(Nc / Nt) × 100',
    target: '≥ 80% en ≤ 45 días',
    freq: 'Semestral',
    resp: 'Calidad / SGC',
    code: C.FIIN_CEF,
  },
];

// Simulador de los 4 indicadores operativos de la línea de maples (datos de pagina1.html + códigos vigentes de docCodes.js)
export const OPERATIONAL_INDICATORS = [
  {
    id: 'conf',
    code: C.FIIN_CONF,
    name: 'Conformidad de los maples fabricados',
    numVar: 'Mc',
    denVar: 'Mi',
    numLabel: 'Maples conformes',
    denLabel: 'Total de maples inspeccionados',
    defaultNum: 115200,
    defaultDen: 120000,
    target: 95,
    step: 1,
    subset: true,
    frequency: 'Medición diaria, análisis mensual',
    source: `Planillas digitales de producción (${C.REG_DAILY}) y registros de control de calidad (${C.REG_QUALITY}).`,
    action: 'Identificar defectos frecuentes, revisar pulpado, moldeado y secado y ajustar parámetros.',
    detail: 'Porcentaje de bandejas que cumplen 30×30 cm, 100 g ± 5 g e integridad estructural.',
    docUrl: U.FIIN_CONF,
  },
  {
    id: 'disp',
    code: C.FIIN_DISP,
    name: 'Disponibilidad operativa de línea',
    numVar: 'He',
    denVar: 'Hp',
    numLabel: 'Horas efectivas de operación',
    denLabel: 'Horas programadas de turno',
    defaultNum: 148,
    defaultDen: 160,
    target: 90,
    step: 0.5,
    subset: true,
    frequency: 'Medición diaria por turno, análisis mensual',
    source: `Planilla de producción diaria (${C.REG_DAILY}) y registro de novedades de mantenimiento.`,
    action: `Revisar mantenimiento preventivo y stock de repuestos críticos; evaluar apertura en ${C.FINDINGS_FORM} ante fallas recurrentes.`,
    detail: 'He = Hp − horas de parada no programada. Se excluyen limpiezas programadas y falta de demanda.',
    docUrl: U.FIIN_DISP,
  },
  {
    id: 'merma',
    code: C.FIIN_MERMAS,
    name: 'Aprovechamiento de mermas reutilizables',
    numVar: 'Mr',
    denVar: 'Mt',
    numLabel: 'kg de mermas reincorporadas',
    denLabel: 'kg totales de mermas aptas',
    defaultNum: 850,
    defaultDen: 1000,
    target: 80,
    step: 1,
    subset: true,
    frequency: 'Medición y análisis mensuales',
    source: 'Planillas de producción, registros de mermas y pesaje en planta.',
    action: 'Revisar almacenamiento, clasificación de restos y reincorporación al pulpado.',
    detail: 'No incluir residuos contaminados ni materiales que comprometan la calidad de la pulpa.',
    docUrl: U.FIIN_MERMAS,
  },
  {
    id: 'prod',
    code: C.FIIN_PROD,
    name: 'Cumplimiento de producción por turno',
    numVar: 'Pr',
    denVar: 'Pp',
    numLabel: 'Maples conformes paletizados',
    denLabel: 'Maples planificados en el período',
    defaultNum: 112000,
    defaultDen: 120000,
    target: 90,
    step: 100,
    subset: false,
    frequency: 'Medición diaria por turno, análisis mensual',
    source: `Planilla electrónica de producción diaria (${C.REG_DAILY}).`,
    action: 'Analizar paradas no programadas y reprogramar turnos o mantenimiento preventivo.',
    detail: 'Capacidad estándar: 120.000 maples/turno; 3.200 maples por pallet.',
    docUrl: U.FIIN_PROD,
  },
];

// Respaldo 11 y 12: RRHH y Fichas de Puesto (4 fichas vigentes en doc/, incluyendo FIPT-RRHH-RPAUD-04)
export const JOB_ROLES = [
  {
    code: C.JOB_ENPYM,
    shortLabel: 'Encargado Prod. y Mant.',
    title: 'Encargado de Producción y Mantenimiento',
    headcount: '1 persona (08–13 h y 14–17 h)',
    reportsTo: 'Dirección (supervisa a Operadores y Auxiliar)',
    functions: [
      'Puesta en marcha de la producción y supervisión de la maplera y los operadores.',
      'Plan anual de mantenimiento preventivo, mantenimiento correctivo y control de pañol.',
      'Presupuestos y compras asociadas a reparaciones o tercerización.',
    ],
    requirements:
      'Título secundario y conocimientos de mecánica (excluyentes). 3 años de experiencia. Liderazgo y decisiones basadas en evidencia.',
    docUrl: U.JOB_ENPYM,
  },
  {
    code: C.JOB_AUXM,
    shortLabel: 'Auxiliar Mantenimiento',
    title: 'Auxiliar de Mantenimiento',
    headcount: '1 persona (08–13 h y 14–17 h)',
    reportsTo: 'Encargado de Producción y Mantenimiento',
    functions: [
      'Asistir en mantenimiento preventivo/correctivo para asegurar el funcionamiento de equipos.',
      'Registrar intervenciones de mantenimiento, controlar stock de repuestos y reportar anomalías.',
    ],
    requirements: 'Título secundario (no excluyente). Proactividad, organización y resolución de problemas.',
    docUrl: U.JOB_AUXM,
  },
  {
    code: C.JOB_OPLIN,
    shortLabel: 'Operador de Línea',
    title: 'Operador de Línea',
    headcount: '4 personas (2 por turno, 2 turnos de 8 h)',
    reportsTo: 'Encargado de Producción y Mantenimiento',
    functions: [
      `Operar dosificación, pulpado, moldeo y secado según procedimiento ${C.PROCEDURE}.`,
      'Verificar peso húmedo (250 g), control visual/dimensional (30×30 cm, 100 g ± 5 g) e informar fallas.',
      'Autoridad para detener la producción si algo sale fuera de especificación.',
    ],
    requirements:
      'Título secundario y 1 año en industria (no excluyentes). Atención al detalle, respeto por EPP y compañerismo.',
    docUrl: U.JOB_OPLIN,
  },
  {
    code: C.JOB_RPAUD,
    shortLabel: 'Resp. Programa Auditoría',
    title: 'Responsable del Programa de Auditoría',
    headcount: 'Rol designado del SGC',
    reportsTo: 'Encargado de Calidad',
    functions: [
      'Definir alcance/extensión del programa, evaluar riesgos (ISO 19011, punto 5.3) y coordinar al equipo auditor externo.',
      `Asegurar recursos, elaborar y conservar programa (${C.AUDIT_PROGRAM}), plan (${C.AUDIT_PLAN}), checklist (${C.AUDIT_CHECKLIST}) e informes, y seguir cierres de NC y OBS.`,
    ],
    requirements:
      'Título terciario/universitario (Ing. Industrial, Sistemas, Química, Admin. o Gestión de Calidad) y 2 años en calidad.',
    docUrl: null,
  },
];

// Respaldo 13: Plan y Encuesta de Capacitación (10 preguntas completas según pagina1.html) + Satisfacción
export const TRAINING_SURVEY = {
  code: C.SURVEY_TRAINING,
  docUrl: U.SURVEY_TRAINING,
  roles: ['Encargado de Producción y Mantenimiento', 'Auxiliar de Mantenimiento', 'Operador de Línea'],
  scaleLevels: ['Muy conforme', 'Conforme', 'Poco conforme', 'Nada conforme'],
  scaleQuestions: [
    '¿Cuenta con las herramientas, la información y el nivel de autonomía necesarios para hacer bien su trabajo?',
    '¿Las instalaciones proveen todos los medios necesarios para desempeñar sus actividades correctamente?',
    '¿Las instalaciones cuentan con las medidas de seguridad necesarias para desempeñar sus actividades?',
    '¿Recibe retroalimentación clara y constructiva por parte de su superior para mejorar su labor?',
  ],
  openQuestions: [
    '¿Qué etapa del proceso considera que presenta mayor dificultad o dudas operativas y por qué?',
    '¿En qué temas o tareas específicas siente que necesita recibir capacitación para realizar su trabajo de manera más eficiente y segura?',
    '¿Qué dificultades encuentra en el día a día que le impiden cumplir estrictamente con los controles de calidad exigidos?',
    '¿Qué riesgos o condiciones de trabajo en el sector de producción considera que deberían reforzarse en un taller de capacitación?',
  ],
  surveyEvalQuestions: [
    '¿Considera que esta encuesta fue útil para expresar sus necesidades de capacitación? (Sí / No / Parcialmente)',
    '¿Qué aspectos modificaría, eliminaría o incorporaría para mejorarla? (Opcional)',
  ],
  planColumns: [
    'Nº',
    'Área',
    'Actividad',
    'Objetivo',
    'Fecha inicio',
    'Duración',
    'Estado (Planificada / Realizada / Cancelada)',
    '¿Fue eficaz? (S/N)',
    'Observaciones',
  ],
};

export const CUSTOMER_SATISFACTION = {
  code: C.SURVEY_CUSTOMER,
  docUrl: U.SURVEY_CUSTOMER,
  isoRef: 'ISO 9001:2015 (Cap. 9, inciso 9.1.2)',
  summary:
    'Encuesta digital anual (Google Forms) para evaluar percepción de calidad y resistencia del producto, cumplimiento de plazos, asesoramiento y respuesta ante observaciones, con meta ≥ 80% de satisfacción (Objetivo 4) y retroalimentación directa a Revisión por la Dirección y Acciones Correctivas.',
};

// Respaldo 14: Proveedores Críticos, criterios PROD-COM-SYEP-01 v01 y 8 evaluaciones simuladas (pagina1.html)
export const CRITICAL_SUPPLIERS = [
  {
    item: 'Recortes de papel (Kraft, diario, revista)',
    suppliers: 'Merma interna Ecopack, Celulose Irani S.A., Klabin S.A., Papelera Tucumán',
    contingency: 'Stock de seguridad, aprovechamiento de recortes propios y proveedores alternativos aprobados.',
    mode: `Evaluación cuantitativa (${C.SUPPLIERS})`,
  },
  {
    item: 'Repuestos hidráulicos',
    suppliers: 'MICRO',
    contingency: 'Stock de repuestos críticos en pañol y proveedores alternativos.',
    mode: `Evaluación cuantitativa (${C.SUPPLIERS})`,
  },
  {
    item: 'Aditivos incorporados en producción',
    suppliers: 'Proveedor Químico Regional (en homologación)',
    contingency: 'Stock de seguridad y evaluación de alternativos mediante ficha técnica y muestra.',
    mode: 'Homologación + Evaluación anual',
  },
  {
    item: 'Agua para pulpado',
    suppliers: 'SAT SAPEM',
    contingency: 'Evaluar tanque de reserva industrial en planta.',
    mode: 'Monopolio público (contingencia operativa)',
  },
  {
    item: 'Energía eléctrica',
    suppliers: 'EDET S.A.',
    contingency: 'Evaluar grupo electrógeno y procedimiento de parada segura.',
    mode: 'Monopolio público (contingencia operativa)',
  },
  {
    item: 'Gas natural para hornos',
    suppliers: 'Naturgy NOA S.A. (ex GASNOR)',
    contingency: 'Mantenimiento de hornos, parada segura y evaluación de alternativas energéticas.',
    mode: 'Monopolio público (contingencia operativa)',
  },
];

export const SUPPLIER_METHOD = {
  code: C.SUPPLIERS,
  version: 'v01 (02/12/2026)',
  docUrl: U.SUPPLIERS,
  initialCriteria: [
    { key: 'cal', label: '1. Calidad ofrecida', low: 'No cumple especificaciones internas', high: 'Cumple especificaciones internas' },
    { key: 'pre', label: '2. Precio competente', low: 'Precio no competitivo', high: 'Precio acorde' },
    { key: 'mar', label: '3. Prestigio / trayectoria', low: 'Sin antecedentes comprobables', high: 'Trayectoria comprobable' },
    { key: 'amb', label: '4. Cumplimiento ambiental / FSC', low: 'Sin evidencias suficientes', high: 'Evidencias ambientales vigentes' },
  ],
  annualCriteria: [
    { key: 'ent', label: '1. Tiempo de entrega', h1: 'Incumplimiento pactado', h5: 'Cumplimiento parcial', h10: 'Cumplimiento total' },
    { key: 'cal', label: '2. Calidad / servicio', h1: '> 4 reclamos anuales', h5: '2 a 4 reclamos anuales', h10: '< 2 reclamos anuales' },
    { key: 'rec', label: '3. Respuesta a reclamos', h1: 'Sin respuestas', h5: 'Tardías o incompletas', h10: 'Rápidas y conformes' },
    { key: 'amb', label: '4. Cumplimiento ambiental / FSC', h1: 'Incumple o faltan evidencias', h5: 'Obligatorios con deficiencias', h10: 'Evidencias actualizadas' },
    { key: 'asi', label: '5. Asistencia técnica', h1: 'No presta asistencia', h5: 'Solo ante insistencia', h10: 'Rápida ante solicitud' },
  ],
};

// 8 proveedores críticos con evaluación simulada 2026 (extraídos de seedCriticalV9 en pagina1.html)
export const SIMULATED_SUPPLIERS = [
  {
    id: 'PV-001',
    name: 'Celulose Irani S.A.',
    supply: 'Recortes de papel (Kraft, diario, revista)',
    monopoly: false,
    evalType: 'eval',
    date: '2026-11-10',
    complaints: 'No',
    scores: { ent: '10', cal: '10', rec: 'NA', amb: '10', asi: 'NA' },
    naReasons: { rec: 'No se registraron reclamos en el período.', asi: 'No se requirió asistencia técnica.' },
    evidence: 'Registros de recepción conformes, órdenes de compra y documentación ambiental vigente.',
    actions: 'Mantener al proveedor aprobado y continuar con los controles de recepción.',
  },
  {
    id: 'PV-002',
    name: 'Klabin S.A.',
    supply: 'Recortes de papel (Kraft, diario, revista)',
    monopoly: false,
    evalType: 'eval',
    date: '2026-11-10',
    complaints: 'Sí',
    scores: { ent: '5', cal: '5', rec: '10', amb: '10', asi: 'NA' },
    naReasons: { asi: 'No se requirió asistencia técnica durante el período.' },
    evidence: 'Entregas con demoras, dos reclamos resueltos satisfactoriamente y certificaciones ambientales vigentes.',
    actions: 'Solicitar mejoras en plazos de entrega y reforzar controles de recepción.',
  },
  {
    id: 'PV-003',
    name: 'Papelera Tucumán',
    supply: 'Recortes de papel (Kraft, diario, revista)',
    monopoly: false,
    evalType: 'eval',
    date: '2026-11-10',
    complaints: 'Sí',
    scores: { ent: '5', cal: '5', rec: '1', amb: '10', asi: 'NA' },
    naReasons: { asi: 'No se solicitó asistencia técnica durante el período.' },
    evidence: 'Entregas fuera de plazo y tres reclamos por materia prima no conforme, sin respuesta.',
    actions: 'Informar incumplimientos, solicitar plan de mejora y verificar implementación.',
  },
  {
    id: 'PV-004',
    name: 'SAT SAPEM',
    supply: 'Agua para pulpado',
    monopoly: true,
    evalType: 'eval',
    date: '2026-11-12',
    complaints: 'No',
    scores: { ent: '5', cal: '10', rec: 'NA', amb: '10', asi: 'NA' },
    naReasons: { rec: 'No se efectuaron reclamos en el período.', asi: 'No se requirió asistencia técnica.' },
    evidence: 'Controles de calidad del agua y registros de interrupciones ocasionales.',
    actions: 'Control de suministro y evaluar tanque de reserva industrial (sin baja comercial por monopolio).',
  },
  {
    id: 'PV-005',
    name: 'EDET S.A.',
    supply: 'Energía eléctrica',
    monopoly: true,
    evalType: 'eval',
    date: '2026-11-12',
    complaints: 'Sí',
    scores: { ent: '5', cal: '5', rec: '5', amb: '10', asi: 'NA' },
    naReasons: { asi: 'No se requirió asistencia técnica específica.' },
    evidence: 'Interrupciones eléctricas, tres reclamos por deficiencias del suministro y respuestas tardías.',
    actions: 'Evaluar grupo electrógeno y procedimiento de parada segura (sin baja comercial por monopolio).',
  },
  {
    id: 'PV-006',
    name: 'Naturgy NOA S.A. (ex GASNOR)',
    supply: 'Gas natural para hornos',
    monopoly: true,
    evalType: 'eval',
    date: '2026-11-12',
    complaints: 'No',
    scores: { ent: '10', cal: '10', rec: 'NA', amb: '10', asi: 'NA' },
    naReasons: { rec: 'No se registraron reclamos.', asi: 'No fue necesario solicitar asistencia técnica.' },
    evidence: 'Continuidad del suministro de gas natural y documentación de cumplimiento ambiental.',
    actions: 'Mantener control de suministro y evaluar alternativas energéticas para hornos.',
  },
  {
    id: 'PV-007',
    name: 'MICRO',
    supply: 'Repuestos hidráulicos',
    monopoly: false,
    evalType: 'eval',
    date: '2026-11-15',
    complaints: 'Sí',
    scores: { ent: '1', cal: '1', rec: '1', amb: '5', asi: '1' },
    naReasons: {},
    evidence: 'Incumplimientos reiterados en entrega, cinco reclamos sin respuesta y falta de asistencia técnica.',
    actions: 'Notificar plazo de 30 días para regularizar y evaluar proveedores alternativos de repuestos.',
  },
  {
    id: 'PV-008',
    name: 'Proveedor Químico Regional (homologación)',
    supply: 'Aditivos incorporados en producción',
    monopoly: false,
    evalType: 'alta',
    date: '2026-11-20',
    complaints: '',
    scores: { cal: '10', pre: '10', mar: '1', amb: '10' },
    naReasons: {},
    evidence: 'Fichas técnicas de aditivos, muestras conformes, cotización competitiva y documentación ambiental; sin antecedentes comprobables aún.',
    actions: 'Dar de alta (3 de 4 parámetros con 10 pts = 75%) y controlar primeras entregas.',
  },
];
