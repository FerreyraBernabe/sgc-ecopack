# Resumen Integral de Estudio — SGC Ecopack S.A. (TFI)

> **Documento de respaldo completo para estudiar la defensa oral** del Trabajo Final Integrador de la **Cátedra Sistemas de Gestión de la Calidad (UTN-FRT)** sobre el caso real **Ecopack S.A.** (Normas **ISO 9001:2015** e **ISO 19011:2018**).
>
> Este archivo concentra **íntegramente todo el contenido de la aplicación web** más **todas las definiciones, citas textuales, justificaciones, tablas completas y detalles técnicos que se sintetizaron o plegaron en pestañas/acordeones en la interfaz** para mantener la pantalla limpia durante la exposición oral (30–45 minutos).

---

## Equipo Expositor y Reglas de Defensa

- **Integrantes (7):** Brandán Alella, Lourdes Micaela; Coronel Arrieta, Ana Milena; Ferreyra, Bernabé; Giordano, Giuliano; Guzman, Mauro Emir; Maneff, Ana; Sosa, Ariana Valentina.
- **Empresa:** Ecopack S.A. — San Pablo, Departamento de Lules, Tucumán (fundada en **1984**).
- **Reglas clave que siempre deben sostenerse en la exposición:**
  1. **Alcance estricto del SGC del TFI (`ISO 9001:2015, ap. 4.3`):** el diseño del sistema se centra exclusivamente en el proceso clave **Producción de Maples de Huevo**, desde la recepción/dosificación de recortes hasta el **almacenamiento en pallets en depósito** (3.200 maples/pallet). **No** incluye Ventas ni Entrega al cliente (aunque `Entrega al cliente` figura en el Mapa organizacional de Primer Nivel de toda Ecopack S.A.), y **se excluye justificadamente el apartado 8.3 (Diseño y desarrollo)** porque las especificaciones del maple (30×30 cm, 30 cavidades) están fijadas por la matricería instalada.
  2. **Narrativa de continuidad operativa:** nunca decir que el proceso de maples está "parado". El costo del gas natural en hornos, el costo energético y la escasez de recortes de diario se presentan y gestionan como **Riesgos Operativos Críticos** dentro de `GRIE-SGC-RYO-01`, asumiendo que la producción se realiza.
  3. **Códigos vigentes:** todos los códigos están centralizados en `src/data/docCodes.js` alineados con `doc/papeles-de-trabajo/` (`FIIN-PYM-AMR-01`, `PROG-SGC-AUDMH-01`, `PLAN-SGC-AUDMH-01`, `LV-SGC-AUDMH-01`, `FIPT-RRHH-RPAUD-04`, `MAT-SGC-RYSH-01`, etc.).

---

## Acto 1: Empresa (`Ecopack S.A.`) y Contexto Base

### 1.1 Descripción y cifras clave
- **Descripción íntegra (sintetizada en la portada web):** Empresa industrial familiar radicada en San Pablo (Lules, Tucumán) desde 1984. Fabrica bolsas de papel reciclables para los sectores azucarero, alimenticio, gastronómico (fast food) y de carbón, y opera una línea de **pulpa moldeada para maples de huevo** que revaloriza los recortes propios bajo un enfoque de economía circular.
- **Cifras estructurales:**
  - **1984:** Año de fundación (más de 40 años de trayectoria industrial familiar en San Pablo).
  - **9.000.000 bolsas/mes:** Capacidad instalada en líneas de bolsas de papel (fondo americano y fondo cuadrado).
  - **120.000 maples/mes por turno:** Bandejas de 30×30 cm, 30 cavidades, operando en **2 turnos de 8 horas** (6 personas directas en Producción y Mantenimiento).
  - **ISO 9001:2015:** Alcance del TFI en Producción de Maples de Huevo hasta almacenamiento en depósito.

### 1.2 Evolución industrial (plegada en acordeón en la web)
- **1984:** Inicio artesanal elaborando bolsas con papel reciclado de azúcar en desuso.
- **1994–1998:** Incorporación de las dos primeras bolseras automáticas de fondo americano e impresión flexográfica (3 colores).
- **2002–2007:** Importación de tres máquinas de fondo cuadrado y línea alemana de 4 colores en alta definición.
- **Actualidad:** Referente del norte argentino y aprovechamiento circular de recortes propios mediante pulpa moldeada.

### 1.3 Misión, Visión y Valores (`ISO 9001:2015 — Cap. 4: 4.1 y Cap. 5: 5.1, 5.2`)
- **Misión:** *"Ecopack S.A. es una empresa familiar dedicada a la confección de bolsas de papel reciclables y soluciones de empaque ecológico. Brinda a sus clientes productos pensados para sus necesidades en un marco de respeto por el medio ambiente, optimizando la eficiencia de sus negocios mediante envases seguros, competitivos y sustentables."*
- **Visión:** *"Ser una empresa referente que crezca continuamente a nivel regional y nacional en el mercado de envases biodegradables y reciclables, manteniendo un crecimiento continuo en volumen de producción y capacidad tecnológica, con el objetivo de generar un cambio sustentable en la manera de hacer negocios en la industria."*
- **7 Valores organizacionales:**
  1. **Compromiso ambiental:** Promover el uso responsable de los recursos y reducir los impactos ambientales negativos.
  2. **Sustentabilidad:** Equilibrar el crecimiento económico con la responsabilidad ambiental y social mediante envases ecológicos.
  3. **Calidad:** Asegurar el cumplimiento de las especificaciones y los requisitos de los clientes.
  4. **Orientación al cliente:** Comprender y satisfacer sus necesidades y expectativas.
  5. **Compromiso social:** Contribuir al desarrollo económico y social de la comunidad de San Pablo y mantener relaciones responsables con las partes interesadas.
  6. **Mejora continua:** Buscar constantemente oportunidades para optimizar procesos, productos y recursos.
  7. **Valores familiares y calidad humana:** Promover el respeto, la confianza, la responsabilidad y el compromiso propios de una empresa familiar.

### 1.4 Marco Legal y Regulaciones Pertinentes (`ISO 9001:2015 — ap. 4.2 y 8.2.2`)

| Norma / Regulación | Ámbito | Aplicación e impacto operativo en Ecopack S.A. |
| :--- | :--- | :--- |
| **Ley 19.587 y Decreto 351/79** | Higiene y Seguridad en el Trabajo | Uso obligatorio de EPP, cúteres de seguridad tipo uña para atado, prevención térmica junto a hornos y ventilación en planta. |
| **Ley 24.557** | Riesgos del Trabajo (ART) | Cobertura de accidentes laborales y enfermedades profesionales del personal de planta. |
| **Ley 25.675** | Protección del Medio Ambiente | Gestión responsable del reciclado de mermas propias y cuidado ambiental en la Comuna de San Pablo. |
| **Clasificación: Envases Secundarios** | Regulación sanitaria / inocuidad | Al no tener contacto directo con alimentos (las bolsas llevan envoltorios primarios internos), no aplica regulación de inocuidad alimentaria directa. |
| **Certificación FSC (en proveedores)** | Trazabilidad de materia prima | El papel provisto cuenta con certificación FSC de origen responsable; avala la materia prima pero no implica certificación FSC directa de Ecopack S.A. |

### 1.5 Mapa de Procesos Organizacional — Primer Nivel (`ISO 9001:2015 — ap. 4.4`)
- **Entrada:** Necesidades y expectativas de clientes industriales (azucareras, fast food, avícolas) y partes interesadas.
- **4.1 Procesos Estratégicos:**
  - *Dirección y Planificación Estratégica:* Dirección general, asignación de recursos, evaluación de riesgos de contexto y revisiones por la dirección (`ap. 5.1 y 9.3`).
  - *Sistema de Gestión de la Calidad:* Diseño, mantenimiento y mejora del SGC, política, objetivos, control de no conformidades y auditorías internas.
- **4.2 Procesos Claves (Cadena de Valor):**
  - *Recepción y Control de Insumos* **(dentro del alcance TFI):** inspección y verificación de materias primas entrantes antes de producción.
  - *Producción de Bolsas Fondo Cuadrado* *(fuera del alcance TFI)*.
  - *Producción de Bolsas Fondo Americano* *(fuera del alcance TFI)*.
  - *Producción de Maples de Huevo ★* **(FOCO DEL TFI — `PROC-PYM-PMH-01` / `PROD-PYM-PMH-01`)**.
  - *Almacenamiento* **(límite final del alcance TFI):** resguardo de pallets de 3.200 maples, control de stock e identificación de lotes.
  - *Entrega al Cliente* *(presente en el Mapa organizacional de la empresa, excluida del alcance del SGC de maples en este TFI)*.
- **4.3 Procesos de Apoyo:**
  - *Personal propio:* Compras, Recursos Humanos, Mantenimiento y Ventas.
  - *Personal externo (`ap. 8.4`):* Asesoría Legal, Asesoría Contable, Asesoría Calidad, Marketing y Soporte Técnico.
- **Salida:** Satisfacción del cliente (`ap. 9.1.2`).

---

## Acto 2: Entrevistas, Contexto Estratégico y Ciclo PHVA

### 2.1 Síntesis íntegra de las entrevistas (en la web se muestran 1 eje por pestaña)

#### Eje 1: Certificación previa — Experiencia previa con ISO 9001
> **Cita textual:** *“Cuando se fue Lautaro intentamos seguir un año más, pero si no hacés el control el día que llega el camión o la mercadería, los desvíos se vuelven una bola de nieve.”*
- Implementaron ISO 9001 desde cero junto a la consultora externa GCM, que además realizaba auditorías internas trimestrales previas a la certificación.
- Dejaron la certificación formal tras la partida al exterior de su responsable interno (Lautaro) debido al costo de auditorías externas (honorarios y viáticos desde Buenos Aires) y a que sus clientes actuales no la exigen.
- El aprendizaje dejó mejoras reales vigentes: controles por muestreo en línea, instalación de bacha de lavado y reemplazo de cuchillos por cúteres de seguridad.

#### Eje 2: Estado actual — Prácticas vigentes sin registro formal
> **Cita textual:** *“Aunque no tengamos el certificado vigente, ante un reclamo seguimos trazando qué papel se usó, qué día y quién operó, pero con menos protocolo escrito.”*
- En bolseras conservan filtros de control y trazabilidad ante reclamos, pero con documentación simplificada.
- El proceso de Maples de Huevo nació como unidad recicladora de bolsas defectuosas con logos (que legalmente deben destruirse) y funcionó sin estandarización documental ni registro formal bajo ISO.
- Los desafíos económicos (precio del gas natural en hornos y escasez de recortes de diario) se abordan en el SGC como riesgos operativos críticos que condicionan la continuidad y rentabilidad del proceso.

#### Eje 3: Proyección futura — Ordenamiento documental y digitalización
> **Cita textual:** *“Si un cliente grande nos vuelve a exigir ISO 9001, ya sabemos que requiere constancia diaria: hoy nos interesa apoyarnos en herramientas digitales claras y livianas.”*
- La Dirección reconoce que certificar tiene sentido económico cuando respalda contratos de mayor escala, pero que la disciplina diaria es indispensable.
- El TFI cubre exactamente esa brecha: formaliza el proceso de Maples de Huevo (`PROC-PYM-PMH-01` / `PROD-PYM-PMH-01`), define responsabilidades, indicadores, auditoría interna (`PROG-SGC-AUDMH-01`, `PLAN-SGC-AUDMH-01`, `LV-SGC-AUDMH-01`) y acciones correctivas (`REG-SGC-HALL-01`).
- Además, sienta las bases documentales para centralizar planillas digitales y acompañar la evaluación de hallazgos con un asistente SGC.

### 2.2 Partes Interesadas Pertinentes (`ISO 9001:2015 — ap. 4.2`)

| Parte interesada | Descripción | Necesidades (N) | Expectativas (E) |
| :--- | :--- | :--- | :--- |
| **Dirección / Accionistas** | Decisiones estratégicas e inversiones | Rentabilidad, sostenibilidad financiera, uso eficiente de recursos y cumplimiento legal. | Crecimiento continuo de producción, expansión de mercado y prestigio de marca. |
| **Personal interno** | Procesos productivos y administrativos | Salario en término, estabilidad laboral, seguridad e higiene, buen ambiente laboral y EPP. | Reconocimiento por desempeño, oportunidades de desarrollo y capacitación. |
| **Clientes** | Azucareras, fraccionadoras, fast food, comercios y avícolas | Producto resistente según especificaciones, entrega en plazo y precio competitivo. | Producto sustentable, asesoramiento personalizado y flexibilidad. |
| **Proveedores** | Materias primas, insumos, repuestos y servicios | Cumplimiento de condiciones y plazos de pago acordados. | Información ordenada sobre compras y continuidad comercial a largo plazo. |
| **Comunidad de San Pablo** | Instituciones y entorno social local | Operación sin contaminación ambiental, ruidos molestos ni residuos peligrosos. | Prioridad de empleo local y colaboración con el desarrollo social. |
| **Ente regulador** | Autoridad comunal de San Pablo y organismos de control | Autorizaciones actualizadas y apego a la legislación ambiental y laboral. | Buena comunicación y participación en actualización normativa. |
| **Consultora GCM** | Asesoría externa en SGC | Información clara, acceso oportuno a registros y apertura a correcciones. | Compromiso efectivo de Ecopack S.A. con el sostenimiento y la certificación. |

### 2.3 Análisis FODA Completo (`ISO 9001:2015 — ap. 4.1`)
- **Fortalezas (6 — Interno +):**
  1. **Atención personalizada:** Flexibilidad y atención personalizada según necesidades del cliente.
  2. **Experiencia técnica:** Personal experimentado y con conocimientos técnicos de la maquinaria.
  3. **Capacidad instalada:** Elevada capacidad instalada de producción (9M bolsas/mes).
  4. **Empresa familiar:** Empresa familiar atendida por sus dueños con conocimiento del negocio.
  5. **Maples de papel recuperado:** Capacidad de fabricación de maples de huevo con pulpa moldeada obtenida del papel sobrante.
  6. **Maplera versátil:** Versatilidad de la máquina maplera para fabricar otros productos de pulpa moldeada.
- **Oportunidades (5 — Externo +):**
  1. **Tendencia ecológica:** Tendencia ecológica a nivel mundial debido al impacto ambiental.
  2. **Mercado fast food:** Creciente mercado de fast food y demanda de empaques biodegradables.
  3. **Ubicación estratégica:** Ubicación estratégica para acceder a mercados regionales.
  4. **Demanda avícola:** Creciente demanda de maples por parte del sector avícola.
  5. **Nuevos clientes:** Posibilidad de ampliar la cartera de clientes.
- **Debilidades (6 — Interno −):**
  1. **Cartera limitada:** Cartera de productos limitada.
  2. **Relaciones laborales:** Dificultades en la gestión de las relaciones laborales.
  3. **Acceso a la planta:** Complicada accesibilidad a la planta por calles en mal estado.
  4. **Capacidad subutilizada:** Subutilización de la capacidad productiva debido a la limitada disponibilidad de materia prima.
  5. **Dependencia del gas:** Dependencia exclusiva del gas natural en los hornos de secado.
  6. **Dependencia del papel:** Fuerte dependencia de recortes de papel.
- **Amenazas (9 — Externo −):**
  1. **Uso de plásticos:** Mutación del cliente hacia el uso de productos plásticos.
  2. **Importaciones:** Nuevas competencias por apertura de importaciones.
  3. **Inestabilidad del mercado:** Situación socioeconómica e inestabilidad del mercado.
  4. **Altas temperaturas:** Cambio climático y altas temperaturas en verano.
  5. **Inflación y costos:** Inflación y aumento de los costos de producción.
  6. **Variación del sector avícola:** Variaciones en la actividad del sector avícola.
  7. **Insumos en dólares:** Dependencia de insumos cotizados en dólares.
  8. **Escasez de recortes:** Escasez de recortes de papel por la digitalización de los diarios.
  9. **Costo de energía:** Costo de energía en Tucumán frente a competidores subsidiados.

### 2.4 Matriz de Riesgos y Oportunidades (`GRIE-SGC-RYO-01`, `ISO 9001:2015 — ap. 6.1`)
Escala: Impacto `1–3` × Probabilidad `1–3` → **Bajo (1–2)**, **Medio (3–4)**, **Alto (6–9)**. *(En la web permite dar de alta nuevos riesgos dinámicos y filtrarlos por cuadrante en la matriz 3×3).*

| ID | Origen | Descripción | I | P | I×P | Acción planificada |
| :--- | :--- | :--- | :-: | :-: | :-: | :--- |
| **R1** | FODA | Disminución de ventas por la situación socioeconómica | 3 | 3 | **9 (Alto)** | Analizar costos; resignar márgenes puntuales; trasladar bajas impositivas; buscar nuevos clientes. |
| **R2** | FODA | Problemas productivos por altas temperaturas en planta | 3 | 3 | **9 (Alto)** | Ventiladores e indumentaria; evaluar horarios rotativos en verano; planificar compra de engrudos por corto vencimiento. |
| **R3** | Partes Int. | Baja del personal por accidentes laborales | 1 | 3 | **3 (Medio)** | Proveer EPP; señalización de seguridad; capacitaciones en Higiene y Seguridad; mantenimiento de infraestructura. |
| **R4** | FODA | Posible pérdida de clientes por cartera de productos limitada | 2 | 2 | **4 (Medio)** | Analizar demandas del mercado; evaluar nuevos diseños y medidas; diversificar aprovechando capacidad. |
| **R5** | Partes Int. | Reclamos y pérdida de clientes por incumplimiento de requisitos | 2 | 3 | **6 (Alto)** | Puesta a punto de máquinas antes de producir; diseños legibles acordados y documentados con el cliente. |
| **R6** | Partes Int. | Falta de insumos o servicios por incumplimientos de pago | 1 | 3 | **3 (Medio)** | Seguimiento estricto del cronograma de pagos a proveedores. |
| **R7** | Partes Int. | Denuncias o multas relacionadas con requisitos ambientales | 1 | 3 | **3 (Medio)** | Reciclar/enfardar desperdicios para papeleras; asegurar materia prima con certificación ambiental (FSC). |
| **R8** | FODA | Pérdida de rentabilidad por mutación del cliente a plástico | 2 | 2 | **4 (Medio)** | Mejorar precio de venta; incorporar nuevas calidades de papel; campaña ecológica contra el plástico. |
| **R9** | Partes Int. | Personal poco competente en puestos operativos críticos | 2 | 2 | **4 (Medio)** | Desarrollo y seguimiento del plan de formación anual. |
| **R10** | FODA | Interrupción productiva por falta o escasez de recortes de papel | 3 | 3 | **9 (Alto)** | Identificar proveedores alternativos de recortes; fijar stock mínimo; controlar disponibilidad periódica. |
| **R11** | FODA | Interrupción del secado térmico por falta de gas natural o costos | 1 | 3 | **3 (Medio)** | Mantenimiento preventivo de hornos; procedimiento ante cortes; evaluar alternativas energéticas viables. |
| **R12** | FODA | Interrupciones productivas por fallas en la maquinaria | 2 | 3 | **6 (Alto)** | Plan de mantenimiento preventivo; stock de repuestos críticos; registro de fallas y tiempos de parada. |
| **OP1** | FODA | Aprovechar la tendencia hacia productos ecológicos | 2 | 1 | **2 (Bajo)** | Campaña ecológica de concientización sobre el impacto del plástico. |
| **OP2** | FODA | Crecimiento de demanda en el mercado Fast Food | 3 | 3 | **9 (Alto)** | Nuevas medidas de bolsas; marketing orientado al rubro; contacto con grandes distribuidores de Buenos Aires. |
| **OP3** | FODA | Ampliar cartera avícola con comercialización de maples de huevo | 2 | 2 | **4 (Medio)** | Identificar clientes avícolas; promocionar maples reciclados; evaluar capacidad sin comprometer calidad. |
| **OP4** | Partes Int. | Incorporar clientes que valoran el cuidado ambiental | 2 | 2 | **4 (Medio)** | Compras a proveedores certificados y marketing digital ambiental. |
| **OP5** | FODA | Diversificación de pulpa moldeada con la capacidad de la maplera | 2 | 3 | **6 (Alto)** | Analizar demanda de otros productos moldeados; evaluar viabilidad técnica y económica de nuevos moldes. |

### 2.5 Política de la Calidad (`ap. 5.2`), Objetivos (`IOBJ-SGC-OBJC-01`, `ap. 6.2`) e Indicadores (`FIIN`, `ap. 9.1`)
- **Política (6 compromisos innegociables):** (1) Cumplimiento legal y reglamentario, (2) Desarrollo y competencia del talento humano, (3) Sostenibilidad ambiental y gestión de recursos, (4) Satisfacer requisitos y expectativas, (5) Compromiso social local (San Pablo), (6) Mejora continua.
- **Matriz de 6 Objetivos:**
  1. *Cumplimiento Legal* (`IOBJ-SGC-OBJC-01`): `(Dv / Da) × 100` — Meta **90% al día** (Semestral, Administración).
  2. *Talento Humano* (`FIIN-SGC-COMPER-01`): Ejec `He/Hp`, Asist `Pa/Pc`, Comp `Pc/Pt` — Meta **75% hs, 80% asist., ≥ 95% competencia** (Trimestral, Personal / Prod. y Mant.).
  3. *Sostenibilidad y Recursos* (`FIIN-PYM-AMR-01` / `FIIN-PYM-DISP-01`): Aprov `(Mr/Mt)×100`, Disp `(He/Hp)×100`, Scrap `Bd/Bt` — Meta **≥ 80% pulpa, ≥ 90% disp., ≤ 6% scrap** (Mensual, Prod. y Mant.).
  4. *Satisfacción de Requisitos* (`FIIN-PYM-MHCONF-01` / `FIIN-PYM-CPROD-01`): Conf `Mc/Mi`, Cumpl `Pr/Pp`, Satisf `Ps/Pm` — Meta **≥ 95% maples, ≥ 90% turno, ≥ 80% encuesta** (Mensual / Anual, Prod. y Mant. / Ventas).
  5. *Compromiso Social Local* (`IOBJ-SGC-OBJC-01`): `(Ol / Ot) × 100` — Meta **≥ 70% local** (Semestral, Personal / RRHH).
  6. *Mejora Continua* (`FIIN-SGC-CEF-01`): `(Nc / Nt) × 100` — Meta **≥ 80% en ≤ 45 días** (Semestral, Calidad / SGC).
- **4 Indicadores Operativos en Simulador:**
  - `FIIN-PYM-MHCONF-01` (**Conformidad de maples**): `(Mc / Mi) × 100`, meta **≥ 95%** (demo: `115.200 / 120.000 = 96%`). Fuente: `REG-PYM-PDI-01` y `REG-PYM-CCAL-01`. Ante desvío: identificar defectos frecuentes, revisar pulpado, moldeado y secado y ajustar parámetros.
  - `FIIN-PYM-DISP-01` (**Disponibilidad operativa de línea**): `(He / Hp) × 100`, meta **≥ 90%** (demo: `148 / 160 = 92,5%`). `He = Hp − horas de parada no programada` (excluye limpiezas programadas y falta de demanda). Ante desvío: revisar mantenimiento preventivo y stock de repuestos críticos; evaluar apertura en `REG-SGC-HALL-01`.
  - `FIIN-PYM-AMR-01` (**Aprovechamiento de mermas reutilizables**): `(Mr / Mt) × 100`, meta **≥ 80%** (demo: `850 / 1.000 = 85%`). No incluir residuos contaminados. Ante desvío: revisar almacenamiento, clasificación de restos y reincorporación al pulpado.
  - `FIIN-PYM-CPROD-01` (**Cumplimiento de producción por turno**): `(Pr / Pp) × 100`, meta **≥ 90%** (demo: `112.000 / 120.000 = 93,33%`). Capacidad estándar: 120.000 maples/turno; 3.200 maples/pallet.
  - *Nota importante de defensa:* un desvío de indicador exige **analizar causas**; no dispara automáticamente una NC hasta verificar incumplimiento de requisito.

### 2.6 Arquitectura del Ciclo PHVA (Planificar, Hacer, Verificar, Actuar)
- **P — Planificar (`Cap. 4, 5 y 6`):** Actos 1 y 2 + Mapa de Procesos, Partes Interesadas, FODA, `GRIE-SGC-RYO-01`, Política y `IOBJ-SGC-OBJC-01`.
- **H — Hacer (`Cap. 7 y 8`):** Acto 3 (`PROC-PYM-PMH-01`, `PROD-PYM-PMH-01`, Subproceso `ap. 8.7`) + RRHH (4 puestos), `ENC-RRHH-DNCAP-01` y Proveedores (`PROD-COM-SYEP-01`).
- **V — Verificar (`Cap. 9` + `ISO 19011:2018`):** Acto 4 (`PROG-SGC-AUDMH-01`, `PLAN-SGC-AUDMH-01`, `LV-SGC-AUDMH-01`, Hallazgos Operativos Externos) + Indicadores `FIIN` y `ENC-SGC-SATC-01`.
- **A — Actuar (`Cap. 10: 10.2 y 10.3`):** Acto 5 (`REG-SGC-HALL-01`, `MAT-SGC-RYSH-01`) con **Verificación de Eficacia obligatoria (`ap. 10.2.1 d`)** como puerta de cierre que retroalimenta **Planificar** actualizando `GRIE-SGC-RYO-01`.

---

## Acto 3 (Pilar 1): Producción de Maples de Huevo (`PROC-PYM-PMH-01` / `PROD-PYM-PMH-01`)

### 3.1 Flujo operativo completo de 7 etapas
1. **Dosificación de materia prima:** Balanza electrónica, inicio de turno. Recolección de mermas propias de bolsera (bolsas defectuosas con logos que deben destruirse legalmente) y recortes externos. Fórmula exacta: **50% papel Kraft grueso** (rigidez estructural) / **30% papel diario delgado** (flexibilidad y peso) / **20% papel revista intermedio** (cohesión de pulpa).
2. **Pulpado e hidratación:** Cuba de agitación / hidropulper, **15–20 min por bache**. Mezcla con agua industrial y trituración mecánica hasta pasta homogénea sin grumos. También recibe el reproceso integral de bandejas descartadas (**scrap cero**).
3. **Ajuste de consistencia:** Válvulas de control y tina de pulpa, continuo. Si hay exceso de fibra Kraft dura se incorpora agua para asegurar fluidez estable y evitar sobrepeso al moldear.
4. **Moldeo por succión y Control de Peso Húmedo ★ (Punto de Control Crítico 1 — `ISO 9001: 8.5.1 / 8.6`):** Moldes de succión (30 cavidades) y balanza electrónica, en cada ciclo. Se pesa **antes del horno** para no consumir gas natural en piezas fuera de fórmula. **Estándar: 250 g**. Si difiere → **reproceso inmediato en Etapa 2 (Cuba de pulpado)**.
5. **Secado térmico:** Cinta transportadora, carros de carga y **2 hornos a gas natural**. Estándar tiempo/temperatura: **15 min a 280 °C** o **25 min a 180 °C**.
6. **Inspección final de calidad y prensado ★ (Punto de Control Crítico 2 — `ISO 9001: 8.6 / 8.7`):** Regla metálica, balanza y prensa compactadora, al salir del horno. Estándares: **30 × 30 cm**, peso seco **100 g ± 5 g** (95–105 g), sin agujeros, quemaduras ni humedad.
   - *Subproceso de Salidas No Conformes (`ap. 8.7`):*
     - Humedad residual solamente → **reingresa a Horno (Etapa 5)**.
     - Falla de peso seco, medida o integridad → **vuelve a Cuba de Pulpado (Etapa 2, reutilizable 100%)**.
7. **Atado, paletizado y registro:** Cúter de seguridad tipo uña, hilo, pallets y planilla digital `REG-PYM-PDI-01` (retención digital 3 años, junto con `REG-PYM-CCAL-01`). Paquetes de **100 unidades** atados con hilo; pallets normalizados de **32 paquetes = 3.200 maples/pallet** en depósito (fin del alcance TFI).

### 3.2 Recursos Humanos y 4 Fichas de Puesto (`ISO 9001 — 5.3, 7.1.2, 7.2`)
Dotación directa de Producción y Mantenimiento: **6 personas** + rol SGC de Auditoría:
1. **Encargado de Producción y Mantenimiento (`FIPT-RRHH-ENPYM-01`):** 1 persona (08–13 h y 14–17 h). Reporta a Dirección, supervisa a Operadores y Auxiliar. Puesta en marcha, supervisión de línea, plan anual de mantenimiento preventivo/correctivo, control de pañol, presupuestos/compras de repuestos. Requisitos: secundario y conocimientos de mecánica (excluyentes), 3 años de experiencia, liderazgo y decisiones basadas en evidencia.
2. **Auxiliar de Mantenimiento (`FIPT-RRHH-AUXM-01`):** 1 persona (08–13 h y 14–17 h). Reporta al Encargado. Asiste en mantenimiento preventivo/correctivo, registra intervenciones, controla stock de repuestos y reporta anomalías. Requisitos: secundario (no excluyente), proactividad, organización y resolución de problemas.
3. **Operador de Línea (`FIPT-RRHH-OPLIN-01`):** 4 personas (2 por turno, 2 turnos de 8 h). Reporta al Encargado. Ejecuta `PROD-PYM-PMH-01`, verifica peso húmedo (250 g) y seco (30×30 cm, 100 g ± 5 g), informa fallas y tiene **autoridad para detener la producción** ante desvíos. Requisitos: secundario y 1 año en industria (no excluyentes), atención al detalle, respeto por EPP y compañerismo.
4. **Responsable del Programa de Auditoría (`FIPT-RRHH-RPAUD-04`):** Rol designado del SGC. Reporta al Encargado de Calidad. Define alcance/extensión del programa, evalúa riesgos (`ISO 19011, 5.3`), coordina al equipo auditor externo, asegura recursos, conserva `PROG`/`PLAN`/`LV`/informes y sigue cierres de NC y OBS. Requisitos: título terciario/universitario (Ing. Industrial, Sistemas, Química, Admin. o Gestión de Calidad) y 2 años en calidad.

### 3.3 Capacitación (`ENC-RRHH-DNCAP-01`) y Satisfacción del Cliente (`ENC-SGC-SATC-01`)
- **Satisfacción del Cliente (`ENC-SGC-SATC-01`, `ap. 9.1.2`):** Encuesta digital anual en Google Forms sobre calidad y resistencia del envase, plazos, asesoramiento y respuesta ante observaciones. Meta **≥ 80%** (Objetivo 4), retroalimentando Revisión por la Dirección (`9.3`) y Acciones Correctivas (`10.2`).
- **Encuesta de Detección de Necesidades (`ENC-RRHH-DNCAP-01`, 10 preguntas + Puesto):**
  - *Puestos:* Encargado de Producción y Mantenimiento, Auxiliar de Mantenimiento, Operador de Línea.
  - *Escala (1 a 4 — Muy conforme / Conforme / Poco conforme / Nada conforme):*
    1. ¿Cuenta con las herramientas, la información y el nivel de autonomía necesarios para hacer bien su trabajo?
    2. ¿Las instalaciones proveen todos los medios necesarios para desempeñar sus actividades correctamente?
    3. ¿Las instalaciones cuentan con las medidas de seguridad necesarias para desempeñar sus actividades?
    4. ¿Recibe retroalimentación clara y constructiva por parte de su superior para mejorar su labor?
  - *Preguntas abiertas operativas (5 a 8):*
    5. ¿Qué etapa del proceso considera que presenta mayor dificultad o dudas operativas y por qué?
    6. ¿En qué temas o tareas específicas siente que necesita recibir capacitación para realizar su trabajo de manera más eficiente y segura?
    7. ¿Qué dificultades encuentra en el día a día que le impiden cumplir estrictamente con los controles de calidad exigidos?
    8. ¿Qué riesgos o condiciones de trabajo en el sector de producción considera que deberían reforzarse en un taller de capacitación?
  - *Evaluación de la encuesta (9 y 10):*
    9. ¿Considera que esta encuesta fue útil para expresar sus necesidades de capacitación? (Sí / No / Parcialmente)
    10. ¿Qué aspectos modificaría, eliminaría o incorporaría para mejorarla? (Opcional)
  - *Columnas del Plan Anual:* Nº, Área, Actividad, Objetivo, Fecha inicio, Duración, Estado (`Planificada / Realizada / Cancelada`), ¿Fue eficaz? (`S/N`), Observaciones.

### 3.4 Gestión de Proveedores Críticos (`PROD-COM-SYEP-01 v01`, `ap. 8.4`)
- **6 Suministros críticos:**
  - *Cuantitativos:* Recortes de papel (`Merma interna Ecopack, Celulose Irani S.A., Klabin S.A., Papelera Tucumán`), Repuestos hidráulicos (`MICRO`), Aditivos (`Proveedor Químico Regional en homologación`).
  - *Monopolios públicos (control de contingencia operativa, sin baja comercial):* Agua (`SAT SAPEM` → tanque de reserva), Energía eléctrica (`EDET S.A.` → grupo electrógeno y parada segura), Gas natural (`Naturgy NOA S.A.` → mantenimiento de hornos, parada segura y alternativas energéticas).
- **Reglas `PROD-COM-SYEP-01 v01`:**
  - **Alta inicial (`4.1.1`):** 4 parámetros (Calidad, Precio, Prestigio/trayectoria, Cumplimiento ambiental/FSC), escala **1–10 o N/A** (con fundamento). Obtiene el alta con **10 puntos en ≥ 75%** de los criterios aplicables.
  - **Evaluación anual (`4.1.2–4.1.3`, obligatoria Sep–Dic para críticos):** 5 criterios (Tiempo de entrega, Calidad/servicio, Respuesta a reclamos [N/A si no hubo reclamos], Cumplimiento ambiental/FSC, Asistencia técnica), puntajes **1, 5, 10 o N/A**. Fórmula: `(Suma / Máximo aplicable) × 100` redondeado al entero:
    - **67–100% Aprobado:** emisión continua de OC.
    - **36–66% Condicional:** plan de mejora (baja si persiste 2 años consecutivos).
    - **1–35% Desaprobado:** aviso formal, plazo de 30 días para regularizar o baja/alternativa.
- **8 Proveedores Críticos (Simulación académica 2026 cargada en la web):**
  - `PV-001 Celulose Irani S.A.` (Anual, sin reclamos): 10/10/NA/10/NA → **100% Aprobado**.
  - `PV-002 Klabin S.A.` (Anual, con reclamos): 5/5/10/10/NA → **75% Aprobado** (solicitar mejora de plazos).
  - `PV-003 Papelera Tucumán` (Anual, con reclamos): 5/5/1/10/NA → **53% Condicional** (solicitar plan de mejora).
  - `PV-004 SAT SAPEM` (Anual, monopolio, sin reclamos): 5/10/NA/10/NA → **83% Aprobado** (evaluar tanque reserva).
  - `PV-005 EDET S.A.` (Anual, monopolio, con reclamos): 5/5/5/10/NA → **63% Condicional** (contingencia, sin baja comercial).
  - `PV-006 Naturgy NOA S.A.` (Anual, monopolio, sin reclamos): 10/10/NA/10/NA → **100% Aprobado**.
  - `PV-007 MICRO` (Anual, con reclamos): 1/1/1/5/1 → **18% Desaprobado** (plazo 30 días y evaluar alternativos).
  - `PV-008 Proveedor Químico Regional` (Alta inicial): 10/10/1/10 → **75% Alta aprobada** (3/4 con 10 pts).

---

## Acto 4 (Pilar 2): Auditoría Interna y Hallazgos Operativos (`ISO 9001 ap. 9.2` + `ISO 19011:2018`)

### 4.1 Programa Anual 2027 (`PROG-SGC-AUDMH-01`)
- **Principio clave:** 3 hitos integrales sin fragmentar cláusulas (`4 a 10`), con bloques horarios cortos para no frenar los turnos de planta.
- **Cronograma 2027:**
  1. **Hito 1 (`PLAN-SGC-AUDMH-01` — Marzo–Abril 2027, Interna):** Auditoría Interna Integral de cláusulas 4 a 10 previa a certificación. Equipo: **`Equipo auditor externo a designar`**.
  2. **Hito 2 (`PLAN-SGC-AUDMH-EXT` — Mayo 2027, Externa):** Certificación o Seguimiento anual (ciclo trienal) ante **Ente Certificador (IRAM)**.
  3. **Hito 3 (`PLAN-SGC-AUDMH-02` — Octubre 2027, Interna):** Seguimiento de observaciones IRAM, Cap. 10, encuestas y Revisión por la Dirección (`ap. 9.3`). Equipo: **`Equipo auditor externo a designar`**.
- **Marco ISO 19011:**
  - *Objetivos (`5.2`):* 5 objetivos (conformidad/eficacia de maples, cumplimiento ISO 9001 e internos, contribución a objetivos, detección de NC/OPM, mejora continua y satisfacción).
  - *Riesgos (`5.3`):* R1 calendario (P2×I3=6), R2 pérdida información (2×2=4), R3 confidencialidad (2×3=6), R4 falta de evidencias (2×3=6), R5 disponibilidad personal (3×2=6), R6 acceso limitado a registros (2×3=6).
  - *Oportunidades (`5.3`):* O1 fichas `PROC`/`PROD` disponibles (3×3=9), O2 coordinación previa (2×2=4), O3 modelado BPMN disponible (3×3=9), O4 selección de auditores competentes con `FIPT-RRHH-RPAUD-04` (2×3=6).
  - *Extensión y recursos (`5.4`):* **7 días hábiles, 20 h 35 min efectivas** (`08/03/2027` al `16/03/2027`). Métodos: entrevistas, observación directa, revisión documental y muestreo.

### 4.2 Plan de Auditoría Interna (`PLAN-SGC-AUDMH-01` — 28 actividades, 08/03 al 16/03/2027)
- **Día 1 (Lun 08/03):** #1 Reunión de apertura (`19011 6.4.3`), #2 Revisión documental (`4.4, 7.5`), #3 Planificación y riesgos (`6.1, 8.1`).
- **Día 2 (Mar 09/03):** #4 Recepción MP (`8.4`), #5 Clasificación y pesaje 50/30/20 (`8.5.1`), #6 Pulpado e hidratación (`8.5.1`), #7 Regulación consistencia (`8.5.1`), #8 Moldeado y 250 g (`8.5.1`), #9 Secado térmico (`8.5.1`), #10 Inspección calidad (`8.6`), #11 Control productos NC (`8.7`), #12 Revisión evidencias primera semana (`19011 6.4.7, 6.4.8`).
- **Día 3 (Mié 10/03):** #13 Mantenimiento maquinaria (`7.1.3`), #14 Equipos de medición (`7.1.5`), #15 Capacitación y competencias (`7.2, 7.3`).
- **Día 4 (Jue 11/03):** #16 Pesaje y ensamblado — prensado y atado (`8.5.1`), #17 Paletizado y almacenamiento (`8.5.4`), #18 Liberación producto terminado (`8.6`).
- **Día 5 (Vie 12/03):** #19 Seguimiento indicadores producción (`9.1`), #20 Revisión acciones correctivas (`10.2`), #21 Mejora continua (`10.3`).
- **Día 6 (Lun 15/03):** #22 Verificación trazabilidad (`8.5.2`), #23 Verificación cruzada registros (`19011 6.4.7`), #24 Consolidación evidencias (`6.4.8`), #25 Evaluación hallazgos (`6.4.8`).
- **Día 7 (Mar 16/03):** #26 Elaboración conclusiones (`6.4.9`), #27 Preparación informe (`6.5.1`), #28 Reunión de cierre (`6.4.10`).

### 4.3 Lista de Verificación (`LV-SGC-AUDMH-01` — 29 preguntas)
Hallazgos iniciales reales de la auditoría:
- **Ítem #1 (`No Conforme` — `ISO 9001: 4.4, 7.5`):** *¿La ficha de proceso y el procedimiento están disponibles y actualizados?* → Origina **`REG-SGC-NC-01`**.
- **Ítem #19 (`Observación` — `ISO 9001: 8.5.2`):** *¿Los lotes y pallets están identificados?* → Origina **`REG-SGC-OBS-01`**.
- Los restantes 27 ítems cubren: registros (#2), recepción y proveedores (#3–#4), clasificación y mezcla 50/30/20 (#5–#6), pulpado y consistencia (#7–#9), moldeo 250 g (#10), secado (#11), inspección peso seco/dimensiones/criterios (#12–#14), liberación (#15), salidas NC (#16–#17), prensado/atado/paletizado (#18), rastreo trazabilidad (#20), almacenamiento (#21), mantenimiento (#22–#23), calibración de balanzas (#24–#25), competencias/capacitación/eficacia (#26–#28) y toma de conciencia (#29).

### 4.4 Hallazgos Operativos Externos (fuera del checklist formal)
En un SGC vivo, no todo hallazgo proviene de la lista de verificación anual. La aplicación incluye un canal operativo para que cualquier trabajador, supervisor, control de planta o cliente reporte anomalías diarias:
- **Flujo:** Detección cotidiana (ej. operario reportando pasta densa de 265 g al cambiar lote de recorte o supervisor reportando oscilación de ±15 °C en Horno 2) → Registro en Bandeja Operativa (`EXT-01`, `EXT-02`...) → **Instancia de Evaluación** (`Pendiente` → `NC` / `OBS` / `OPM` / `Descartado`) → Derivación directa a Acciones Correctivas (`REG-SGC-HALL-01`).

---

## Acto 5 (Pilar 3): Acciones Correctivas y Verificación de Eficacia (`REG-SGC-HALL-01` / `MAT-SGC-RYSH-01`)

### 5.1 Flujo diferenciado por tipo de hallazgo
- **No Conformidad (`NC` — `ISO 9001, ap. 10.2`):** 1) Corrección inmediata (contención) → 2) Análisis de causa raíz (5 Porqués) → 3) Plan de acción correctiva → **4) Verificación de Eficacia**.
- **Observación (`OBS` — `ap. 6.1 y 10.2`):** 1) Contención preventiva inicial → 2) Análisis de causa potencial → 3) Plan de mitigación → **4) Verificación de control**.
- **Oportunidad de Mejora (`OPM` — `ap. 10.3`):** 1) Situación actual y beneficio esperado → 2) Análisis de viabilidad (recursos, costo, plazo) → 3) Plan de mejora continua → **4) Verificación de impacto**.

### 5.2 Jerarquización de Bloques 4 y 5 (Verificación de Eficacia y Cambios al SGC) + Asistente SGC (Botpress)
- **Bloque 4 — Verificación de Eficacia (`ap. 10.2.1 d`):** implementar una acción **no cierra** una No Conformidad. Solo se puede cerrar cuando un **verificador independiente de la implementación** comprueba con **evidencia objetiva** y en una **fecha de seguimiento efectiva** que la causa raíz fue eliminada y el desvío no se repitió. Desde la interfaz se puede consultar al **Asistente SGC (Botpress)** para contrastar si la evidencia cargada resulta suficiente para declarar eficacia.
- **Bloque 5 — Cambios al SGC, Actualización de Riesgos y Cierre (`ap. 10.2.1 e–f y 10.2.2`):** define si el hallazgo requiere actualizar la matriz de riesgos (`GRIE-SGC-RYO-01`), la documentación operativa (`PROC-PYM-PMH-01` / `PROD-PYM-PMH-01`) o ambos, registra quién autoriza el cierre y su fecha efectiva, y permite consultar al **Asistente SGC** qué riesgos o procedimientos conviene actualizar antes de cerrar el ciclo PHVA (`Actuar → Planificar`).
- **Regla de cierre automático:** si el resultado es **Eficaz**, se habilita el cierre formal (computando en `FIIN-SGC-CEF-01`, meta ≥ 80% en ≤ 45 días); si es **No eficaz**, el hallazgo vuelve automáticamente a **`En tratamiento`** y requiere replantear el plan de acción.

### 5.3 Casos reales cargados en `MAT-SGC-RYSH-01`

#### Caso 1: `REG-SGC-NC-01` (No Conformidad — Criticidad 6 Alta)
- **Detección:** `08/03/2027` | **Responsable general:** Encargado de Calidad y SGC | **Requisito:** `ISO 9001:2015 (4.4.2 y 7.5)` | **Estado inicial:** En tratamiento.
- **Descripción:** Durante el relevamiento inicial se identificó que el proceso de fabricación de maples de huevo no cuenta con fichas de proceso y procedimiento formalmente documentadas; el personal trabaja por experiencia previa.
- **Corrección inmediata (`17/03/2027`):** Entrevistar a responsables del proceso para elaborar borrador de `PROC-PYM-PMH-01` y `PROD-PYM-PMH-01` y disponibilizarlos.
- **5 Porqués:**
  1. ¿Por qué las fichas no estaban actualizadas? Porque se modificó el proceso sin actualizar el documento.
  2. ¿Por qué no se actualizaron? Porque no hay un momento definido de revisión.
  3. ¿Por qué no hay una revisión definida? Porque no hay un responsable asignado.
  4. ¿Por qué no hay responsables? Porque no existe un procedimiento de control documental.
  5. ¿Por qué no existe? Porque no se definió el control de información documentada.
- **Causa raíz:** Inexistencia de un procedimiento de control documental y de responsables asignados para relevar, revisar y mantener vigentes las fichas y códigos.
- **Plan de 5 acciones (hasta `02/04/2027`):** (1) Elaborar/revisar/aprobar fichas (`22/03`), (2) Definir responsables en Dirección (`24/03`), (3) Establecer criterios de control documental (`26/03`), (4) Subir fichas al repositorio digital (`31/03`), (5) Definir objetivos para evaluar eficacia (`02/04`).
- **Verificación de eficacia prevista (`26/04/2027`):** Revisión documental y entrevistas al personal involucrado por auditor interno independiente, verificando cumplimiento de objetivos/indicadores y aplicación del control documental.

#### Caso 2: `REG-SGC-OBS-01` (Observación — Criticidad 6 Alta)
- **Detección:** `12/03/2027` | **Responsable general:** Encargado de Producción y Mantenimiento | **Requisito:** `ISO 9001:2015 (8.5.2)` | **Estado inicial:** En tratamiento.
- **Descripción:** Durante la inspección del depósito se identificó que los lotes y pallets de maples de huevo no cuentan con etiquetas de identificación, dificultando su trazabilidad.
- **Contención (`17/03/2027`):** Identificar el lote mediante registros de producción y colocar etiquetas provisorias (evidencia: foto del pallet identificado).
- **5 Porqués:**
  1. ¿Por qué los pallets no están etiquetados? Porque no se realiza esta actividad durante el paletizado.
  2. ¿Por qué no se realiza? Porque no se encuentra incorporada a las actividades del procedimiento.
  3. ¿Por qué no está incorporada? Porque no se definió un mecanismo formal de identificación de lotes.
  4. ¿Por qué no se definió? Porque no se establecieron criterios ni responsabilidades para garantizar la trazabilidad.
  5. ¿Por qué no se establecieron? Porque no se formalizó la gestión de identificación y trazabilidad del producto.
- **Causa raíz / potencial:** Ausencia de un mecanismo formal de identificación y trazabilidad de los lotes y pallets.
- **Plan de 4 acciones (hasta `02/04/2027`):** (1) Diseñar etiqueta (`24/03`), (2) Asignar código único vinculado al registro diario (`26/03`), (3) Incorporar etiquetado en `PROD-PYM-PMH-01` (`29/03`), (4) Capacitar al personal e implementar en depósito (`02/04`).
- **Verificación de eficacia prevista (`26/04/2027`):** Inspección física del depósito por auditor interno independiente: todos los pallets inspeccionados deben estar identificados y vinculados con sus registros diarios de producción.

---

## Conclusión Ejecutiva para el Cierre Oral

Implementar **ISO 9001:2015** en **Ecopack S.A.** permitió transformar un proceso real de economía circular en un sistema estandarizado y verificable (fórmula `50/30/20`, controles `250 g húmedo` y `100 g ± 5 g seco`, evaluación de proveedores críticos, auditoría integral bajo `ISO 19011:2018` y cierre con **Verificación de Eficacia** y actualización de riesgos). La enseñanza central para nuestra formación en ingeniería en sistemas es clara: **antes de informatizar procesos o incorporar asistentes digitales, es indispensable ordenar procesos, asignar responsables y sostener la disciplina del registro diario.**
