# Estado y coordinación: habits

Módulo de `rn-bloom-habits` en `src/hooks/habits`. Coordina estado React, efectos, acciones y reglas de servicios. storage gestiona hidratación y orden de escrituras.

## Archivos y módulos

- [use-habits.ts](use-habits.ts)

## Declaraciones del módulo

Inventario de nombres exportados; sus tipos y comportamiento se consultan en el archivo propietario.

| Archivo                        | Declaraciones |
| ------------------------------ | ------------- |
| [use-habits.ts](use-habits.ts) | `useHabits`   |

## Mantenimiento

Limpiar efectos al desmontar y conservar los estados de carga y error. El hook no debe asumir que el almacenamiento funciona.

Volver a [hooks](../readme.md) y consultar la [arquitectura](../../../docs/ARCHITECTURE.md).
