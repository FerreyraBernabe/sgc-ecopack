# Contexto del Proyecto y Estado Actual — `sgc-ecopack`

> Documento de continuidad para retomar el desarrollo desde otra PC usando este mismo repositorio (`https://github.com/FerreyraBernabe/sgc-ecopack.git`).

---

## 1. Objetivo general del proyecto (2 etapas)

1. **Página web de presentación del TFI (Implementada en versión base / pendiente de ajustes visuales y contenido final):**
   - Presentación ejecutiva e interactiva del **Trabajo Final Integrador (TFI)** de la materia **Sistemas de Gestión de la Calidad** sobre el caso real **Ecopack S.A.**
   - Pensada para una exposición oral de **30 a 45 minutos** (45 min como máximo), **no** como documentación online extensa.
   - Deben ponderar sobre el resto los **3 pilares centrales**:
     1. **Procesos y Procedimientos** (`doc/papeles-de-trabajo/8_Procesos y procedimientos`)
     2. **Auditoría Interna** (`doc/papeles-de-trabajo/15_Auditoria interna`)
     3. **Acciones Correctivas** (`doc/papeles-de-trabajo/16_Acciones correctivas`)
2. **API del SGC / Auditoría Interna / Hallazgos de No Conformidades (Pendiente / A definir):**
   - Se diseñará y conectará después de cerrar los ajustes de la página web.
   - Ya existe una vista previa de contrato JSON en la sección de Acciones Correctivas para facilitar la futura integración por `fetch`.

---

## 2. Estado actual del repositorio

- **Remoto:** `https://github.com/FerreyraBernabe/sgc-ecopack.git` (rama `main`)
- **Commits previos:**
  - `074b8c1` — `feat: presentacion interactiva SGC Ecopack (React + Vite + Tailwind)` (autor: `FerreyraBernabe <bernabeferreyra78@gmail.com>`)
  - `f0b9009` — `add documentación tfi` (incorporó la carpeta `doc/` con la consigna, documento TFI, entrevistas, diagramas y papeles de trabajo)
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
│   │   ├── Navbar.jsx           # Barra fija verde (#97DE50), nav 5 actos, selector de fuentes y botón Respaldos
│   │   ├── HeroCompany.jsx      # Acto 1: Descripción corta de Ecopack + accesos a §2, §3 y §4
│   │   ├── InterviewsSection.jsx# Acto 2: Entrevistas (previa cert., estado actual, futuro) + §5, §6, §7, §9.1
│   │   ├── ProcessSection.jsx   # Acto 3 (Pilar 1): Flujo SVG 7 etapas, calc. 50/30/20, simulador calidad + §9.2, §10-14
│   │   ├── AuditSection.jsx     # Acto 4 (Pilar 2): PROG 2027, PLAN 28 acts. y Checklist interactivo 29 ítems
│   │   ├── CorrectiveActionsSection.jsx # Acto 5 (Pilar 3): Matriz MAT-SGC-RYSH-01, fichas 5 Porqués y alta JSON
│   │   ├── SupportDrawer.jsx    # Panel lateral derecho con apartados secundarios y simuladores (§7 y §14)
│   │   └── FooterSection.jsx    # Cierre PHVA (§17) y placeholders de 7 integrantes, cátedra y enlaces
│   ├── data/
│   │   ├── tfiData.js           # Empresa, entrevistas, placeholders y apartados de soporte
│   │   ├── processData.js       # 7 etapas de PROC-PYM-PMH-01 / PROD-PYM-PMH-01
│   │   ├── auditData.js         # PROG-SGC-AUDMH-01, PLAN-SGC-AUDMH-01 (28), LV-SGC-AUDMH-01 (29)
│   │   └── actionsData.js       # REG-SGC-NC-01, REG-SGC-OBS-01 y estados MAT-SGC-RYSH-01
│   ├── theme.css                # Tokens de colores, botones verdes, fuentes locales y utilidades comentadas
│   ├── index.css                # Entrada de Tailwind + theme.css
│   ├── main.jsx                 # Imports locales de Manrope, Libre Baskerville y Arvo (@fontsource)
│   └── App.jsx                  # Estado compartido entre Checklist (Acto 4), Hallazgos (Acto 5) y Drawer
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
  - Lista de Verificación de **29 preguntas** (`LV-SGC-AUDMH-01`) con 2 hallazgos iniciales reales: ítem `#1` (`No Conforme`, §4.4/§7.5) e ítem `#19` (`Observación`, §8.5.2).
- **Acciones Correctivas (`MAT-SGC-RYSH-01` + `REG-SGC-HALL-01`):**
  - `REG-SGC-NC-01` (08/03/2027, §4.4.2 y §7.5, falta de fichas formalmente documentadas, criticidad `6 - Alta`, 5 Porqués, estado **En tratamiento**).
  - `REG-SGC-OBS-01` (12/03/2027, §8.5.2, falta de etiquetado e identificación de lotes/pallets en depósito, criticidad `6 - Alta`, 5 Porqués, estado **En tratamiento**).
  - Ambos con acciones hasta `02/04/2027` y verificación prevista el `26/04/2027`.
- **Respaldos destacados:** Proveedores (`PROD-COM-SYEP-01` requiere 10 pts en ≥ 75% [3 de 4] para el alta y evalúa 5 criterios anualmente), Riesgos (`GRIE-SGC-RYO-01`: 12 riesgos + 5 oportunidades con I/P), Capacitación (solo diseño de encuesta `ENC-RRHH-DNCAP-01` y estructura del plan, sin cursos ficticios).

---

## 5. Lineamientos visuales y de código

- **Estructura de presentación:** 5 actos en la vista principal + **paneles laterales (`SupportDrawer.jsx`)** para los apartados secundarios. *(El usuario probará primero los paneles laterales y luego evaluará si alguno conviene pasarlo a modal).*
- **Anti-patrón prohibido:** No abusar de cards, y **nunca** usar el estilo típico de IA (card redondeada con mueca/barrita de color en un costado). Se usa estética editorial limpia con divisores `1px`.
- **Paleta de colores (centralizada en `src/theme.css`):**
  - Verde principal para navs y banners: `#97DE50`
  - Fondo base: `#FCF5D2` *(si no convence al probarlo, cambiar `--bg-page` a `#FFFFFF`)*
  - Títulos, subtítulos, párrafos y `<strong>`: `#101B24`
  - Botones principales y activos: **tonos de verde** (`--btn-bg`, `--btn-bg-hover`, `--btn-active-bg`), nunca oscuros `#101B24` de fondo.
  - Tema oscuro: no se definió como requisito; queda a criterio si hace falta agregarlo más adelante.
- **Tipografías offline + selector:** `Ranade`, `Manrope`, `Libre Baskerville` y `Arvo` empaquetadas localmente, con selector activo en `Navbar.jsx` para comparar en vivo cuál queda mejor.
- **Legibilidad del código:** Mantener comentarios sencillos en español en `src/theme.css` (ej. `/* // Títulos, subtítulos y párrafos */`) y sobre cada bloque visual JSX para editar clases de Tailwind con facilidad.
- **Placeholders vigentes en `src/data/tfiData.js`:**
  - `subjectPlaceholder`: nombre de la cátedra/materia.
  - `teamPlaceholders`: 7 integrantes del grupo.
  - `docLinks`: enlaces reales (`href`) a los documentos finales.

---

## 6. Verificación realizada hasta ahora

- `npm run build` ejecutado y aprobado sin errores (2.13 s, generando bundle con las 4 fuentes locales incluidas).
- Verificación funcional y visual en navegador (`http://localhost:5173/`):
  - `0` errores de consola, `0` recursos fallidos, `0` desbordes horizontales.
  - Probado selector de las 5 combinaciones tipográficas, esquema SVG de 7 etapas sin recortes ni solapamientos, calculadora 50/30/20, simulador de inspección, filtros del Plan de Auditoría, contadores y filtro de hallazgos (`NC #1` y `OBS #19`) en el checklist de 29 ítems, derivación al formulario de Acciones Correctivas, vista de ficha `REG-SGC-OBS-01` y simuladores de `GRIE-SGC-RYO-01` y `PROD-COM-SYEP-01` dentro del panel lateral.

---

## 7. Cómo continuar en la otra PC

1. Clonar o actualizar el repositorio:
   ```bash
   git clone https://github.com/FerreyraBernabe/sgc-ecopack.git
   cd sgc-ecopack
   npm install
   npm run dev
   ```
2. **Pendientes inmediatos de la web (Fase 1):**
   - Probar en vivo las fuentes del selector, evaluar `#FCF5D2` vs `#FFFFFF`, ajustar tonos verdes en `src/theme.css` si hiciera falta.
   - Definir si algún apartado del panel lateral (`SupportDrawer`) pasa a modal y si se integra algún diagrama de `doc/diagramas/`.
   - Reemplazar los placeholders en `src/data/tfiData.js` (7 integrantes, cátedra y enlaces de documentos).
3. **Siguiente etapa — Definir y construir la API (Fase 2):**
   - Acordar qué entidades/procesos manejará la API (por ejemplo: CRUD de hallazgos `MAT-SGC-RYSH-01` / `REG-SGC-HALL-01`, ejecución de auditorías y checklists `LV-SGC-AUDMH-01`, o registros diarios de planta `REG-PYM-PDI-01` / `REG-PYM-CCAL-01`).
   - Elegir stack de backend y persistencia, y conectar el frontend vía `fetch` manteniendo respaldo local para exposiciones offline.
