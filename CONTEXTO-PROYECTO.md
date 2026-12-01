# Contexto del Proyecto y Estado Actual — `sgc-ecopack`

> Documento de continuidad para retomar el desarrollo desde otra PC usando este mismo repositorio (`https://github.com/FerreyraBernabe/sgc-ecopack.git`).

---

## 1. Objetivo general del proyecto (2 etapas)

1. **Página web de presentación del TFI (Implementada y refinada en UI/UX / pendiente solo de enlaces finales y ajustes menores):**
   - Presentación ejecutiva e interactiva del **Trabajo Final Integrador (TFI)** de la materia **Sistemas de Gestión de la Calidad** sobre el caso real **Ecopack S.A.**
   - Pensada para una exposición oral de **30 a 45 minutos** (45 min como máximo), **no** como documentación online extensa.
   - Deben ponderar sobre el resto los **3 pilares centrales**:
     1. **Procesos y Procedimientos** (`doc/papeles-de-trabajo/8_Procesos y procedimientos`)
     2. **Auditoría Interna** (`doc/papeles-de-trabajo/15_Auditoria interna`)
     3. **Acciones Correctivas** (`doc/papeles-de-trabajo/16_Acciones correctivas`)
2. **API del SGC / Auditoría Interna / Hallazgos de No Conformidades (Pendiente / A definir):**
   - Se diseñará y conectará después de cerrar los últimos detalles de la página web.
   - Ya existe una vista previa de contrato JSON en la sección de Acciones Correctivas para facilitar la futura integración por `fetch`.

---

## 2. Estado actual del repositorio

- **Remoto:** `https://github.com/FerreyraBernabe/sgc-ecopack.git` (rama `main`)
- **Commits registrados:**
  - `074b8c1` — `feat: presentacion interactiva SGC Ecopack (React + Vite + Tailwind)` (autor: `FerreyraBernabe <bernabeferreyra78@gmail.com>`)
  - `f0b9009` — `add documentación tfi` (incorporó la carpeta `doc/` con la consigna, documento TFI, entrevistas, diagramas y papeles de trabajo)
  - `9e8a3fb` — `docs: agregar documento de contexto y estado actual del proyecto` (incorporó `CONTEXTO-PROYECTO.md`)
  - `da0d067` — `style(ui): titulos concisos, modo oscuro, pildoras ISO/codigos y navegacion con flechas` (autor: `FerreyraBernabe <bernabeferreyra78@gmail.com>`)
- **Stack técnico de la web:**
  - **React 19 + Vite 6 + Tailwind CSS v4** (`@tailwindcss/vite`) + `lucide-react`.
  - **100% offline-ready:** las fuentes están empaquetadas localmente en el repo y en `node_modules` para poder clonar y exponer sin conexión a internet.

### Estructura del proyecto

```text
sgc-ecopack/
├── doc/                         # Documentación fuente del TFI
│   ├── tfi-consigna.docx        # Guía de estilo, entregables y 16 apartados
│   ├── tfi-doc.md               # Documento integrador (v3.1)
│   ├── diagramas/               # NO leer automáticamente sin acordar con el usuario
│   ├── entrevistas/             # 2 entrevistas a Ecopack + 1 consulta de auditoría interna
│   └── papeles-de-trabajo/      # Planillas y fichas vigentes (carpetas 7, 8, 9, 12, 13, 14, 15, 16)
├── src/
│   ├── assets/fonts/ranade/     # Archivos .woff2 locales de Ranade (400, 500, 700)
│   ├── components/
│   │   ├── InlineBadges.jsx     # Helper FormattedText: envuelve normas ISO/apartados (.pill-norm) y códigos (.pill-code)
│   │   ├── Navbar.jsx           # Barra fija verde, nav 5 actos, selector de fuentes, toggle Claro/Oscuro y Respaldos TFI
│   │   ├── HeroCompany.jsx      # Acto 1 (Introducción): descripción de Ecopack + accesos a Identidad, Marco Legal y Mapa
│   │   ├── InterviewsSection.jsx# Acto 2: Entrevistas y diagnóstico + accesos a Partes Int., FODA, Riesgos y Política
│   │   ├── ProcessSection.jsx   # Acto 3 (Pilar 1): Flujo SVG 7 etapas (compatible con modo oscuro), calc. 50/30/20, simulador + respaldos
│   │   ├── AuditSection.jsx     # Acto 4 (Pilar 2): PROG 2027, PLAN 28 acts. y Checklist interactivo 29 ítems
│   │   ├── CorrectiveActionsSection.jsx # Acto 5 (Pilar 3): Matriz MAT-SGC-RYSH-01, fichas 5 Porqués y alta JSON
│   │   ├── SupportDrawer.jsx    # Panel lateral derecho con apartados secundarios, FODA vibrante con hover y simuladores
│   │   └── FooterSection.jsx    # Cierre Ciclo PHVA (Conclusión), 7 integrantes reales, cátedra UTN-FRT y enlaces
│   ├── data/
│   │   ├── tfiData.js           # Empresa, 7 integrantes reales, cátedra, entrevistas y apartados de soporte
│   │   ├── processData.js       # 7 etapas de PROC-PYM-PMH-01 / PROD-PYM-PMH-01
│   │   ├── auditData.js         # PROG-SGC-AUDMH-01, PLAN-SGC-AUDMH-01 (28), LV-SGC-AUDMH-01 (29)
│   │   └── actionsData.js       # REG-SGC-NC-01, REG-SGC-OBS-01 y estados MAT-SGC-RYSH-01
│   ├── theme.css                # Tokens claro/oscuro, píldoras (.pill-norm/.pill-code), tarjetas .foda-card y utilidades
│   ├── index.css                # Entrada de Tailwind + theme.css
│   ├── main.jsx                 # Imports locales de Manrope, Libre Baskerville y Arvo (@fontsource)
│   └── App.jsx                  # Estado compartido, persistencia de tema y navegación con flechas direccionales
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## 3. Reglas de negocio, alcance y restricciones acordadas

Estas definiciones quedaron confirmadas explícitamente por el usuario y **deben respetarse siempre**:

1. **Alcance estricto del proceso (`Producción de Maples de Huevo`):**
   - Abarca desde la recolección, clasificación y dosificación de recortes de papel hasta el **almacenamiento en pallets en depósito** (3.200 unidades/pallet).
   - **NO se incluyen Ventas ni Entrega al cliente** dentro del alcance del proceso.
   - **NO se toca el punto 8.3** (Diseño y desarrollo) de la norma ISO 9001:2015.
2. **Narrativa obligatoria sobre la continuidad productiva:**
   - Aunque en la entrevista real con Ecopack comentaron que la máquina maplera estuvo frenada por el costo del gas natural y la escasez de recortes de diario, **en la presentación y el trabajo NUNCA se dice que el proceso está "parado"**.
   - El costo de gas/electricidad/agua, la escasez de papel y la criticidad de proveedores se presentan exclusivamente como **RIESGOS** gestionados en `GRIE-SGC-RYO-01`, asumiendo que **la producción sí se realiza**.
3. **Unificación con códigos finales vigentes:**
   - **No usar** los códigos viejos que figuraban en versiones anteriores del HTML (`PRES-PYM-TFI03`, `REG-SGC-RYO-01`, `MAT-SGC-OBJC-01`, `COM-P-01`, `PROD-SGC-PYPAI-01`, `RIHAC-F-01`/`MR-AC-01`, `NC-001`, `PLAN-SGC-AIPMH-01`, `PROC-PM-01`).
   - Usar únicamente los códigos vigentes:
     - Proceso y Procedimiento: `PROC-PYM-PMH-01`, `PROD-PYM-PMH-01`, `REG-PYM-PDI-01`, `REG-PYM-CCAL-01`
     - Riesgos: `GRIE-SGC-RYO-01`
     - Objetivos e Indicadores: `IOBJ-SGC-OBJC-01`, `FIIN-PYM-MHCONF-01`, `FIIN-PYM-AMR-01`, `FIIN-PYM-CPROD-01`, `FIIN-PYM-DISP-01`, `FIIN-SGC-CEF-01`, `FIIN-SGC-COMPER-01`
     - Puestos y Encuestas: `FIPT-RRHH-ENPYM-01`, `FIPT-RRHH-AUXM-01`, `FIPT-RRHH-OPLIN-01`, `FIPT-RRHH-RPAUD-04`, `ENC-RRHH-DNCAP-01`, `ENC-SGC-SATC-01`
     - Proveedores: `PROD-COM-SYEP-01`
     - Auditoría Interna: `PROG-SGC-AUDMH-01`, `PLAN-SGC-AUDMH-01`, `LV-SGC-AUDMH-01`
     - Acciones Correctivas: `REG-SGC-HALL-01`, `REG-SGC-NC-01`, `REG-SGC-OBS-01`, `MAT-SGC-RYSH-01`
4. **Carpeta `doc/diagramas/`:**
   - No se leyó ni interpretó todavía. Si más adelante se necesita plasmar algún diagrama específico de esa carpeta en la web, acordar antes con el usuario cómo adjuntarlo o visualizarlo.

---

## 4. Resumen técnico del dominio TFI cargado en la web

- **Empresa:** Ecopack S.A. (San Pablo, Lules, Tucumán; fundada en 1984; 9.000.000 bolsas/mes; maples 30×30 cm de 30 cavidades, 120.000 maples/mes por turno, 2 turnos de 8 h, 6 personas en Producción y Mantenimiento: 1 Encargado, 1 Auxiliar, 4 Operadores).
- **Entrevistas:** Certificaron ISO 9001 en el pasado con un líder interno (Lautaro) y asesoría de Consultora GCM (auditorías trimestrales); al emigrar Lautaro y por el costo económico de las auditorías externas no renovaron el certificado formal, pero mantienen prácticas operativas (controles por lote/muestreo, bacha de ingreso, cúter de seguridad tipo uña y trazabilidad ante reclamos).
- **Proceso Maples (7 etapas):**
  1. Dosificación **50% Kraft propio / 30% diario / 20% revista**
  2. Pulpado e hidratación (15–20 min/bache)
  3. Ajuste continuo de consistencia agua/fibra
  4. Moldeo por succión + **control crítico de peso húmedo = 250 g** (si difiere → vuelve directo a Etapa 2)
  5. Secado en 2 hornos a gas natural (15 min @ 280 °C o 25 min @ 180 °C)
  6. Inspección final (**30×30 cm, 100 g ± 5 g**, sin agujeros/quemaduras/humedad; humedad → vuelve a Etapa 5 horno; otros defectos → Etapa 2 pulpado = cero desperdicio) + prensado
  7. Atado (paquetes de 100 u) y paletizado (**32 paquetes = 3.200 maples/pallet**), hasta almacenamiento.
- **Auditoría Interna (ISO 19011:2018):**
  - Programa 2027 con **3 hitos anuales** sin fragmentar cláusulas (4 a 10 integrales): Marzo–Abril (1.ª Auditoría Interna), Mayo (Externa IRAM), Octubre (2.ª Interna de seguimiento y Revisión por la Dirección).
  - Plan operativo de **28 actividades** del `08/03/2027` al `16/03/2027` (7 días hábiles, 20 h 35 min).
  - Lista de Verificación de **29 preguntas** (`LV-SGC-AUDMH-01`) con 2 hallazgos iniciales reales: ítem `#1` (`No Conforme`, ISO 9001 ap. 4.4 / 7.5) e ítem `#19` (`Observación`, ISO 9001 ap. 8.5.2).
- **Acciones Correctivas (`MAT-SGC-RYSH-01` + `REG-SGC-HALL-01`):**
  - `REG-SGC-NC-01` (08/03/2027, ISO 9001 ap. 4.4.2 y 7.5, falta de fichas formalmente documentadas, criticidad `6 - Alta`, 5 Porqués, estado **En tratamiento**).
  - `REG-SGC-OBS-01` (12/03/2027, ISO 9001 ap. 8.5.2, falta de etiquetado e identificación de lotes/pallets en depósito, criticidad `6 - Alta`, 5 Porqués, estado **En tratamiento**).
  - Ambos con acciones hasta `02/04/2027` y verificación prevista el `26/04/2027`.
- **Respaldos destacados:** Proveedores (`PROD-COM-SYEP-01` requiere 10 pts en ≥ 75% [3 de 4] para el alta y evalúa 5 criterios anualmente), Riesgos (`GRIE-SGC-RYO-01`: 12 riesgos + 5 oportunidades con I/P), Capacitación (solo diseño de encuesta `ENC-RRHH-DNCAP-01` y estructura del plan, sin cursos ficticios).

---

## 5. Lineamientos visuales, de UX y de código

- **Estructura de presentación:** 5 actos en la vista principal + **paneles laterales (`SupportDrawer.jsx`)** para los apartados secundarios. *(El usuario probará primero los paneles laterales y luego evaluará si alguno conviene pasarlo a modal).*
- **Anti-patrón prohibido:** No abusar de cards, y **nunca** usar el estilo típico de IA (card redondeada con mueca/barrita de color en un costado). Se usa estética editorial limpia con divisores `1px`.
- **Títulos y símbolos (regla acordada):**
  - Mantener **títulos y subtítulos cortos y concisos** que indiquen claramente qué muestra la sección (preferentemente usando los nombres directos de la consigna).
  - **No usar** el separador `·` en títulos, textos ni etiquetas, ni el símbolo `§`. Las referencias normativas y de procedimientos se escriben de forma explícita (por ejemplo, `ISO 9001 (4.4, 7.5)` o `ISO 19011, ap. 5.2`).
- **Píldoras resaltadas (`InlineBadges.jsx` + `src/theme.css`):**
  - Toda mención a la norma ISO o sus apartados se envuelve en `.pill-norm` (píldora redondeada azul petróleo).
  - Todo código de papel de trabajo (`PROC-PYM-PMH-01`, `LV-SGC-AUDMH-01`, `MAT-SGC-RYSH-01`, etc.) se envuelve en `.pill-code` (píldora redondeada verde monoespaciada). Sobre banners verdes se usa `.pill-on-brand` para sostener alto contraste.
- **Tarjetas FODA (`SupportDrawer.jsx`):**
  - Los 4 cuadrantes usan colores saturados y diferenciados (`--foda-f-*`, `--foda-o-*`, `--foda-d-*`, `--foda-a-*`) en modo claro y oscuro, con efecto hover `.foda-card` (`translateY(-3px)` y sombra suave).
- **Paleta de colores (centralizada en `src/theme.css`):**
  - **Modo claro (por defecto):** verde principal `#97DE50` en navs y banners, fondo `#FCF5D2` (`--bg-surface: #FFFDF4`), tinta `#101B24`, botones en tonos de verde (`--btn-bg`, `--btn-bg-hover`, `--btn-active-bg`).
  - **Modo oscuro (`html[data-theme='dark']`):** derivado de la paleta clara (`--bg-page: #101B24`, `--bg-surface: #172530`, `--bg-surface-alt: #1E303D`, texto `--ink-primary: #F5EFD6`, banners verde bosque `--green-brand: #214B1E` con borde `--brand-border: #72BC2F`, botones principales `#97DE50` y diagrama SVG adaptado con variables CSS). Conmutador `Oscuro` / `Claro` en `Navbar.jsx` persistido en `localStorage` (`sgc-theme`).
- **Navegación por teclado (`src/App.jsx`):**
  - `ArrowLeft` / `ArrowRight` saltan entre las etapas 1–5 debajo de la barra fija (`scroll-padding-top: 108px`).
  - `ArrowUp` / `ArrowDown` desplazan suavemente dentro de los límites de la etapa actual sin saltar a la anterior o siguiente.
  - Se desactiva automáticamente cuando el foco está en `<input>`, `<textarea>`, `<select>`, contenido editable o cuando está abierto `SupportDrawer` (que se cierra con `Escape`).
- **Tipografías offline + selector:** `Ranade`, `Manrope`, `Libre Baskerville` y `Arvo` empaquetadas localmente, con selector activo en `Navbar.jsx` para comparar en vivo cuál queda mejor.
- **Legibilidad del código:** Mantener comentarios sencillos en español en `src/theme.css` (ej. `/* // Títulos, subtítulos y párrafos */`) y sobre cada bloque visual JSX para editar clases de Tailwind con facilidad.
- **Datos institucionales en `src/data/tfiData.js`:**
  - Ya cargados los **7 integrantes reales** y la cátedra (`[Materia: Cátedra Sistemas de Gestión de la Calidad - UTN-FRT]`).
  - Pendiente únicamente reemplazar `href` de `docLinks` con los enlaces finales a documentos.

---

## 6. Verificación realizada hasta ahora

- **`npm run build`:** ejecutado tras el último ajuste y aprobado sin errores (`2.81 s`, generando bundle con las 4 fuentes locales incluidas).
- **Búsqueda de caracteres prohibidos:** `0` ocurrencias de `·` y `§` en `src/` e `index.html`.
- **Verificación funcional y visual en navegador (`http://localhost:5174/` a `1280x800`):**
  - `0` errores de consola, `0` peticiones fallidas (`39` requests), `0` desbordes horizontales de documento tanto en **modo claro** como en **modo oscuro**.
  - Probados: selector tipográfico, conmutador `Oscuro` / `Claro` y diagrama SVG de 7 etapas en ambos temas, calculadora `50/30/20`, simulador de inspección, Plan (`28` actividades) y Lista de Verificación (`29` ítems, `NC #1` y `OBS #19`), matriz `MAT-SGC-RYSH-01`, vista `REG-SGC-NC-01`/`OBS-01`, `SupportDrawer` (`FODA` con sus 4 colores saturados y elevación `-3px` en hover, `Riesgos GRIE`, `Objetivos`, `RRHH`, `Proveedores PROD-COM-SYEP-01` y `Anexos`).
  - Verificadas las píldoras `.pill-norm` (`19` en página principal) y `.pill-code` (`27` en página principal) en ambos modos, además de las pestañas de `SupportDrawer`.
  - Verificada la navegación con flechas del teclado: `ArrowRight` (`1 -> 2 -> 3 -> 4 -> 5`), `ArrowDown`/`ArrowUp` acotados dentro de `#proceso`, `ArrowLeft` de regreso a `scrollY = 0` y preservación del comportamiento nativo al enfocar `#batch-kg` o el `<select>` de fuentes.

---

## 7. Cómo continuar en la otra PC

1. Clonar o actualizar el repositorio:
   ```bash
   git clone https://github.com/FerreyraBernabe/sgc-ecopack.git
   cd sgc-ecopack
   git pull origin main
   npm install
   npm run dev
   ```
2. **Pendientes menores de la web (Fase 1):**
   - Evaluar en vivo las fuentes del selector y el fondo `#FCF5D2` vs `#FFFFFF` (y revisar la propuesta de modo oscuro).
   - Definir si algún apartado del panel lateral (`SupportDrawer`) pasa a modal y si se integra algún diagrama de `doc/diagramas/`.
   - Reemplazar los enlaces `href` de `docLinks` en `src/data/tfiData.js` con las URLs finales de los documentos.
3. **Siguiente etapa — Definir y construir la API (Fase 2):**
   - Acordar qué entidades/procesos manejará la API (por ejemplo: CRUD de hallazgos `MAT-SGC-RYSH-01` / `REG-SGC-HALL-01`, ejecución de auditorías y checklists `LV-SGC-AUDMH-01`, o registros diarios de planta `REG-PYM-PDI-01` / `REG-PYM-CCAL-01`).
   - Elegir stack de backend y persistencia, y conectar el frontend vía `fetch` manteniendo respaldo local para exposiciones offline.
