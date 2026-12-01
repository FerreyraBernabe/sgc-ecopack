// Constantes centralizadas de códigos vigentes y enlaces reales de papeles de trabajo
// Fuente de códigos: doc/papeles-de-trabajo/
// Editá un valor acá y se actualiza automáticamente en textos, píldoras, tablas y anexos.

export const DOC_CODES = {
  // Documento integrador
  TFI: 'TFI-DOC',

  // Procesos y procedimientos (carpeta 8)
  PROCESS_SHEET: 'PROC-PYM-PMH-01',
  PROCEDURE: 'PROD-PYM-PMH-01',
  REG_DAILY: 'REG-PYM-PDI-01',
  REG_QUALITY: 'REG-PYM-CCAL-01',

  // Riesgos y oportunidades (carpeta 7)
  RISKS: 'GRIE-SGC-RYO-01',

  // Política, objetivos e indicadores (carpeta 9)
  OBJECTIVES: 'IOBJ-SGC-OBJC-01',
  FIIN_CONF: 'FIIN-PYM-MHCONF-01',
  FIIN_MERMAS: 'FIIN-PYM-AMR-01',
  FIIN_PROD: 'FIIN-PYM-CPROD-01',
  FIIN_DISP: 'FIIN-PYM-DISP-01',
  FIIN_CEF: 'FIIN-SGC-CEF-01',
  FIIN_COMPER: 'FIIN-SGC-COMPER-01',

  // Descripciones de puesto (carpeta 12)
  JOB_ENPYM: 'FIPT-RRHH-ENPYM-01',
  JOB_AUXM: 'FIPT-RRHH-AUXM-01',
  JOB_OPLIN: 'FIPT-RRHH-OPLIN-01',
  JOB_RPAUD: 'FIPT-RRHH-RPAUD-04',

  // Encuestas (carpeta 13 y satisfacción del cliente)
  SURVEY_TRAINING: 'ENC-RRHH-DNCAP-01',
  SURVEY_CUSTOMER: 'ENC-SGC-SATC-01',

  // Proveedores (carpeta 14)
  SUPPLIERS: 'PROD-COM-SYEP-01',

  // Auditoría interna (carpeta 15)
  AUDIT_PROGRAM: 'PROG-SGC-AUDMH-01',
  AUDIT_PLAN: 'PLAN-SGC-AUDMH-01',
  AUDIT_PLAN_FOLLOWUP: 'PLAN-SGC-AUDMH-02',
  AUDIT_EXTERNAL: 'PLAN-SGC-AUDMH-EXT',
  AUDIT_CHECKLIST: 'LV-SGC-AUDMH-01',

  // Acciones correctivas (carpeta 16)
  FINDINGS_FORM: 'REG-SGC-HALL-01',
  FINDING_NC_01: 'REG-SGC-NC-01',
  FINDING_OBS_01: 'REG-SGC-OBS-01',
  FINDINGS_MATRIX: 'MAT-SGC-RYSH-01',
};

// Prefijo base para generar nuevos códigos de hallazgo en vivo (ej. REG-SGC-NC-02)
export const FINDING_CODE_PREFIX = 'REG-SGC';

// Equipo auditor vigente para hitos internos del programa (PROG-SGC-AUDMH-01)
export const AUDIT_TEAM = 'Equipo auditor externo a designar';

// Enlaces reales a Google Drive / Docs / Sheets / Forms de los papeles de trabajo
export const DOC_URLS = {
  TFI: 'https://docs.google.com/document/d/1sRG2PZ0IZWGyQPMmKBcGPHZhppMKfmgnkhGVL4yGpCQ/edit',
  PROCESS_SHEET: 'https://docs.google.com/document/u/0/d/18-AESSB_GZ6vOs0vPt8E2i2MvX3nyuJTMoLLpHMHi8w/edit',
  PROCEDURE: 'https://docs.google.com/document/u/0/d/1YzUqxWIBxP6isu_eN0PiQXBdcl9PS6wGdgVB7k1SmHU/edit',
  BPMN_PROCESS: 'https://drive.google.com/open?id=1spcZLjg2eRRdz3yL_23kSZfIDod2HISg',
  BPMN_SUBPROCESS: 'https://drive.google.com/open?id=1ZuUWXRQ-Ll0etYzqrRCRf2cK2RKHjDJ_',
  RISKS: 'https://docs.google.com/spreadsheets/u/0/d/1X8roFt0gw0pT5R_HYsSmlcmPRw1x8e4v/edit',
  OBJECTIVES: 'https://docs.google.com/spreadsheets/d/13m7wAKEOxdGxlATDCt8Zus26ZHIkr5SglvzNO9M-VNk/edit',
  FIIN_CONF: 'https://docs.google.com/document/d/1sp9i8dxfoIeV0jSLP5Y5IBIMd3T8E-cu/edit',
  FIIN_DISP: 'https://docs.google.com/document/d/1H8TtbWUNuYZtr0CUKNaV9ThjIdwoq1Bn/edit',
  FIIN_MERMAS: 'https://docs.google.com/document/d/1zD6H9pClYVfzgXjC4dkVxXbDLInSw0Cw/edit',
  FIIN_PROD: 'https://docs.google.com/document/d/1U1qM_fqpvu-F7rHha-avuqItyuzBzYgt/edit',
  JOB_ENPYM: 'https://docs.google.com/document/u/0/d/15a6-KHYDJF7lFtDZdtPjJfOTGOe6epH_/edit',
  JOB_AUXM: 'https://docs.google.com/document/u/0/d/1KGcef-Wrz5FVXQ7Snbt98puXoQXSCf71/edit',
  JOB_OPLIN: 'https://docs.google.com/document/u/0/d/14U2ZXCkVzoJMiXJDGeKQmuwXi4d5Dmhy/edit',
  SURVEY_TRAINING: 'https://drive.google.com/open?id=1YX6lJsqB6eSHgVRqSBmPJF58eGcXoTfqWy1uI_TbKSc',
  SURVEY_CUSTOMER: 'https://docs.google.com/forms/d/1jtqwAc-WsHX4Fx2V4PTyww7d_1_ljMOcKmow3gxFyOI/edit',
  SUPPLIERS: 'https://docs.google.com/document/d/1l1TciZPKn1KCooVsGjkbUorXYpd60kNM/edit',
  AUDIT_PROGRAM: 'https://docs.google.com/spreadsheets/u/0/d/1qMdvqPf8mAZJMPI2KNKALbE_0LXMaKIK4S-hM9FIIuM/edit',
  AUDIT_PLAN: 'https://docs.google.com/spreadsheets/u/0/d/1bOXY8N2A5DXF-eHgwFY7BzoGV7_74kdX0EUBkUvPSPE/edit',
  AUDIT_CHECKLIST: 'https://docs.google.com/spreadsheets/u/0/d/1cjUZEIGnQYiqNpwF7H8iTIUPPKSfjIBaDJE7ONGiyGs/edit',
  FINDINGS_FORM: 'https://docs.google.com/document/u/0/d/1-CDsUYJv7pPJIk7mfwEAECkL8nP9Z9dp/edit',
  FINDINGS_MATRIX: 'https://docs.google.com/spreadsheets/u/0/d/1a8CQavkLSs7F7-PEB91dTHHti96zYNbHCS2dVAbMW1s/edit',
};
