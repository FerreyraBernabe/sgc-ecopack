// Integración segura de Botpress Webchat v5.0 (carga diferida, compatible offline y API de cliente)

const BOTPRESS_INJECT_URL = 'https://cdn.botpress.cloud/webchat/v5.0/inject.js';
const BOTPRESS_CONFIG_URL = 'https://files.bpcontent.cloud/2026/12/01/06/20261201063940-Y7OK7YVT.js';

let loadPromise = null;
let botpressReady = false;
let botpressError = false;
let chatIsOpen = false;
const listeners = new Set();

const notify = () => {
  const snapshot = getBotpressStatus();
  listeners.forEach((fn) => {
    try {
      fn(snapshot);
    } catch {
      // Ignora errores de suscriptores
    }
  });
};

export function getBotpressStatus() {
  return {
    ready: botpressReady || Boolean(typeof window !== 'undefined' && window.botpress),
    error: botpressError,
    isOpen: chatIsOpen,
  };
}

export function subscribeBotpress(listener) {
  listeners.add(listener);
  listener(getBotpressStatus());
  return () => listeners.delete(listener);
}

function appendScript(src, defer = false) {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${src}"]`);
    if (existing) {
      resolve();
      return;
    }
    const script = document.createElement('script');
    script.src = src;
    if (defer) script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`No se pudo cargar ${src}`));
    document.body.appendChild(script);
  });
}

function bindBotpressEvents() {
  try {
    const bp = window.botpress;
    if (!bp || typeof bp.on !== 'function') return;
    bp.on('webchat:opened', () => {
      chatIsOpen = true;
      notify();
    });
    bp.on('webchat:closed', () => {
      chatIsOpen = false;
      notify();
    });
    bp.on('webchat:ready', () => {
      botpressReady = true;
      botpressError = false;
      notify();
    });
  } catch {
    // Algunos builds de webchat no exponen los mismos nombres de evento
  }
}

// Carga los scripts de Botpress una sola vez sin romper la app si no hay conexión a internet
export function initBotpress() {
  if (typeof window === 'undefined') return Promise.resolve(false);
  if (loadPromise) return loadPromise;

  loadPromise = appendScript(BOTPRESS_INJECT_URL, false)
    .then(() => appendScript(BOTPRESS_CONFIG_URL, true))
    .then(() => {
      botpressReady = true;
      botpressError = false;
      bindBotpressEvents();
      notify();
      return true;
    })
    .catch(() => {
      botpressError = true;
      notify();
      return false;
    });

  return loadPromise;
}

export function closeBotpressChat() {
  try {
    if (window.botpress && typeof window.botpress.close === 'function') {
      window.botpress.close();
      chatIsOpen = false;
      notify();
    }
  } catch {
    // Ignora si el widget aún no está montado
  }
}

async function copyToClipboard(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback silencioso
  }
  return false;
}

// Abre Botpress y envía el contexto estructurado (con copia automática al portapapeles como respaldo)
export async function askBotpress(promptText) {
  const copied = await copyToClipboard(promptText);

  if (typeof window === 'undefined' || !window.botpress) {
    return {
      ok: false,
      sent: false,
      copied,
      message: copied
        ? 'Asistente sin conexión en este momento. El contexto se copió al portapapeles.'
        : 'Asistente Botpress no disponible sin conexión a internet.',
    };
  }

  try {
    const bp = window.botpress;
    if (typeof bp.open === 'function') {
      bp.open();
      chatIsOpen = true;
      notify();
    }

    let sent = false;
    // Pequeña espera para asegurar que el iframe del webchat esté listo antes de enviar
    if (typeof bp.sendMessage === 'function') {
      await new Promise((r) => setTimeout(r, 350));
      try {
        await bp.sendMessage(promptText);
        sent = true;
      } catch {
        sent = false;
      }
    }

    return {
      ok: true,
      sent,
      copied,
      message: sent
        ? 'Contexto enviado al Asistente SGC en Botpress.'
        : copied
          ? 'Asistente abierto. Contexto copiado al portapapeles (pegá con Ctrl+V si no se envió automáticamente).'
          : 'Asistente SGC abierto.',
    };
  } catch {
    return {
      ok: false,
      sent: false,
      copied,
      message: copied
        ? 'No se pudo abrir el chat automáticamente; contexto copiado al portapapeles.'
        : 'No se pudo conectar con el Asistente SGC.',
    };
  }
}

// Constructores de prompts breves y precisos para cada etapa del flujo SGC
export function buildExternalFindingPrompt(item) {
  return [
    `Evaluá este hallazgo operativo de Ecopack S.A. (Producción de Maples de Huevo - ISO 9001:2015):`,
    `- ID: ${item.id} (${item.date})`,
    `- Origen: ${item.source} | Reportado por: ${item.reportedBy}`,
    `- Etapa / Área afectada: ${item.area}`,
    `- Descripción: ${item.description}`,
    `- Evidencia inicial: ${item.evidence}`,
    `Indicá: 1) Clasificación sugerida (NC Mayor/Menor, OBS u OPM), 2) Cláusula ISO 9001:2015 vinculada y 3) Acción de contención y tratamiento inicial.`,
  ].join('\n');
}

export function buildFindingAnalysisPrompt(finding) {
  return [
    `Analizá este hallazgo registrado en Ecopack S.A. (Producción de Maples de Huevo - ISO 9001:2015):`,
    `- Código: ${finding.code} | Tipo actual: ${finding.type} | Origen: ${finding.origin}`,
    `- Requisito: ${finding.requirement}`,
    `- Descripción: ${finding.description}`,
    `- Evidencia: ${finding.evidence}`,
    finding.rootCause ? `- Causa raíz / análisis: ${finding.rootCause}` : '',
    `Sugerí validación de clasificación, posibles huecos en el análisis de causa raíz y mejoras al plan de acción.`,
  ]
    .filter(Boolean)
    .join('\n');
}

export function buildEfficacyPrompt(finding) {
  const actionsSummary = (finding.actionPlan || [])
    .map((a, i) => `${i + 1}) ${a.action} (${a.state})`)
    .join('; ');
  return [
    `Evaluá la VERIFICACIÓN DE EFICACIA (ISO 9001:2015, ap. 10.2.1 d) de este hallazgo de Ecopack S.A.:`,
    `- Código: ${finding.code} (${finding.type}) | Requisito: ${finding.requirement}`,
    `- Causa raíz: ${finding.rootCause}`,
    `- Plan de acción: ${actionsSummary || 'Sin acciones detalladas'}`,
    `- Método de verificación: ${finding.verificationMethod}`,
    `- Evidencia objetiva recolectada: ${finding.verificationEvidence || 'Pendiente de carga'}`,
    `- Estado actual de eficacia: ${finding.efficacy}`,
    `Indicá si la evidencia alcanza para confirmar eficacia y cerrar el hallazgo, o qué evidencia objetiva adicional debería verificarse en planta.`,
  ].join('\n');
}

export function buildSgcChangesPrompt(finding) {
  return [
    `Evaluá CAMBIOS AL SGC Y ACTUALIZACIÓN DE RIESGOS (ISO 9001:2015, ap. 10.2.1 e–f) para el cierre de este hallazgo en Ecopack S.A.:`,
    `- Código: ${finding.code} (${finding.type}) | Requisito: ${finding.requirement}`,
    `- Causa raíz: ${finding.rootCause}`,
    `- Extensión a procesos similares: ${finding.similarProcesses || 'No especificada'}`,
    `- Cambios al SGC propuestos: ${finding.sgcChanges || 'Sin definir'}`,
    `Sugerí: 1) Si corresponde actualizar la matriz GRIE-SGC-RYO-01 (y qué riesgo/control agregar), 2) Si requiere modificar PROC-PYM-PMH-01 o PROD-PYM-PMH-01, y 3) Requisitos mínimos para autorizar el cierre formal.`,
  ].join('\n');
}
