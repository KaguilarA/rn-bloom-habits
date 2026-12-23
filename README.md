# Bloom — React Native

Hábitos personalizados con registro diario y vista de los últimos siete días.

Proyecto de portafolio hecho con React Native, Expo y TypeScript. Interfaz en español, diseño adaptable, controles accesibles y persistencia local con AsyncStorage. Cada carpeta es una aplicación independiente. No requiere cuenta ni servidor.

## Ejecutar

```powershell
cd rn-bloom-habits
npm install
npm start
```

Abre con una versión de Expo Go compatible con el SDK del proyecto, o usa un development build. Presiona `a` para un emulador Android configurado, o `w` para la versión web. La compilación local de iOS requiere macOS.

```powershell
npm run typecheck
npm run lint
npx expo export --platform web
```

## Qué demuestra

- Componentes nativos y estilos con StyleSheet.
- Estado tipado, componentes reutilizables y almacenamiento local.
- Estados vacíos, validación de entradas y feedback de interacción.

## Verificación manual

Interactúa con las acciones principales, recarga y comprueba que los datos se conservan. Prueba ancho móvil y teclado abierto.

## Alcance

Demo local sin autenticación, sincronización ni backend. Los datos permanecen en este dispositivo. Los recursos gráficos del producto se dibujan con Views nativas.

## Arquitectura del propietario

Esta demo sigue la estructura de frontend de `megaphone-react-native`: pantallas por funcionalidad, componentes reutilizables, hooks, servicios, contratos individuales y configuración. `App.tsx` solo compone providers y un límite `React.lazy`; no contiene lógica de negocio.

Consulta [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md). Las reglas también están en [AGENTS.md](AGENTS.md), y `npm run architecture:check` evita volver al scaffold monolítico. `npm run docs:check` comprueba la presencia de documentación en declaraciones públicas; no sustituye la revisión semántica del TSDoc.

```bash
npm run check
npm run format:check
npm run export:native
npm run export:web
```

La pantalla se evalúa mediante un import dinámico a nivel de módulo. Las funcionalidades con diálogos opcionales cargan esos módulos al abrirlos. La carga diferida no acredita una reducción de tamaño o tiempos en builds nativos de release; esas cifras requieren medición en dispositivo.

## Documentación y mantenimiento

- [Índice de documentación](docs/README.md): ejecución, arquitectura, datos, decisiones, integración, pruebas y entrevista.
- [Mapa del código y README por capa](src/readme.md).
- [Contribuir](CONTRIBUTING.md), [seguridad](SECURITY.md) e [historial](CHANGELOG.md).
- [AGENTS.md](AGENTS.md) define las reglas del propietario; [CLAUDE.md](CLAUDE.md) referencia las mismas instrucciones.
