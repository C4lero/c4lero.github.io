# Portfolio de Juan A. Calero (c4lero.com)

Portfolio de Game Designer & Producer publicado con GitHub Pages desde la rama `main`,
con dominio propio https://c4lero.com (archivo `CNAME`; el DNS está en Namecheap).
Cada push a `main` actualiza la web.

## Estructura

- `index.html`: toda la web en una sola página (HTML + CSS + JS, sin build ni dependencias).
  Tres bloques ("cards") en la portada: `#sheet` (CV), `#writings` (artículos) y `#shelf` (Projects),
  cada uno con su vista ampliada. Diálogo estilo RPG con la silueta (`assets/silueta.png`).
- `data.js`: todo el contenido. Se edita aquí, no en el HTML.
  - `projects`: fichas de proyecto (`kind`: game | jam | misc → franja de color del banner;
    `featured`, `stats`, `dialogue`, `links`, `facts`, `contributions`...). Los comentarios
    al principio del archivo explican cada campo.
  - `articles`: artículos de Writings (HTML en `content`).
  - `profile`: datos del CV.
- `assets/<proyecto>/`: imágenes de cada proyecto (`dorothy`, `diescend`, `guard-my-hive`...),
  `assets/logos`, `assets/images`.
- `pdf/`: los dos CV (Designer y Producer) y la memoria del TFG que se descarga desde la ficha de Crisis Sim
  (`Juan Antonio Calero - TFG (Spanish).pdf`). El resto de material del TFG (`assets/crisis-sim-game/`, `*Memoria*`) está en `.gitignore`: no subirlo.

## Estilo

- Estilo plano: fondo azul, negro/blanco, rojo de acento y cian. Las variables de color y
  tipografía (Anton, Barlow Condensed, Inter) están en `:root` al principio de `index.html`.
- Textos de la web en inglés; comentarios del código y commits en español.
- Las fichas se escriben en primera persona en los `dialogue`.

## Estado / pendiente (a 18 dic 2026)

- Proyectos en `data.js`: Dorothy's Job (destacado), Diescend, Guard My Hive, Crisis Sim Game,
  Ready, Steadicam!, Serpentina, Walking Time, UI/UX & Other Work (antes Miscellaneous; id 'misc') y el enlace a itch.io.
- Últimas fichas trabajadas a fondo: Dorothy's Job y Diescend (con visor de imágenes en la página).
- **UI/UX & Other Work** (id 'misc'): submenú de banners finos (Dorothy's Job · UI/UX, Nexus Legends, Nine Tails). Sus fichas van en modo galería (tarjeta roja `card` + `gallery` con `title`/`sub`/`tiles`/`wide`). Nexus Legends está acabada: láminas en `assets/nexus/board-*.jpg` y piezas sueltas en `assets/nexus/pieces/`. Nine Tails también está acabada: láminas del documento de diseño en `assets/nine-tails/`, montadas a partir del PDF "9 TAILS" (fuera del repo), con el mapa isométrico y las fuentes de poder; logo de Kumiho junto al título (`nameBadge`). El banner de la sección es un collage (`assets/misc/misc-banner.jpg`), con título en Bungee (`funTitle`) y sin etiquetas dentro de la ficha (`heroNoTags`). Dorothy's Job · UI/UX (id 'dorothy-ui') reúne toda la UI del juego (láminas en `assets/dorothy-ui/`, piezas en `assets/dorothy-ui/pieces/`); la ficha del juego enlaza ahí desde su bloque de UI Artist (`link` con `project`). Material original en Proyectos/Dorothy UI: los retratos de diálogo, iconos de armas, logo y el marco Clean Room no son míos. Serpentina tiene ya su ficha de jam (logo sacado del banner de itch.io; página del juego en portaminas.itch.io). Con 7 juegos en More games, el último banner impar ocupa las dos columnas.
- **Dorothy's Job · Production** (id 'dorothy-production'), dentro de la zona **Production** (id 'production', `navOnly`: solo se entra por la barra; `soon` pinta el bloque "Coming soon" de Guard My Hive, sin enlace ni datos): montada con texto y cuadros en la propia página (campo `blocks`, lo pinta `prodBlock()`), sin imágenes, a partir del Notion del juego (fuera del repo) y sin nombres del equipo. Madrid Otaku fue el 21-22 de junio (la portada del Notion pone mayo por error). Se entra desde el bloque Game Producer de la ficha (campo `page` del rol, igual que la UI en UI Artist) y desde el CV (`more`).
- Barra de navegación: botones Production y UI/UX (`goZone`).
- Writings: tres artículos de ejemplo ocultos con `draft: true`; quitarlo cuando estén escritos. El de Gone Home sale como "Coming soon" (`soon: true`, sin enlace).
- Imagen al compartir el enlace (`og:image`): `assets/images/share-preview.jpg`, captura de la portada a 1200x628. Rehacerla cuando cambie la portada.
- La intro solo sale en la primera visita (`introSeen` en localStorage).
- Móvil: la portada enseña la presentación y los proyectos; el CV completo se despliega con "See full CV" (`toggleMobileCv`).
- CV ampliado en estilo calmado (bloque "CV EN CALMA" al final del CSS): texto más grande, sin inclinación, rojo solo en botones y puntos, barra de scroll siempre visible.
- Código de color (franjas de los banners y primera etiqueta de cada ficha): rojo = juego, amarillo = jam, cian = trabajos de UI/producción y temas de artículos. El motor también en cian, el año en blanco y el género y demás en negro con borde (`tag-line`).
- Writings: fichas blancas a lo largo, una debajo de otra, borde negro y sombra cian (bloque "WRITINGS A LO LARGO").
- Rojo limitado: bloques "ROJO CON MEDIDA EN LAS FICHAS" y "PORTADA CON MEDIDA" al final del CSS. Títulos de rol en negro sobre blanco.
- **Guard My Hive**: proyecto aún sin anunciar. Ficha simplificada a propósito: de qué va el juego,
  datos, una captura del prototipo con marca de agua `wip` y las piezas con el logo (`badge`), y un solo bloque "My work on the project" que solo menciona los tres roles. Nada de
  presupuesto, nombres, calendario ni lista de fichas. Cuando se anuncie, ampliar con la misma
  estructura que Dorothy's Job (puntos por rol, highlights, galerías, mecánicas descartadas, vídeo).

## Para probar en local

Abrir `index.html` en el navegador (no hace falta servidor).
