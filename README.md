# SGC · Ecopack S.A. (Presentación TFI)

Aplicación web de presentación para el Trabajo Final Integrador de **Sistemas de Gestión de la Calidad** (ISO 9001:2015 / ISO 19011:2018), centrada en el proceso clave **Producción de Maples de Huevo** hasta almacenamiento.

## Características principales

- **100% offline-ready:** incluye las fuentes locales (`Ranade`, `Manrope`, `Libre Baskerville` y `Arvo`) y selector en vivo en la barra superior.
- **5 bloques narrativos de exposición:**
  1. Empresa (`Ecopack S.A.`)
  2. Entrevistas y diagnóstico real
  3. Proceso seleccionado (`PROC-PYM-PMH-01` / `PROD-PYM-PMH-01`) con esquema de 7 etapas, calculadora 50/30/20 y simulador de control
  4. Auditoría Interna (`PROG-SGC-AUDMH-01`, `PLAN-SGC-AUDMH-01` y checklist interactivo de 29 ítems `LV-SGC-AUDMH-01`)
  5. Acciones Correctivas (`REG-SGC-HALL-01`, `MAT-SGC-RYSH-01`, casos reales `REG-SGC-NC-01` y `REG-SGC-OBS-01`)
- **Paneles laterales bajo demanda:** Misión/Visión/Valores, Marco Legal, Mapa de Procesos, Partes Interesadas, FODA, Matriz de Riesgos `GRIE-SGC-RYO-01`, Política y Objetivos `IOBJ-SGC-OBJC-01`, RRHH/Puestos, Capacitación y Proveedores `PROD-COM-SYEP-01`.
- **Tema centralizado:** editá colores, botones y fondos desde [`src/theme.css`](./src/theme.css).

## Scripts

```bash
npm install
npm run dev
npm run build
```
