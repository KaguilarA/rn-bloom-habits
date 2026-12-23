# Contratos TypeScript: ui

Módulo de `rn-bloom-habits` en `src/contracts/ui`. Define tipos de dominio y props; cada contrato nombrado ocupa su propio archivo. shared contiene el estado del límite lazy.

Controles de presentación compartidos. Mantener etiquetas accesibles, estados deshabilitados y callbacks tipados.

## Archivos y módulos

- [button-props.ts](button-props.ts)
- [shell-props.ts](shell-props.ts)

## Declaraciones del módulo

Inventario de nombres exportados; sus tipos y comportamiento se consultan en el archivo propietario.

| Archivo                            | Declaraciones |
| ---------------------------------- | ------------- |
| [button-props.ts](button-props.ts) | `ButtonProps` |
| [shell-props.ts](shell-props.ts)   | `ShellProps`  |

## Mantenimiento

Usar import type y evitar lógica o valores de runtime dentro de los contratos.

Volver a [contracts](../readme.md) y consultar la [arquitectura](../../../docs/ARCHITECTURE.md).
