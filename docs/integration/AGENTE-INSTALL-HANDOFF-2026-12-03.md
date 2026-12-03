# Mini auditoría y campaña de instalación — agntia-legal
Fecha: 2026-12-03. Auditoría estática, sin tests ejecutados. No modifica agente.

## Evidencia de código
@agntia/legal private:true, Hono, Zod, build/test/typecheck; sin exports de librería en raíz. Fuente: README y package.json de main (si existe). No se ha certificado ejecución.

## Diagnóstico
El objetivo inmediato es que el módulo sea instalable/registrable, no completar toda la vertical. Mantener capacidades no verificadas deshabilitadas. Revisar SHAs y contratos del host antes de modificar archivos.

## Campaña propia por oleadas y patchsets
- P0 AUDIT: inventariar main, ramas exclusivas, manifests, exports, dependencias, scripts, endpoints, CI y compatibilidad del padre solo lectura. Entregar matriz con archivos y hunks concretos.
- PS1 definir exports/SDK sin romper servidor
- PS2 adaptador host y contrato
- PS3 proveedor jurídico opt-in
- PS4 instalación limpia y tests.
- P5 CERT: typecheck, build, tests, instalación en proyecto consumidor temporal, healthcheck, aislamiento de tenant, rollback y GO/NO_GO. No usar tokens reales ni publicar/desplegar.

## Matriz de conectores a completar
Por cada SOP/capacidad: Composio si ofrece integración adecuada; MCP si aporta contrato estable; API directa cuando sea necesaria. Registrar proveedor, herramienta, OAuth scopes, cuenta manual, secretos, prueba dry-run y habilitación. No asumir disponibilidad.

## Prompt Codex
Trabaja solo en agntia-legal. Audita código actual y ramas antes de crear archivos, evitando duplicados. Diseña hunks/patchsets P0-P5 y ejecuta cambios seguros en este repo; usa agente solo como referencia de lectura, nunca lo edites. Documenta paquete o servicio consumible, contrato de instalación idempotente, manifiesto de capacidades y pruebas. No habilites acciones externas ni declares GO sin evidencia. Si hay incompatibilidad con el host, registra bloqueo y contrato solicitado.

## Macroturno de código · 2026-12-03

- Base inspeccionada: `42bb02567921b9aad013e1f80ad14cbd3ba025fa`.
- Paquete declarativo: `@agntia-install/agntia-legal`, en `integration/agente-module`. Expone el manifiesto y calcula huellas de artefactos previamente construidos. El host conserva registro, identidad, permisos, auditoría y ejecución.
- Fuentes reutilizadas: `src/sdk/client.ts`, `src/bridge/events.ts`, `src/tools/catalog.ts`.
- Estado: DECLARED. Pendientes las pruebas en consumidor aislado, la certificación y la decisión GO/NO_GO.
- Pendiente de integración: Importar el cliente desde @agntia/legal/sdk. El host debe suministrar el cliente autenticado y verificar permisos y eventos antes de registrar herramientas.

### Conectores y acciones manuales

- **Fuentes jurídicas**. Proveedor, cuenta, scopes, permisos, secretos y prueba controlada se deben fijar con el operador tras elegir el adaptador. Estado DECLARED. Sin credenciales configuradas.

### Empaquetado y rollback

Construir el paquete declarativo con `npm pack ./integration/agente-module --ignore-scripts`. En el macroturno de verificación, instalar el tarball en un consumidor temporal e importar `@agntia-install/agntia-legal`. Para revertir el ensayo, quitar la dependencia y restaurar el lockfile desde el punto de partida del consumidor. Los artefactos de servicio usan sus mecanismos nativos. La huella SHA-256 identifica bytes y requiere cotejo con procedencia fiable antes de instalar.
