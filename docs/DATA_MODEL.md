# Datos y persistencia de Bloom

## Snapshot local

| Dato            | Valor                                                 |
| --------------- | ----------------------------------------------------- |
| Clave existente | `bloom.habits.v1`                                     |
| Forma           | `Habit[]` serializado como JSON                       |
| Contratos       | [contracts/habits](../src/contracts/habits/readme.md) |
| Reglas          | [services/habits](../src/services/habits/readme.md)   |

El historial usa días del calendario local sin ceros de relleno, por ejemplo 2026-1-2. Cambiar ese formato requiere migrar los datos existentes.

## Lectura, escritura y recuperación

[usePersistentState](../src/hooks/storage/use-persistent-state.ts) lee el snapshot y ejecuta el validador antes de habilitar mutaciones. Solo una clave ausente usa el estado inicial. Un error de lectura/JSON/validación muestra un aviso y no sustituye automáticamente el contenido ilegible.

Las escrituras pasan por [snapshot.service.ts](../src/services/storage/snapshot.service.ts) y una cola de promesas. Esto ordena escrituras de esa instancia del hook; no implementa bloqueo entre pestañas, transacciones entre dispositivos ni sincronización con servidor. Un error de escritura se comunica en la UI.

Restablecer es una decisión explícita que vuelve al snapshot inicial y lo escribe; puede reemplazar datos anteriores. Antes de cambiar el formato, define migración, compatibilidad y pruebas. No renombres la clave para ocultar errores de migración.

## Datos remotos

Esta demo no tiene transporte HTTP ni API remota activa. Sus reglas y resultados pertenecen al estado local del dispositivo.

[Integración](INTEGRATION.md) · [Seguridad](../SECURITY.md)
