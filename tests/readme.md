# Pruebas de rn-bloom-habits

Ejecuta npm test. Node ejecuta estos casos de servicios y adaptadores sin montar pantallas React Native.

## [feature.test.mjs](feature.test.mjs)

- local history keys keep their existing unpadded format
- completion toggles only the selected habit and date
- invalid persisted history is rejected

Las pruebas de reglas no cubren por sí solas teclado, lectores de pantalla, ciclo nativo o todas las carreras de efectos React.

[Guía de pruebas](../docs/TESTING.md) · [Evidencia registrada](../docs/VALIDATION.md)
