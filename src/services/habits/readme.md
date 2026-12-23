# Reglas y adaptadores: habits

Módulo de `rn-bloom-habits` en `src/services/habits`. Los servicios de la funcionalidad contienen validación, reglas y transformaciones. storage es la frontera explícita con AsyncStorage.

## Archivos y módulos

- [habit.service.ts](habit.service.ts)

## Declaraciones del módulo

Inventario de nombres exportados; sus tipos y comportamiento se consultan en el archivo propietario.

| Archivo                              | Declaraciones                                   |
| ------------------------------------ | ----------------------------------------------- |
| [habit.service.ts](habit.service.ts) | `dayKey`, `isHabits`, `toggleHabit`, `lastWeek` |

## Mantenimiento

Mantener las reglas puras; no importar React ni controles visuales. Concentrar I/O de almacenamiento en su adaptador.

Volver a [services](../readme.md) y consultar la [arquitectura](../../../docs/ARCHITECTURE.md).
