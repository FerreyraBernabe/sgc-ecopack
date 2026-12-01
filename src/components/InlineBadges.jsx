// Resalta automáticamente menciones a normas ISO/apartados y códigos de papeles de trabajo en píldoras redondeadas
import { DOC_CODES } from '../data/docCodes.js';

const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Construye dinámicamente el conjunto de códigos vigentes desde DOC_CODES para que cualquier cambio en docCodes.js siga resaltándose
const DYNAMIC_CODES = Array.from(new Set(Object.values(DOC_CODES)))
  .sort((a, b) => b.length - a.length)
  .map(escapeRegex);

const DYNAMIC_CODE_SET = new Set(Object.values(DOC_CODES));

const TOKEN_REGEX = new RegExp(
  `(\\bPROG\\/PLAN\\/LV-SGC-AUDMH-01\\b|${DYNAMIC_CODES.map((c) => `\\b${c}\\b`).join('|')}|\\b(?:TFI-DOC|PROC-[A-Z0-9-]+|PROD-[A-Z0-9-]+|REG-[A-Z0-9-]+|GRIE-[A-Z0-9-]+|IOBJ-[A-Z0-9-]+|FIIN-[A-Z0-9-]+|FIPT-[A-Z0-9-]+|ENC-[A-Z0-9-]+|PROG-[A-Z0-9-]+|PLAN-[A-Z0-9-]+|LV-[A-Z0-9-]+|MAT-[A-Z0-9-]+)\\b|\\bISO\\s+(?:9001|19011)(?::\\d{4})?(?:\\s*\\([^)]+\\)|,\\s*(?:ap\\.|punto)\\s*\\d+(?:\\.\\d+)*|:\\s*\\d+(?:\\.\\d+)*(?:\\s*\\/\\s*\\d+(?:\\.\\d+)*)?)?|\\bISO\\b|\\bcláusulas\\s*\\(?\\s*\\d+\\s+a\\s+\\d+\\s*\\)?|\\bCap\\.\\s*\\d+\\b|\\bap\\.\\s*\\d+(?:\\.\\d+)*\\b)`,
  'g'
);

const CODE_PREFIX_REGEX =
  /^(?:PROG\/PLAN\/LV-SGC-AUDMH-01|TFI-DOC|PROC-|PROD-|REG-|GRIE-|IOBJ-|FIIN-|FIPT-|ENC-|PROG-|PLAN-|LV-|MAT-)/;

const NORM_REGEX = /^(?:ISO\b|cláusulas\b|Cap\.|ap\.)/;

export function FormattedText({ text, onBrand = false }) {
  if (typeof text !== 'string' || !text) return text ?? null;

  const parts = [];
  let lastIndex = 0;
  let match;
  TOKEN_REGEX.lastIndex = 0;

  while ((match = TOKEN_REGEX.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    const extraBrandClass = onBrand ? ' pill-on-brand' : '';

    if (DYNAMIC_CODE_SET.has(token) || CODE_PREFIX_REGEX.test(token)) {
      parts.push(
        <span key={`${match.index}-${token}`} className={`pill-code${extraBrandClass}`}>
          {token}
        </span>
      );
    } else if (NORM_REGEX.test(token)) {
      parts.push(
        <span key={`${match.index}-${token}`} className={`pill-norm${extraBrandClass}`}>
          {token}
        </span>
      );
    } else {
      parts.push(token);
    }

    lastIndex = TOKEN_REGEX.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts.length ? parts : text;
}
