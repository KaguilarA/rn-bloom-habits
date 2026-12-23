# Contratos TypeScript: habits

Módulo de `rn-bloom-habits` en `src/contracts/habits`. Define tipos de dominio y props; cada contrato nombrado ocupa su propio archivo. shared contiene el estado del límite lazy.

## Archivos y módulos

- [habit-list-props.ts](habit-list-props.ts)
- [habit.ts](habit.ts)

## Declaraciones del módulo

Inventario de nombres exportados; sus tipos y comportamiento se consultan en el archivo propietario.

| Archivo                                    | Declaraciones    |
| ------------------------------------------ | ---------------- |
| [habit-list-props.ts](habit-list-props.ts) | `HabitListProps` |
| [habit.ts](habit.ts)                       | `Habit`          |

## Mantenimiento

Usar import type y evitar lógica o valores de runtime dentro de los contratos.

Volver a [contracts](../readme.md) y consultar la [arquitectura](../../../docs/ARCHITECTURE.md).
