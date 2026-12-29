# Spec: web personal

## Objetivo
Presentar a Margarita Junco como profesional de marketing digital y diseño UX, y servir de práctica real de SEO y AEO.

## Historias de usuario
- Como visitante, quiero saber en la primera pantalla quién es y qué hace.
- Como reclutador, quiero ver experiencia, estudios y proyectos sin registrarme.
- Como visitante curioso, quiero lanzar un dado que me lleve a una sección.
- Como buscador o asistente de IA, quiero texto claro y datos estructurados para citar bien.

## Requisitos
- RF1: cuatro páginas: inicio, sobre mí, proyectos y bitácora, más una página 404.
- RF2: el dado muestra una de las tres secciones y ofrece ir a ella.
- RF3: el contacto es solo por LinkedIn.
- RF4: `sitemap.xml`, `robots.txt` (permite OAI-SearchBot), Open Graph y JSON-LD (Person, ProfilePage, BreadcrumbList).
- RNF1: sin desplazamiento horizontal a 390 px y 1440 px.
- RNF2: sin recursos de terceros ni errores en consola.
- RNF3: Web Vitals: LCP hasta 2.5 s, INP hasta 200 ms, CLS hasta 0.1.

## Criterios de aceptación
- Las cuatro páginas responden en https://margajm.github.io/.
- Los archivos de `specs/`, `README.md`, `AGENTS.md` y `SECURITY.md` no se publican en la web.

## Fuera de alcance
Formularios, analítica, comentarios, dominio propio y modo oscuro.
