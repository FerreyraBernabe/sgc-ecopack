import { useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import HeroCompany from './components/HeroCompany.jsx';
import InterviewsSection from './components/InterviewsSection.jsx';
import ProcessSection from './components/ProcessSection.jsx';
import AuditSection from './components/AuditSection.jsx';
import CorrectiveActionsSection from './components/CorrectiveActionsSection.jsx';
import SupportDrawer from './components/SupportDrawer.jsx';
import FooterSection from './components/FooterSection.jsx';
import { AUDIT_CHECKLIST_INITIAL, EXTERNAL_FINDINGS_INITIAL } from './data/auditData.js';
import { FINDINGS_INITIAL } from './data/actionsData.js';
import { RISKS_INITIAL } from './data/tfiData.js';
import { askBotpress, closeBotpressChat, initBotpress, subscribeBotpress } from './utils/botpress.js';

// Orden secuencial de las 5 etapas principales para navegación con flechas del teclado
const STAGE_IDS = ['empresa', 'entrevistas', 'proceso', 'auditoria', 'acciones'];

// Claves de localStorage para persistir datos dinámicos (con restauración a valores iniciales)
const STORAGE_KEYS = {
  theme: 'sgc-theme',
  risks: 'sgc-ecopack-risks-v1',
  externalFindings: 'sgc-ecopack-ext-findings-v1',
  findings: 'sgc-ecopack-findings-v1',
};

const loadStoredArray = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length ? parsed : fallback;
  } catch {
    return fallback;
  }
};

export default function App() {
  // Selector de tema claro/oscuro (persiste en localStorage; por defecto claro)
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.theme);
      return saved === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });
  // Selector de tipografía local activa (por defecto Ranade + Manrope)
  const [activeFont, setActiveFont] = useState('ranade-manrope');
  // Sección visible en pantalla para marcar el enlace activo en la barra verde
  const [activeSection, setActiveSection] = useState('empresa');
  // Pestaña abierta en el panel lateral de respaldos (null = cerrado)
  const [supportTab, setSupportTab] = useState(null);
  // Porcentaje de avance de lectura para la barra sutil del encabezado
  const [scrollProgress, setScrollProgress] = useState(0);

  // Estado compartido: Checklist LV, Hallazgos Operativos Externos, Hallazgos SGC y Riesgos GRIE (con localStorage)
  const [checklist, setChecklist] = useState(AUDIT_CHECKLIST_INITIAL);
  const [externalFindings, setExternalFindings] = useState(() =>
    loadStoredArray(STORAGE_KEYS.externalFindings, EXTERNAL_FINDINGS_INITIAL)
  );
  const [findings, setFindings] = useState(() =>
    loadStoredArray(STORAGE_KEYS.findings, FINDINGS_INITIAL)
  );
  const [risks, setRisks] = useState(() => loadStoredArray(STORAGE_KEYS.risks, RISKS_INITIAL));

  const [selectedFindingCode, setSelectedFindingCode] = useState(() => findings[0]?.code || FINDINGS_INITIAL[0].code);
  const [draftFromAudit, setDraftFromAudit] = useState(null);
  // Estado del asistente Botpress y aviso contextual breve
  const [botpressStatus, setBotpressStatus] = useState({ ready: false, error: false, isOpen: false });
  const [assistantNotice, setAssistantNotice] = useState('');
  const noticeTimerRef = useRef(null);

  // Referencias para encadenar desplazamientos rápidos con flechas sin perder precisión
  const pendingStageRef = useRef(null);
  const pendingVerticalRef = useRef(null);

  // Carga diferida y segura del widget Botpress v5.0 (no rompe si no hay internet)
  useEffect(() => {
    const unsubscribe = subscribeBotpress(setBotpressStatus);
    initBotpress();
    return () => {
      unsubscribe();
      if (noticeTimerRef.current) clearTimeout(noticeTimerRef.current);
    };
  }, []);

  // Cierra el chat de Botpress si se abre el panel lateral para evitar superposiciones
  useEffect(() => {
    if (supportTab !== null) {
      closeBotpressChat();
    }
  }, [supportTab]);

  // Sincroniza el atributo data-theme en <html> y guarda la preferencia
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch {
      // Ignora restricciones de almacenamiento local
    }
  }, [theme]);

  // Persiste datos dinámicos en localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.risks, JSON.stringify(risks));
    } catch {
      // Ignora errores de cuota
    }
  }, [risks]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.externalFindings, JSON.stringify(externalFindings));
    } catch {
      // Ignora errores de cuota
    }
  }, [externalFindings]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.findings, JSON.stringify(findings));
    } catch {
      // Ignora errores de cuota
    }
  }, [findings]);

  // Sincroniza el atributo data-font en <html> cada vez que cambia el selector de fuentes
  useEffect(() => {
    document.documentElement.setAttribute('data-font', activeFont);
  }, [activeFont]);

  // Detecta qué sección de los 5 actos está en vista para resaltar el menú superior
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('main > section[id]'));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-25% 0px -60% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Sincroniza la barra de progreso de lectura al hacer scroll
  useEffect(() => {
    const updateProgress = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));
      setScrollProgress(pct);
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  // Navegación con flechas direccionales: Izquierda/Derecha cambian de etapa (1-5); Arriba/Abajo recorren la etapa actual
  useEffect(() => {
    const getHeaderOffset = () => {
      const header = document.querySelector('header');
      return (header ? header.getBoundingClientRect().height : 96) + 10;
    };

    const getCurrentStageIndex = (headerOffset) => {
      const now = Date.now();
      if (pendingStageRef.current && now - pendingStageRef.current.ts < 550) {
        return pendingStageRef.current.index;
      }
      let currentIndex = 0;
      for (let i = 0; i < STAGE_IDS.length; i += 1) {
        const el = document.getElementById(STAGE_IDS[i]);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= headerOffset + 48) {
          currentIndex = i;
        }
      }
      return currentIndex;
    };

    const handleKeyDown = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      if (e.key === 'Escape' && supportTab !== null) {
        setSupportTab(null);
        return;
      }

      if (supportTab !== null || botpressStatus.isOpen) return;

      const activeTag = document.activeElement?.tagName;
      if (
        activeTag === 'INPUT' ||
        activeTag === 'TEXTAREA' ||
        activeTag === 'SELECT' ||
        activeTag === 'IFRAME' ||
        document.activeElement?.isContentEditable
      ) {
        return;
      }

      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        const headerOffset = getHeaderOffset();
        const currentIndex = getCurrentStageIndex(headerOffset);
        const delta = e.key === 'ArrowRight' ? 1 : -1;
        const nextIndex = Math.max(0, Math.min(STAGE_IDS.length - 1, currentIndex + delta));
        const targetEl = document.getElementById(STAGE_IDS[nextIndex]);
        if (!targetEl) return;

        const targetY =
          nextIndex === 0 ? 0 : Math.max(0, targetEl.getBoundingClientRect().top + window.scrollY - headerOffset);

        pendingStageRef.current = { index: nextIndex, ts: Date.now() };
        pendingVerticalRef.current = null;
        setActiveSection(STAGE_IDS[nextIndex]);
        window.scrollTo({ top: targetY, behavior: 'smooth' });
        return;
      }

      if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
        e.preventDefault();
        const headerOffset = getHeaderOffset();
        const currentIndex = getCurrentStageIndex(headerOffset);
        const currentId = STAGE_IDS[currentIndex];
        const sectionEl = document.getElementById(currentId);
        if (!sectionEl) return;

        const rect = sectionEl.getBoundingClientRect();
        const sectionTop = rect.top + window.scrollY;
        const sectionBottom = sectionTop + sectionEl.offsetHeight;
        const minY = currentIndex === 0 ? 0 : Math.max(0, sectionTop - headerOffset);
        const maxY = Math.max(minY, sectionBottom - window.innerHeight + 24);

        const step = Math.round(Math.min(340, Math.max(180, (window.innerHeight - headerOffset) * 0.42)));
        const now = Date.now();
        const baseY =
          pendingVerticalRef.current &&
          pendingVerticalRef.current.sectionId === currentId &&
          now - pendingVerticalRef.current.ts < 450
            ? pendingVerticalRef.current.targetY
            : window.scrollY;

        const nextY =
          e.key === 'ArrowDown'
            ? Math.min(maxY, Math.max(minY, baseY + step))
            : Math.max(minY, Math.min(maxY, baseY - step));

        pendingVerticalRef.current = { sectionId: currentId, targetY: nextY, ts: now };
        window.scrollTo({ top: nextY, behavior: 'smooth' });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [supportTab, botpressStatus.isOpen]);

  // Navega suavemente a una sección compensando la altura de la barra fija
  const handleNavigateSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    const header = document.querySelector('header');
    const offset = (header ? header.getBoundingClientRect().height : 96) + 10;
    const targetY =
      sectionId === STAGE_IDS[0] ? 0 : Math.max(0, el.getBoundingClientRect().top + window.scrollY - offset);
    setActiveSection(sectionId);
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  // Lista de Verificación LV-SGC-AUDMH-01
  const handleUpdateChecklistItem = (itemNumber, newResult) => {
    setChecklist((prev) =>
      prev.map((item) => (item.n === itemNumber ? { ...item, result: newResult } : item))
    );
  };

  const handleResetChecklist = () => {
    setChecklist(AUDIT_CHECKLIST_INITIAL);
  };

  const handleDeriveFinding = (checklistItem) => {
    setDraftFromAudit(checklistItem);
    handleNavigateSection('acciones');
  };

  // Hallazgos Operativos Externos (fuera de LV)
  const handleAddExternalFinding = (item) => {
    setExternalFindings((prev) => [item, ...prev]);
  };

  const handleUpdateExternalFinding = (id, patch) => {
    setExternalFindings((prev) => prev.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  };

  const handleResetExternalFindings = () => {
    setExternalFindings(EXTERNAL_FINDINGS_INITIAL);
    try {
      localStorage.removeItem(STORAGE_KEYS.externalFindings);
    } catch {
      // Ignora restricciones
    }
  };

  const handleDeriveExternalFinding = (extItem) => {
    setDraftFromAudit({ ...extItem, isExternal: true });
    handleNavigateSection('acciones');
  };

  // Acciones Correctivas y Verificación de Eficacia
  const handleUpdateFindingStatus = (code, newStatus) => {
    setFindings((prev) => prev.map((f) => (f.code === code ? { ...f, status: newStatus } : f)));
  };

  const handleUpdateFindingVerification = (code, patch) => {
    setFindings((prev) => prev.map((f) => (f.code === code ? { ...f, ...patch } : f)));
  };

  const handleAddFinding = (newFinding) => {
    setFindings((prev) => {
      const exists = prev.some((f) => f.code === newFinding.code);
      return exists ? prev.map((f) => (f.code === newFinding.code ? newFinding : f)) : [...prev, newFinding];
    });
    setSelectedFindingCode(newFinding.code);
  };

  const handleResetFindings = () => {
    setFindings(FINDINGS_INITIAL);
    setSelectedFindingCode(FINDINGS_INITIAL[0].code);
    try {
      localStorage.removeItem(STORAGE_KEYS.findings);
    } catch {
      // Ignora restricciones
    }
  };

  // Riesgos y Oportunidades dinámicos (GRIE-SGC-RYO-01)
  const handleUpdateRiskScore = (id, field, val) => {
    setRisks((prev) => prev.map((r) => (r.id === id ? { ...r, [field]: Number(val) } : r)));
  };

  const handleAddRisk = (newRisk) => {
    setRisks((prev) => [...prev, newRisk]);
  };

  const handleDeleteRisk = (id) => {
    setRisks((prev) => prev.filter((r) => r.id !== id));
  };

  const handleResetRisks = () => {
    setRisks(RISKS_INITIAL);
    try {
      localStorage.removeItem(STORAGE_KEYS.risks);
    } catch {
      // Ignora restricciones
    }
  };

  // Abre Botpress y envía contexto estructurado del hallazgo / eficacia / cambios SGC
  const handleAskAssistant = async (promptText) => {
    const res = await askBotpress(promptText);
    setAssistantNotice(res.message);
    if (noticeTimerRef.current) clearTimeout(noticeTimerRef.current);
    noticeTimerRef.current = setTimeout(() => setAssistantNotice(''), 5000);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Barra fija superior con navegación, selector de fuentes, tema y respaldos */}
      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        activeFont={activeFont}
        onChangeFont={setActiveFont}
        activeSection={activeSection}
        onOpenSupport={setSupportTab}
        scrollProgress={scrollProgress}
      />

      {/* Aviso discreto al interactuar con el Asistente SGC (Botpress) */}
      {assistantNotice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed left-4 bottom-4 z-40 max-w-md px-4 py-2.5 text-xs sm:text-sm font-semibold border shadow-md"
          style={{
            backgroundColor: 'var(--bg-surface)',
            color: 'var(--ink-primary)',
            borderColor: 'var(--green-border)',
          }}
        >
          {assistantNotice}
        </div>
      )}

      {/* Contenedor principal con los 5 actos de la exposición */}
      <main className="mx-auto w-full max-w-6xl px-4 sm:px-6 flex-1">
        <HeroCompany onOpenSupport={setSupportTab} />
        <InterviewsSection onOpenSupport={setSupportTab} onNavigateSection={handleNavigateSection} />
        <ProcessSection onOpenSupport={setSupportTab} />
        <AuditSection
          checklist={checklist}
          onUpdateChecklistItem={handleUpdateChecklistItem}
          onResetChecklist={handleResetChecklist}
          onDeriveFinding={handleDeriveFinding}
          externalFindings={externalFindings}
          onAddExternalFinding={handleAddExternalFinding}
          onUpdateExternalFinding={handleUpdateExternalFinding}
          onResetExternalFindings={handleResetExternalFindings}
          onDeriveExternalFinding={handleDeriveExternalFinding}
          onAskAssistant={handleAskAssistant}
        />
        <CorrectiveActionsSection
          findings={findings}
          selectedCode={selectedFindingCode}
          onSelectFinding={setSelectedFindingCode}
          onUpdateFindingStatus={handleUpdateFindingStatus}
          onUpdateFindingVerification={handleUpdateFindingVerification}
          onAddFinding={handleAddFinding}
          onResetFindings={handleResetFindings}
          draftFromAudit={draftFromAudit}
          onClearDraft={() => setDraftFromAudit(null)}
          onOpenSupport={setSupportTab}
          onAskAssistant={handleAskAssistant}
        />
        <FooterSection onOpenSupport={setSupportTab} />
      </main>

      {/* Panel lateral derecho desplegable para consultar apartados de apoyo bajo demanda */}
      <SupportDrawer
        openTab={supportTab}
        onSelectTab={setSupportTab}
        onClose={() => setSupportTab(null)}
        onNavigateSection={handleNavigateSection}
        risks={risks}
        onUpdateRiskScore={handleUpdateRiskScore}
        onAddRisk={handleAddRisk}
        onDeleteRisk={handleDeleteRisk}
        onResetRisks={handleResetRisks}
      />
    </div>
  );
}
