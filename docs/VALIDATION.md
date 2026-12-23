# Validación

## Refactor de arquitectura React Native

Se aplicó la estructura del propietario: screens por funcionalidad, components, hooks, services, contracts, config y styles; api contiene el transporte HTTP cuando corresponde. App.tsx compone proveedores y una pantalla lazy. Las reglas permanecen en AGENTS.md y docs/ARCHITECTURE.md.

Validaciones locales completadas:

- `npm run check`: arquitectura, documentación de exports, TypeScript estricto, ESLint sin advertencias y 3 pruebas aprobadas.
- `npm run format:check`: aprobado.
- `npm run export:native`: bundles JavaScript de Android e iOS generados.
- `npm run export:web`: exportación web con chunks diferidos generada.
- Navegador sobre la exportación web: Completar un hábito y recargar conservando el historial del día. No aparecieron errores de consola durante esta comprobación.
- Claves de AsyncStorage, formato persistido y configuración semántica de Expo preservados; package.json y package-lock.json coinciden.

No se ejecutaron APK/IPA ni pruebas en teléfono o emulador. La exportación nativa comprueba el empaquetado, y la revisión web comprueba los flujos descritos. No se midieron mejoras de rendimiento nativo. El check de documentación exige comentarios en exports, pero no sustituye un validador completo de sintaxis TSDoc.
