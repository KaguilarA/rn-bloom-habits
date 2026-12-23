# Presentar Bloom en una entrevista

## Demo de tres minutos

Completar un hábito, revisar los últimos siete días y desmarcarlo. Recarga para enseñar la persistencia. Explica que es una demo de portafolio y que no incluye sincronización ni autenticación.

## Recorrido de código

1. [App.tsx](../App.tsx): proveedores y límite lazy.
2. [Pantalla](../src/screens/habits/readme.md): composición nativa.
3. [Hooks](../src/hooks/habits/readme.md): estado y acciones.
4. [Servicios](../src/services/habits/readme.md): reglas comprobables sin React.
5. [Pruebas](../tests/readme.md): casos concretos y límites.

## Decisión que puedes defender

El historial usa días del calendario local sin ceros de relleno, por ejemplo 2026-1-2. Cambiar ese formato requiere migrar los datos existentes.

El almacenamiento no se supone válido: se comprueba antes de habilitar cambios y se muestra recuperación explícita ante error. Explica cómo migrarías el snapshot en lugar de cambiar la clave.

## Qué no afirmar

Los checks y bundles no son evidencia de pruebas en teléfono ni de rendimiento medido. Consulta [VALIDATION.md](VALIDATION.md) y diferencia trabajo implementado de las mejoras que propondrías.
