import { useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import HeroCompany from './components/HeroCompany.jsx';
import InterviewsSection from './components/InterviewsSection.jsx';
import ProcessSection from './components/ProcessSection.jsx';
import AuditSection from './components/AuditSection.jsx';
import CorrectiveActionsSection from './components/CorrectiveActionsSection.jsx';
import SupportDrawer from './components/SupportDrawer.jsx';
import FooterSection from './components/FooterSection.jsx';
import { AUDIT_CHECKLIST_INITIAL } from './data/auditData.js';
import { FINDINGS_INITIAL } from './data/actionsData.js';

// Orden secuencial de las 5 etapas principales para navegación con flechas del teclado
const STAGE_IDS = ['empresa', 'entrevistas', 'proceso', 'auditoria', 'acciones'];

export default function App() {
  // Selector de tema claro/oscuro (persiste en localStorage; por defecto claro)
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('sgc-theme');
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

  // Estado compartido entre Auditoría Interna (LV-SGC-AUDMH-01) y Acciones Correctivas (MAT-SGC-RYSH-01)
  const [checklist, setChecklist] = useState(AUDIT_CHECKLIST_INITIAL);
  const [findings, setFindings] = useState(FINDINGS_INITIAL);
  const [selectedFindingCode, setSelectedFindingCode] = useState(FINDINGS_INITIAL[0].code);
  const [draftFromAudit, setDraftFromAudit] = useState(null);

  // Referencias para encadenar desplazamientos rápidos con flechas sin perder precisión
  const pendingStageRef = useRef(null);
  const pendingVerticalRef = useRef(null);

  // Sincroniza el atributo data-theme en <html> y guarda la preferencia
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('sgc-theme', theme);
    } catch {
      // Ignora restricciones de almacenamiento local
    }
  }, [theme]);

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

      if (supportTab !== null) return;

      const activeTag = document.activeElement?.tagName;
      if (
        activeTag === 'INPUT' ||
        activeTag === 'TEXTAREA' ||
        activeTag === 'SELECT' ||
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
  }, [supportTab]);

  // Actualiza el resultado de una pregunta en la Lista de Verificación
  const handleUpdateChecklistItem = (itemNumber, newResult) => {
    setChecklist((prev) =>
      prev.map((item) => (item.n === itemNumber ? { ...item, result: newResult } : item))
    );
  };

  // Restaura la Lista de Verificación al estado original del TFI
  const handleResetChecklist = () => {
    setChecklist(AUDIT_CHECKLIST_INITIAL);
  };

  // Deriva un ítem de Auditoría (NC / OBS / OPM) hacia el formulario de Acciones Correctivas
  const handleDeriveFinding = (checklistItem) => {
    setDraftFromAudit(checklistItem);
    const el = document.getElementById('acciones');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  // Cambia el estado de un hallazgo en la matriz MAT-SGC-RYSH-01
  const handleUpdateFindingStatus = (code, newStatus) => {
    setFindings((prev) => prev.map((f) => (f.code === code ? { ...f, status: newStatus } : f)));
  };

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

  // Agrega un hallazgo nuevo (o reemplaza si coincide código) y lo selecciona
  const handleAddFinding = (newFinding) => {
    setFindings((prev) => {
      const exists = prev.some((f) => f.code === newFinding.code);
      return exists ? prev.map((f) => (f.code === newFinding.code ? newFinding : f)) : [...prev, newFinding];
    });
    setSelectedFindingCode(newFinding.code);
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
        />
        <CorrectiveActionsSection
          findings={findings}
          selectedCode={selectedFindingCode}
          onSelectFinding={setSelectedFindingCode}
          onUpdateFindingStatus={handleUpdateFindingStatus}
          onAddFinding={handleAddFinding}
          draftFromAudit={draftFromAudit}
          onClearDraft={() => setDraftFromAudit(null)}
        />
        <FooterSection onOpenSupport={setSupportTab} />
      </main>

      {/* Panel lateral derecho desplegable para consultar apartados de apoyo bajo demanda */}
      <SupportDrawer
        openTab={supportTab}
        onSelectTab={setSupportTab}
        onClose={() => setSupportTab(null)}
        onNavigateSection={handleNavigateSection}
      />
    </div>
  );
}
