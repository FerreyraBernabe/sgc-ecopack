// Datos generales de la empresa, entrevistas y paneles de respaldo (TFI Ecopack S.A.)

export const PRESENTATION_META = {
  company: "Ecopack S.A.",
  location: "San Pablo, Lules, Tucumán",
  founded: 1984,
  subjectPlaceholder:
    "[Materia: Cátedra Sistemas de Gestión de la Calidad - UTN-FRT]",
  teamPlaceholders: [
    "[Coronel Arrieta, Ana Milena]",
    "[Brandán Alella, Lourdes Micaela]",
    "[Ferreyra, Bernabé]",
    "[Giordano, Giuliano]",
    "[Guzman, Mauro Emir]",
    "[Maneff, Ana]",
    "[Sosa, Ariana Valentina]",
  ],
  docLinks: [
    {
      code: "TFI-DOC",
      label: "Documento Final Integrador (Word / Docs)",
      href: "#placeholder-tfi-doc",
    },
    {
      code: "PROC-PYM-PMH-01",
      label: "Ficha Técnica de Proceso",
      href: "#placeholder-proc",
    },
    {
      code: "PROD-PYM-PMH-01",
      label: "Ficha Técnica de Procedimiento",
      href: "#placeholder-prod",
    },
    {
      code: "GRIE-SGC-RYO-01",
      label: "Matriz de Riesgos y Oportunidades",
      href: "#placeholder-grie",
    },
    {
      code: "IOBJ-SGC-OBJC-01",
      label: "Matriz de Objetivos e Indicadores (6 FIIN)",
      href: "#placeholder-iobj",
    },
    {
      code: "PROD-COM-SYEP-01",
      label: "Selección y Evaluación de Proveedores",
      href: "#placeholder-syep",
    },
    {
      code: "PROG-SGC-AUDMH-01",
      label: "Programa Anual de Auditorías 2027",
      href: "#placeholder-prog",
    },
    {
      code: "PLAN-SGC-AUDMH-01",
      label: "Plan de Auditoría Interna",
      href: "#placeholder-plan",
    },
    {
      code: "LV-SGC-AUDMH-01",
      label: "Lista de Verificación (29 ítems)",
      href: "#placeholder-lv",
    },
    {
      code: "REG-SGC-HALL-01",
      label: "Ficha de Hallazgos y Acciones Correctivas",
      href: "#placeholder-hall",
    },
    {
      code: "MAT-SGC-RYSH-01",
      label: "Matriz de Registro y Seguimiento de Hallazgos",
      href: "#placeholder-rysh",
    },
  ],
};

// Bloque 1: Quién es Ecopack S.A.
export const COMPANY_FACTS = [
  {
    metric: "1984",
    label:
      "Año de fundación (empresa familiar industrial en San Pablo, Tucumán)",
  },
  {
    metric: "9.000.000",
    label:
      "Bolsas de papel/mes de capacidad instalada (azucarero, alimenticio, fast food, carbón)",
  },
  {
    metric: "120.000",
    label:
      "Maples de huevo/mes por turno (30×30 cm, 30 cavidades, 2 turnos de 8 h)",
  },
  {
    metric: "ISO 9001:2015",
    label:
      "Alcance del TFI: Proceso clave de Producción de Maples de Huevo hasta almacenamiento",
  },
];

export const COMPANY_MILESTONES = [
  {
    year: "1984",
    detail:
      "Inicio artesanal elaborando bolsas con papel reciclado de azúcar en desuso.",
  },
  {
    year: "1994–1998",
    detail:
      "Incorporación de las dos primeras bolseras automáticas de fondo americano e impresión flexográfica.",
  },
  {
    year: "2002–2007",
    detail:
      "Importación de tres máquinas de fondo cuadrado y línea alemana de 4 colores en alta definición.",
  },
  {
    year: "Actualidad",
    detail:
      "Referente del norte argentino y aprovechamiento circular de recortes propios mediante pulpa moldeada.",
  },
];

// Respaldo 2: Misión, Visión y Valores
export const IDENTITY_DATA = {
  isoRef: "ISO 9001:2015 (Cap. 4: 4.1 y Cap. 5: 5.1, 5.2)",
  mission:
    "Ecopack S.A. es una empresa familiar dedicada a la confección de bolsas de papel reciclables y soluciones de empaque ecológico. Brinda a sus clientes productos pensados para sus necesidades en un marco de respeto por el medio ambiente, optimizando la eficiencia de sus negocios mediante envases seguros, competitivos y sustentables.",
  vision:
    "Ser una empresa referente que crezca continuamente a nivel regional y nacional en el mercado de envases biodegradables y reciclables, manteniendo un crecimiento continuo en volumen de producción y capacidad tecnológica, con el objetivo de generar un cambio sustentable en la manera de hacer negocios en la industria.",
  values: [
    {
      name: "Comprometidos ambientales",
      desc: "Promover el uso responsable de los recursos y reducir los impactos ambientales negativos.",
    },
    {
      name: "Sustentabilidad",
      desc: "Equilibrar el crecimiento económico con la responsabilidad ambiental y social mediante envases ecológicos.",
    },
    {
      name: "Calidad",
      desc: "Asegurar el cumplimiento de las especificaciones y los requisitos de los clientes.",
    },
    {
      name: "Orientación al cliente",
      desc: "Comprender y satisfacer sus necesidades y expectativas.",
    },
    {
      name: "Compromiso social",
      desc: "Contribuir al desarrollo económico y social de la comunidad de San Pablo.",
    },
    {
      name: "Mejora continua",
      desc: "Buscar constantemente oportunidades para optimizar procesos, productos y recursos.",
    },
    {
      name: "Valores familiares y calidad humana",
      desc: "Preservar el respeto, la confianza, la responsabilidad y el compromiso.",
    },
  ],
};

// Respaldo 3: Leyes, Normas y Regulaciones
export const LEGAL_DATA = [
  {
    norm: "Ley 19.587 y Decreto 351/79",
    scope: "Higiene y Seguridad en el Trabajo",
    application:
      "Uso obligatorio de EPP, cúteres de seguridad tipo uña para atado, prevención térmica junto a hornos y ventilación en planta.",
  },
  {
    norm: "Ley 24.557",
    scope: "Riesgos del Trabajo (ART)",
    application:
      "Cobertura de accidentes laborales y enfermedades profesionales del personal de planta.",
  },
  {
    norm: "Ley 25.675",
    scope: "Protección del Medio Ambiente",
    application:
      "Gestión responsable del reciclado de mermas propias y cuidado ambiental en la Comuna de San Pablo.",
  },
  {
    norm: "Clasificación: Envases Secundarios",
    scope: "Regulación sanitaria / inocuidad",
    application:
      "Al no tener contacto directo con alimentos (las bolsas llevan envoltorios primarios internos), no aplica regulación de inocuidad alimentaria directa.",
  },
  {
    norm: "Certificación FSC (en proveedores)",
    scope: "Trazabilidad de materia prima",
    application:
      "El papel provisto cuenta con certificación FSC de origen responsable; no implica certificación FSC directa de Ecopack S.A.",
  },
];

// Respaldo 4: Mapa de Procesos (Primer Nivel)
export const PROCESS_MAP_DATA = {
  strategic: [
    {
      name: "Planificación Estratégica",
      desc: "Dirección general, asignación de recursos, evaluación de riesgos de contexto y revisiones por la dirección.",
    },
    {
      name: "Sistema de Gestión de la Calidad",
      desc: "Diseño, mantenimiento y mejora del SGC, cumplimiento de la política, control de no conformidades y auditorías internas.",
    },
  ],
  key: [
    {
      name: "Recepción y Control de Insumos",
      desc: "Inspección y verificación de materias primas entrantes antes de liberarse a producción.",
    },
    {
      name: "Producción de Bolsas Fondo Cuadrado",
      desc: "Confección industrial de bolsas de fondo cuadrado con impresión de alta definición.",
    },
    {
      name: "Producción de Bolsas Fondo Americano",
      desc: "Confección industrial de bolsas de fondo americano con impresión de alta definición.",
    },
    {
      name: "Producción de Maples de Huevo ★",
      desc: "Proceso foco del TFI: reciclaje de desperdicios de papel para transformarlos en bandejas de pulpa moldeada (alcance hasta almacenamiento).",
    },
    {
      name: "Almacenamiento",
      desc: "Gestión de depósito, resguardo de pallets terminados, control de stock y trazabilidad de lotes.",
    },
  ],
  supportInternal: ["Compras", "Recursos Humanos", "Mantenimiento", "Ventas"],
  supportExternal: [
    "Asesoría Legal",
    "Asesoría Contable",
    "Asesoría Calidad (GCM)",
    "Marketing",
    "Soporte Técnico IT",
  ],
};

// Bloque 2: Entrevistas (Diagnóstico real con la empresa y consulta de auditoría)
export const INTERVIEWS_SUMMARY = [
  {
    id: "certificacion-previa",
    tag: "1. Certificación previa",
    title: "Experiencia previa con ISO 9001",
    quote:
      "“Cuando se fue Lautaro intentamos seguir un año más, pero si no hacés el control el día que llega el camión o la mercadería, los desvíos se vuelven una bola de nieve.”",
    points: [
      "Implementaron ISO 9001 desde cero junto a la consultora externa GCM, que además realizaba auditorías internas trimestrales previas a la certificación.",
      "Dejaron la certificación formal tras la partida al exterior de su responsable interno (Lautaro) debido al costo de auditorías externas (honorarios y viáticos desde Buenos Aires) y a que sus clientes actuales no la exigen.",
      "El aprendizaje dejó mejoras reales vigentes: controles por muestreo en línea, instalación de bacha de lavado y reemplazo de cuchillos por cúteres de seguridad.",
    ],
  },
  {
    id: "estado-actual",
    tag: "2. Estado actual",
    title: "Prácticas vigentes sin registro formal",
    quote:
      "“Aunque no tengamos el certificado vigente, ante un reclamo seguimos trazando qué papel se usó, qué día y quién operó, pero con menos protocolo escrito.”",
    points: [
      "En bolseras conservan filtros de control y trazabilidad ante reclamos, pero con documentación simplificada.",
      "El proceso de Maples de Huevo nació como unidad recicladora de bolsas defectuosas con logos (que legalmente deben destruirse) y funcionó sin estandarización documental ni registro formal bajo ISO.",
      "Los desafíos económicos (precio del gas natural en hornos y escasez de recortes de diario) se abordan en el SGC como riesgos operativos críticos que condicionan la continuidad y rentabilidad del proceso.",
    ],
  },
  {
    id: "futuro-sgc",
    tag: "3. Proyección futura",
    title: "Ordenamiento documental y digitalización",
    quote:
      "“Si un cliente grande nos vuelve a exigir ISO 9001, ya sabemos que requiere constancia diaria: hoy nos interesa apoyarnos en herramientas digitales claras y livianas.”",
    points: [
      "La Dirección reconoce que certificar tiene sentido económico cuando respalda contratos de mayor escala, pero que la disciplina diaria es indispensable.",
      "El TFI cubre exactamente esa brecha: formaliza el proceso de Maples de Huevo (PROC-PYM-PMH-01 / PROD-PYM-PMH-01), define responsabilidades, indicadores, auditoría interna (PROG/PLAN/LV-SGC-AUDMH-01) y acciones correctivas (REG-SGC-HALL-01).",
      "Además, sienta las bases documentales para centralizar planillas digitales y evolucionar hacia una API de registro y seguimiento.",
    ],
  },
];

// Respaldo 5: Partes Interesadas
export const STAKEHOLDERS_DATA = [
  {
    actor: "Dirección / Accionistas",
    desc: "Socios propietarios y Alta Dirección.",
    e: "Crecimiento continuo de producción, expansión comercial y prestigio de marca.",
    n: "Rentabilidad sostenible, uso eficiente de recursos y cumplimiento legal.",
  },
  {
    actor: "Personal interno",
    desc: "Trabajadores operativos y administrativos en relación de dependencia.",
    e: "Reconocimiento por desempeño, oportunidades de desarrollo y capacitación.",
    n: "Salario en término, estabilidad laboral, seguridad e higiene, buen clima y EPP.",
  },
  {
    actor: "Clientes",
    desc: "Industrias azucareras, fraccionadoras, fast food, comercios y productores avícolas.",
    e: "Producto sustentable, asesoramiento personalizado de diseño y flexibilidad.",
    n: "Confección resistente acorde a especificaciones, entrega en plazo y precio competitivo.",
  },
  {
    actor: "Proveedores",
    desc: "Abastecedores de materias primas, insumos y repuestos.",
    e: "Información organizada y anticipada de compras y relación continua a largo plazo.",
    n: "Cumplimiento de condiciones, plazos y totalidad de pagos acordados.",
  },
  {
    actor: "Comuna de San Pablo",
    desc: "Instituciones y entorno social local de la planta.",
    e: "Prioridad de empleo local y colaboración con el desarrollo comunitario.",
    n: "Operación sin contaminación ambiental, ruidos molestos ni residuos peligrosos.",
  },
  {
    actor: "Ente regulador de San Pablo",
    desc: "Autoridad comunal reguladora de la actividad industrial.",
    e: "Buena comunicación y actualización normativa.",
    n: "Habilitación municipal/industrial vigente y apego a legislación laboral y ambiental.",
  },
  {
    actor: "Consultora GCM",
    desc: "Consultora externa especializada en sistemas de gestión.",
    e: "Compromiso efectivo de Ecopack para sostener estándares y recertificar.",
    n: "Información clara, acceso oportuno a registros y apertura para implementar correcciones.",
  },
];

// Respaldo 6: FODA
export const SWOT_DATA = {
  F: [
    "Flexibilidad y atención personalizada según necesidades del cliente.",
    "Personal experimentado con conocimiento técnico de la maquinaria.",
    "Elevada capacidad instalada de producción (9M bolsas/mes).",
    "Empresa familiar atendida por sus dueños con dominio del negocio.",
    "Fabricación de maples con pulpa moldeada aprovechando merma propia.",
    "Versatilidad de la máquina maplera para otros productos moldeados.",
  ],
  O: [
    "Tendencia ecológica global y demanda de empaques biodegradables.",
    "Crecimiento del mercado fast food y delivery.",
    "Ubicación estratégica para mercados regionales del NOA.",
    "Demanda de maples en el sector avícola y ampliación de cartera.",
  ],
  D: [
    "Cartera de productos limitada y fuerte dependencia de recortes de papel.",
    "Dificultades en la gestión de relaciones laborales.",
    "Accesibilidad compleja a planta por calles en mal estado.",
    "Subutilización de capacidad por disponibilidad de materia prima.",
    "Dependencia exclusiva de gas natural en los hornos de secado.",
  ],
  A: [
    "Mutación del cliente hacia envases plásticos y apertura de importaciones.",
    "Inflación, inestabilidad económica e insumos cotizados en dólares.",
    "Escasez de recortes por digitalización de diarios.",
    "Altas temperaturas en verano y costo energético en Tucumán frente a competidores subsidiados.",
  ],
};

// Respaldo 7: Matriz de Riesgos y Oportunidades (GRIE-SGC-RYO-01, valores exactos del Excel)
export const RISKS_INITIAL = [
  {
    id: "R1",
    source: "FODA",
    title: "Disminución de ventas por la situación socioeconómica",
    i: 3,
    p: 3,
    action:
      "Analizar costos; resignar márgenes puntuales; trasladar bajas impositivas; buscar nuevos clientes.",
  },
  {
    id: "R2",
    source: "FODA",
    title: "Problemas productivos por altas temperaturas en planta",
    i: 3,
    p: 3,
    action:
      "Ventiladores e indumentaria; evaluar horarios rotativos en verano; planificar compra de engrudos por corto vencimiento.",
  },
  {
    id: "R3",
    source: "Partes Int.",
    title: "Baja del personal por accidentes laborales",
    i: 1,
    p: 3,
    action:
      "Proveer EPP; señalización de seguridad; capacitaciones en Higiene y Seguridad; mantenimiento de infraestructura.",
  },
  {
    id: "R4",
    source: "FODA",
    title: "Posible pérdida de clientes por cartera de productos limitada",
    i: 2,
    p: 2,
    action:
      "Analizar demandas del mercado; evaluar nuevos diseños y medidas; diversificar aprovechando capacidad.",
  },
  {
    id: "R5",
    source: "Partes Int.",
    title: "Reclamos y pérdida de clientes por incumplimiento de requisitos",
    i: 2,
    p: 3,
    action:
      "Puesta a punto de máquinas antes de producir; diseños legibles acordados y documentados con el cliente.",
  },
  {
    id: "R6",
    source: "Partes Int.",
    title: "Falta de insumos o servicios por incumplimientos de pago",
    i: 1,
    p: 3,
    action: "Seguimiento estricto del cronograma de pagos a proveedores.",
  },
  {
    id: "R7",
    source: "Partes Int.",
    title: "Denuncias o multas relacionadas con requisitos ambientales",
    i: 1,
    p: 3,
    action:
      "Reciclar/enfardar desperdicios para papeleras; asegurar materia prima con certificación ambiental (FSC).",
  },
  {
    id: "R8",
    source: "FODA",
    title: "Pérdida de rentabilidad por mutación del cliente a plástico",
    i: 2,
    p: 2,
    action:
      "Mejorar precio de venta; incorporar nuevas calidades de papel; campaña ecológica contra el plástico.",
  },
  {
    id: "R9",
    source: "Partes Int.",
    title: "Personal poco competente en puestos operativos críticos",
    i: 2,
    p: 2,
    action: "Desarrollo y seguimiento del plan de formación anual.",
  },
  {
    id: "R10",
    source: "FODA",
    title: "Interrupción productiva por falta o escasez de recortes de papel",
    i: 3,
    p: 3,
    action:
      "Identificar proveedores alternativos de recortes; fijar stock mínimo; controlar disponibilidad periódica.",
  },
  {
    id: "R11",
    source: "FODA",
    title: "Interrupción del secado térmico por falta de gas natural o costos",
    i: 1,
    p: 3,
    action:
      "Mantenimiento preventivo de hornos; procedimiento ante cortes; evaluar alternativas energéticas viables (ej. biodigestor/solar).",
  },
  {
    id: "R12",
    source: "FODA",
    title: "Interrupciones productivas por fallas en la maquinaria",
    i: 2,
    p: 3,
    action:
      "Plan de mantenimiento preventivo; stock de repuestos críticos; registro de fallas y tiempos de parada.",
  },
  {
    id: "OP1",
    source: "FODA",
    title: "Aprovechar la tendencia hacia productos ecológicos",
    i: 2,
    p: 1,
    action:
      "Campaña ecológica de concientización sobre el impacto del plástico.",
  },
  {
    id: "OP2",
    source: "FODA",
    title: "Crecimiento de demanda en el mercado Fast Food",
    i: 3,
    p: 3,
    action:
      "Nuevas medidas de bolsas; marketing orientado al rubro; contacto con grandes distribuidores de Buenos Aires.",
  },
  {
    id: "OP3",
    source: "FODA",
    title: "Ampliar cartera avícola con comercialización de maples de huevo",
    i: 2,
    p: 2,
    action:
      "Identificar clientes avícolas; promocionar maples reciclados; evaluar capacidad sin comprometer calidad.",
  },
  {
    id: "OP4",
    source: "Partes Int.",
    title: "Incorporar clientes que valoran el cuidado ambiental",
    i: 2,
    p: 2,
    action: "Compras a proveedores certificados y marketing digital ambiental.",
  },
  {
    id: "OP5",
    source: "FODA",
    title: "Diversificación de pulpa moldeada con la capacidad de la maplera",
    i: 2,
    p: 3,
    action:
      "Analizar demanda de otros productos moldeados; evaluar viabilidad técnica y económica de nuevos moldes.",
  },
];

// Respaldo 9: Política de Calidad y Objetivos (IOBJ-SGC-OBJC-01 + 6 FIIN)
export const QUALITY_POLICY = {
  intro:
    "Nuestra experiencia y profesionalidad en fabricación y suministro de envases ecológicos avalan nuestro compromiso con la calidad, la sustentabilidad y la economía circular, priorizando el enfoque al cliente bajo 6 compromisos innegociables:",
  commitments: [
    "Cumplimiento legal y reglamentario",
    "Desarrollo y competencia del talento humano",
    "Sostenibilidad ambiental y gestión de recursos",
    "Satisfacer requisitos y expectativas",
    "Compromiso social local (San Pablo)",
    "Mejora continua",
  ],
};

export const OBJECTIVES_MATRIX = [
  {
    commitment: "1. Cumplimiento Legal",
    objective: "Asegurar actualización normativa legal, ambiental y laboral.",
    formula: "(Dv / Da) × 100",
    target: "90% al día",
    freq: "Semestral",
    resp: "Administración",
    code: "IOBJ-SGC-OBJC-01",
  },
  {
    commitment: "2. Talento Humano",
    objective:
      "Ejecutar capacitación en seguridad, competencias y buenas prácticas.",
    formula: "Ejec = He/Hp | Asist = Pa/Pc | Comp = Pc/Pt",
    target: "75% hs, 80% asist., ≥ 95% competencia",
    freq: "Trimestral",
    resp: "Personal / Prod. y Mant.",
    code: "FIIN-SGC-COMPER-01",
  },
  {
    commitment: "3. Sostenibilidad y Recursos",
    objective:
      "Valorizar mermas en maplera y asegurar disponibilidad operativa.",
    formula: "Aprov = (Mr/Mt)×100 | Disp = (He/Hp)×100 | Scrap = Bd/Bt",
    target: "≥ 80% pulpa, ≥ 90% disp., ≤ 6% scrap",
    freq: "Mensual",
    resp: "Producción y Mantenimiento",
    code: "FIIN-PYM-AMR-01 / FIIN-PYM-DISP-01",
  },
  {
    commitment: "4. Satisfacción de Requisitos",
    objective:
      "Garantizar conformidad del maple, cumplimiento por turno y satisfacción.",
    formula: "Conf = Mc/Mi | Cumpl = Pr/Pp | Satisf = Ps/Pm",
    target: "≥ 95% maples, ≥ 90% turno, ≥ 80% encuesta",
    freq: "Mensual / Anual",
    resp: "Prod. y Mant. / Ventas",
    code: "FIIN-PYM-MHCONF-01 / FIIN-PYM-CPROD-01",
  },
  {
    commitment: "5. Compromiso Social Local",
    objective: "Priorizar contratación de residentes de San Pablo.",
    formula: "(Ol / Ot) × 100",
    target: "≥ 70% local",
    freq: "Semestral",
    resp: "Personal / RRHH",
    code: "IOBJ-SGC-OBJC-01",
  },
  {
    commitment: "6. Mejora Continua",
    objective:
      "Resolver desvíos y hallazgos con acciones correctivas sostenibles.",
    formula: "(Nc / Nt) × 100",
    target: "≥ 80% en ≤ 45 días",
    freq: "Semestral",
    resp: "Calidad / SGC",
    code: "FIIN-SGC-CEF-01",
  },
];

// Respaldo 11 y 12: RRHH y Fichas de Puesto (4 fichas reales)
export const JOB_ROLES = [
  {
    code: "FIPT-RRHH-ENPYM-01",
    title: "Encargado de Producción y Mantenimiento",
    headcount: "1 persona (08–13 h y 14–17 h)",
    reportsTo: "Dirección (supervisa a Operadores y Auxiliar)",
    functions: [
      "Puesta en marcha de la producción y supervisión de la maplera y los operadores.",
      "Plan anual de mantenimiento preventivo, mantenimiento correctivo y control de pañol.",
      "Presupuestos y compras asociadas a reparaciones o tercerización.",
    ],
    requirements:
      "Título secundario y conocimientos de mecánica (excluyentes). 3 años de experiencia. Liderazgo y decisiones basadas en evidencia.",
  },
  {
    code: "FIPT-RRHH-AUXM-01",
    title: "Auxiliar de Mantenimiento",
    headcount: "1 persona (08–13 h y 14–17 h)",
    reportsTo: "Encargado de Producción y Mantenimiento",
    functions: [
      "Asistir en mantenimiento preventivo/correctivo para asegurar el funcionamiento de equipos.",
      "Registrar intervenciones de mantenimiento, controlar stock de repuestos y reportar anomalías.",
    ],
    requirements:
      "Título secundario (no excluyente). Proactividad, organización y resolución de problemas.",
  },
  {
    code: "FIPT-RRHH-OPLIN-01",
    title: "Operador de Línea",
    headcount: "4 personas (2 por turno, 2 turnos de 8 h)",
    reportsTo: "Encargado de Producción y Mantenimiento",
    functions: [
      "Operar dosificación, pulpado, moldeo y secado según procedimiento PROD-PYM-PMH-01.",
      "Verificar peso húmedo (250 g), control visual/dimensional (30×30 cm, 100 g ± 5 g) e informar fallas.",
      "Autoridad para detener la producción si algo sale fuera de especificación.",
    ],
    requirements:
      "Título secundario y 1 año en industria (no excluyentes). Atención al detalle, respeto por EPP y compañerismo.",
  },
  {
    code: "FIPT-RRHH-RPAUD-04",
    title: "Responsable del Programa de Auditoría",
    headcount: "Rol designado del SGC",
    reportsTo: "Encargado de Calidad",
    functions: [
      "Definir alcance/extensión del programa, evaluar riesgos (ISO 19011, punto 5.3) y contratar al equipo auditor externo.",
      "Asegurar recursos, elaborar y conservar programas/planes/checklists/informes y seguir cierres de NC y OBS.",
    ],
    requirements:
      "Título terciario/universitario (Ing. Industrial, Sistemas, Química, Admin. o Gestión de Calidad) y 2 años en calidad.",
  },
];

// Respaldo 13: Plan y Encuesta de Capacitación + Satisfacción
export const TRAINING_SURVEY = {
  code: "ENC-RRHH-DNCAP-01",
  scaleQuestions: [
    "¿Cuenta con herramientas, información y autonomía para hacer bien su trabajo?",
    "¿Las instalaciones proveen todos los medios necesarios para desempeñar sus actividades?",
    "¿Las instalaciones cuentan con las medidas de seguridad necesarias?",
    "¿Recibe retroalimentación clara y constructiva de su superior?",
  ],
  openQuestions: [
    "¿Qué etapa de fabricación de maples presenta mayor dificultad o dudas operativas?",
    "¿En qué temas o tareas específicas necesita capacitación para trabajar más seguro y eficiente?",
    "¿Qué dificultades diarias impiden cumplir estrictamente los controles de calidad?",
    "¿Qué riesgos o condiciones en producción deberían reforzarse en un taller?",
  ],
  planColumns: [
    "Nº",
    "Área",
    "Actividad",
    "Objetivo",
    "Fecha inicio",
    "Duración",
    "Estado (Planificada / Realizada / Cancelada)",
    "¿Fue eficaz? (S/N)",
    "Observaciones",
  ],
};

export const CUSTOMER_SATISFACTION = {
  code: "ENC-SGC-SATC-01",
  isoRef: "ISO 9001:2015 (Cap. 9, inciso 9.1.2)",
  summary:
    "Encuesta digital anual (Google Forms) para evaluar percepción de calidad y resistencia del producto, cumplimiento de plazos, asesoramiento y respuesta ante observaciones, con meta ≥ 80% de satisfacción (Objetivo 4) y retroalimentación directa a Revisión por la Dirección y Acciones Correctivas.",
};

// Respaldo 14: Proveedores Críticos y Evaluación (PROD-COM-SYEP-01)
export const CRITICAL_SUPPLIERS = [
  {
    item: "Recortes de papel (Kraft, diario, revista)",
    suppliers:
      "Merma interna Ecopack, Celulose Irani S.A., Klabin S.A., Papelera Tucumán",
    contingency:
      "Stock de seguridad, aprovechamiento de recortes propios y proveedores alternativos aprobados.",
    mode: "Evaluación cuantitativa (PROD-COM-SYEP-01)",
  },
  {
    item: "Repuestos hidráulicos",
    suppliers: "MICRO",
    contingency:
      "Stock de repuestos críticos en pañol y proveedores alternativos.",
    mode: "Evaluación cuantitativa (PROD-COM-SYEP-01)",
  },
  {
    item: "Aditivos incorporados en producción",
    suppliers: "Proveedor Químico Regional (en homologación)",
    contingency:
      "Stock de seguridad y evaluación de alternativos mediante ficha técnica y muestra.",
    mode: "Homologación + Evaluación anual",
  },
  {
    item: "Agua para pulpado",
    suppliers: "SAT SAPEM",
    contingency: "Evaluar tanque de reserva industrial en planta.",
    mode: "Monopolio público (contingencia operativa)",
  },
  {
    item: "Energía eléctrica",
    suppliers: "EDET S.A.",
    contingency: "Evaluar grupo electrógeno y procedimiento de parada segura.",
    mode: "Monopolio público (contingencia operativa)",
  },
  {
    item: "Gas natural para hornos",
    suppliers: "Naturgy NOA S.A. (ex GASNOR)",
    contingency:
      "Mantenimiento de hornos, parada segura y evaluación de alternativas energéticas.",
    mode: "Monopolio público (contingencia operativa)",
  },
];
