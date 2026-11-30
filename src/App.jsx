import { useEffect, useState } from 'react';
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

export default function App() {
  // Selector de tipografía local activa (por defecto Ranade + Manrope)
  const [activeFont, setActiveFont] = useState('ranade-manrope');
  // Sección visible en pantalla para marcar el enlace activo en la barra verde
  const [activeSection, setActiveSection] = useState('empresa');
  // Pestaña abierta en el panel lateral de respaldos (null = cerrado)
  const [supportTab, setSupportTab] = useState(null);

  // Estado compartido entre Auditoría Interna (LV-SGC-AUDMH-01) y Acciones Correctivas (MAT-SGC-RYSH-01)
  const [checklist, setChecklist] = useState(AUDIT_CHECKLIST_INITIAL);
  const [findings, setFindings] = useState(FINDINGS_INITIAL);
  const [selectedFindingCode, setSelectedFindingCode] = useState(FINDINGS_INITIAL[0].code);
  const [draftFromAudit, setDraftFromAudit] = useState(null);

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
      {/* Barra fija superior con navegación, selector de fuentes y botón de respaldos */}
      <Navbar
        activeFont={activeFont}
        onChangeFont={setActiveFont}
        activeSection={activeSection}
        onOpenSupport={setSupportTab}
      />

      {/* Contenedor principal con los 5 actos de la exposición */}
      <main className="mx-auto w-full max-w-6xl px-4 sm:px-6 flex-1">
        <HeroCompany onOpenSupport={setSupportTab} />
        <InterviewsSection onOpenSupport={setSupportTab} />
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
      />
    </div>
  );
}
