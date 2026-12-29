# margajm.github.io

Web personal de Margarita Junco: cuatro páginas estáticas (inicio, sobre mí, proyectos y bitácora), sin dependencias ni paso de compilación.

En línea: https://margajm.github.io/

## Cómo actualizarla

1. Escribe en Claude Duet qué quieres cambiar, por ejemplo: "agrega este proyecto" o "nueva entrada en la bitácora".
2. Se actualiza la spec en `specs/` si cambia lo que hace el sitio.
3. Revisas el texto o la vista previa y das tu visto bueno.
4. Se sube el cambio a la rama `main` y GitHub Pages lo publica en unos minutos.

Para hacerlo desde Claude Duet, tu computadora tiene que estar encendida, con Chrome abierto y GitHub iniciado como `margajm`.

También puedes editar un archivo a mano en GitHub (botón del lápiz) y pulsar **Commit changes**.

## Estructura

| Ruta | Qué es |
| --- | --- |
| `index.html`, `sobre-mi/`, `proyectos/`, `bitacora/` | Las páginas |
| `css/`, `js/`, `img/`, `fuentes/` | Estilo, dado, imágenes y tipografías |
| `robots.txt`, `sitemap.xml` | SEO |
| `.specify/memory/constitution.md` | Principios del proyecto |
| `specs/001-web-personal/` | Spec, plan y tareas (SDD) |
| `AGENTS.md` | Reglas para cualquier agente de IA que edite el repositorio |
| `SECURITY.md` | Cómo se cuida la seguridad |

Tipografías: Italiana y Figtree, con licencia SIL Open Font License.
