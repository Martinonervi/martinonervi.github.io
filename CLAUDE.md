# Portfolio de Martino Nervi — contexto para Claude Code

Sitio personal de portfolio de Martino Nervi, estudiante de Ingeniería en Informática en FIUBA.
Publicado en **https://martinonervi.github.io** desde el repo `Martinonervi/martinonervi.github.io`.

## Reglas de trabajo

- **Los commits, push y cualquier operación de git los hace Martino.** No correr `git add`, `git commit` ni `git push`. Al terminar un cambio, proponer el mensaje de commit (en presente, con prefijo `feat:`, `fix:`, `doc:` o `refactor:`).
- Explicar en español y mantener los términos técnicos en inglés.
- Antes de dar algo por terminado, correr `npm run build` y verificar que salgan las 17+ páginas sin errores.

## Stack y deploy

- **Astro 7** (sitio estático), TypeScript, sin framework de UI: la interactividad es JS vanilla dentro de `<script>` en los `.astro`.
- Deploy con **GitHub Actions** (`.github/workflows/deploy.yml`): en cada push a `main` corre `npm ci` + `npm run build` y publica `dist/`. En Settings → Pages, el Source tiene que estar en **GitHub Actions**, no en "Deploy from a branch".
- `astro.config.mjs`: `site: 'https://martinonervi.github.io'`, `base: '/'`.

## Estructura

| Qué | Dónde |
|---|---|
| Proyectos, un `.md` por idioma con el mismo nombre de archivo | `src/content/projects/es/*.md`, `src/content/projects/en/*.md` |
| Esquema de los proyectos (frontmatter) | `src/content.config.ts` |
| Textos de la UI en ES/EN y colores por área (`AREAS`) | `src/i18n.ts` |
| Home: carta del jugador, sobre, abanico de cartas, tocadiscos, modo lista | `src/pages/[lang]/index.astro` |
| Página de detalle de cada proyecto | `src/pages/[lang]/proyectos/[slug].astro` |
| Raíz `/` → redirige a `/es/` o `/en/` según el navegador | `src/pages/index.astro` |
| Música generativa del tocadiscos (Web Audio API) | `src/scripts/music.ts` |
| Dibujo de cada área en las cartas | `src/components/CardArt.astro` |
| Foto (reemplaza el monograma "MN" de la carta del jugador) y CV | `public/foto.jpg`, `public/cv.pdf` |
| Fuente del CV (HTML de una columna, apto ATS) y cómo regenerar el PDF; la versión con teléfono va en `cv/privado/` (ignorada) | `cv/cv.html`, `cv/README.md` |

Frontmatter de un proyecto: `title, short, code (#01…), area (dist|conc|sw|net|data), alsoArea (opcional, segunda área: aparece en los dos filtros), stars (1–3; 3 = holográfica), when ("2C 2026"), order (más alto = más nuevo), course, summary, wins[] (logros), problem (lado A), solution (lado B), stack[], repo, team[]`.

## Concepto de diseño (ya decidido)

- **Colección de cartas coleccionables**: cada proyecto es una carta con banda del color de su área, estrellas de rareza, logros reales y stack.
- Al entrar hay un **sobre cerrado "Edición FIUBA 2025–2026"**; al abrirlo, las cartas se reparten en **abanico** (flechas, swipe, teclado, filtros por área). Se recuerda en `sessionStorage`.
- La **carta del medio "suena" en el tocadiscos**: abajo se ve su ficha como Lado A (problema) y Lado B (solución). No hay sección de "mi parte": todo lo del TP se cuenta como del equipo. Botón ▶ Reproducir con **música generada por código**; cada área tiene su sonido y cada proyecto su variación. Se pausa al cambiar de pestaña.
- **Carta holográfica**: la del jugador (#00, en el hero) y la de tp-distribuidos.
- **Modo Lista** para recruiters.
- **Club de cartas** (el universo del sitio): la mesa está dentro de un salón. Arriba, una pared verde con franjas (`.club-wall`, su alto lo calcula un script en `Base.astro`) y zócalo de madera; abajo, piso de madera oscura. El logo es un cartel con borde dorado, la carta del jugador cuelga como un cuadro con la placa "SOCIO Nº 00", hay una lámpara colgante sobre la mesa (`.club-lamp`) y el tocadiscos va sobre un mueble de madera.
- **Lámpara**: una luz cálida sigue al mouse sobre el paño, y la carta del jugador se inclina en 3D.
- **Filtro por tecnología** ("STACK"): solo las tecnologías clave (`KEY_TECH` en `index.astro`); resalta el chip en las cartas.
- **Ecualizador** en el tocadiscos: barras que siguen la música (`music.levels()`), en el color de la carta que suena.
- **Terminal escondida**: clic en la línea `$ ping martino.dev` abre una consola (`help`, `ls`, `open <n>`, `whoami`, `cv`, `contacto`, `clear`, `sudo`). Está oculta a propósito.
- Áreas y colores: Sistemas distribuidos `#f0b25a`, Sistemas concurrentes `#ff9580`, Software y producto `#b49cff`, Redes `#5cc8ff`, Datos `#6fd08c`. Fondo de **mesa de juego**: paño verde (`--bg: #11342a`, `--felt: #15402f`) con grano y viñeta; la colección va sobre una mesa con borde de madera (`--wood: #5b3a22`) y detalles dorados (`--gold: #e8c48f`). Las cartas siguen oscuras para resaltar. Acento cobre `#e8ad62`.
- Respetar `prefers-reduced-motion` en todo lo que se mueva.
- Descartado: **expansiones por cuatrimestre** (el símbolo no se entendía; el cuatri ya figura en texto) dados decorativos (no aportaban nada), álbum de "cartas vistas" (ruido) sonidos de naipe y fichas (molestos) transición animada de la carta a la página del proyecto (se trababa) piano en el club (no quedó bien), fichas de póker como filtro (repetían los filtros de arriba) y "Edición FIUBA" fuera del sobre (no se entendía). El universo "espacio" quedó como idea a futuro: implicaría rediseñar todo sin cartas.
- UPC Barcelona **no** va como proyecto (solo se menciona en "Sobre mí").

## Proyectos

| Archivo | Proyecto | Materia | Cuatri | Repo | Estado |
|---|---|---|---|---|---|
| `tp-distribuidos` | Pipeline distribuido tolerante a fallas (Go, RabbitMQ) | Sistemas Distribuidos I | 2C 2026 | github.com/Martinonervi/tp-distribuidos (público) | Completo |
| `fiuflix` | API y bot de Telegram (Ruby, Sinatra, Cucumber, TDD/BDD) | Ingeniería de Software II | 2C 2026 | gitlab.com/martinonervi/ids2-nogoya-api y ids2-nogoya-bot | Completo |
| `bicicletas` | Alquiler de bicicletas distribuido (Rust, actores, Bully, 2PC) | Programación Concurrente | 1C 2026 | github.com/Martinonervi/bicicletas-distribuidas (público) | Completo |
| `redes` | TP1 + NAT/PAT con SDN (Mininet, POX) | Redes (TA048) | 1C 2026 | github.com/Martinonervi/TA048-Redes-20261C-TPs (público; TP1 con historial, TP2 en un commit) | Completo |
| `ciencia-de-datos` | Clasificación de sentimiento (BETO + XLM-RoBERTa) | Ciencia de Datos | 1C 2026 | github.com/Martinonervi/TA047R-1C2026-GRUPO12 (público) | Completo (TP2 confirmado) |
| `gympass` | App móvil de gimnasios (React Native, Firebase, Mercado Pago) | Gestión del Desarrollo de Sistemas Informáticos | 1C 2026 | github.com/Martinonervi/gympass (público) | Completo |
| `need-for-speed` | Carreras multijugador cliente-servidor (C++) | Taller de Programación | 2C 2025 | github.com/Martinonervi/TpFinalNeedForSpeed (público) | Completo |

Los repos clonados de Martino están en `repos_cv/` (dentro del proyecto, ignorado por git: hay repos privados).

## Pendientes

1. ~~Completar los `[A COMPLETAR]` de FiuFlix, Redes y Ciencia de Datos~~ (hecho el 2026-12-19).
2. ~~Poner el link de LinkedIn~~ (hecho el 2026-12-20).
3. ~~README de `tp-distribuidos`~~ (hecho el 2026-12-27).
4. Martino revisa el inglés de los `.md` en `en/`. (`public/cv.pdf` ya no tiene el teléfono desde el 2026-12-20; la versión con teléfono está en `cv/privado/`.)
5. Opcional: dominio propio.
6. ~~Revisión de textos de los TPs~~: los siete están revisados contra el código y los informes, en ES y EN (GymPass, Need for Speed y Ciencia de Datos se ampliaron el 2026-12-26).
7. Textos generales del sitio: "Sobre mí" ya está reescrito (2026-12-25). Faltan hero y Contacto. Busca **pasantía de backend**; está en Barcelona (UPC) la primera mitad de 2027 y vuelve en julio: puede trabajar remoto desde allá o empezar en julio.
8. Cuando Martino apruebe el final de Sistemas Distribuidos: sacar "(final pendiente)" del CV y pasar de 75 % (170 de 226 créditos) a 78 % (176) en el CV y en "Sobre mí". El promedio oficial (SIU) es 8,04.
9. Que los proyectos se vean aunque nadie abra el sobre (riesgo para recruiters apurados).
10. Fijar los mejores repos en GitHub.
11. La Figura 4 del informe tiene las etiquetas Query 4 y Query 5 cruzadas; si Martino tiene el .drawio, corregirla.
12. ~~FiuFlix: agregar el repo del bot~~ (hecho el 2026-12-27; los dos repos son públicos y van en `repos` del frontmatter).
13. ~~Área de Need for Speed~~: área nueva "Sistemas concurrentes" (2026-12-27); bicicletas está en esa y en Sistemas distribuidos.
15. ~~READMEs de todos los repos~~ (2026-12-27): mismo formato en todos (qué es, qué hace, cómo está hecho, cómo correrlo, tests, equipo). Commiteados en `repos_cv/`; Martino hace los push.
14. ~~Commitear los cambios del portfolio~~ (2026-12-27); el push lo hace Martino.

## Cosas que ya pasaron (para no repetirlas)

- Al descomprimir un zip en el Finder de macOS, **la carpeta `src` se reemplazó entera** y se borraron 20 archivos (se arregló con `git checkout HEAD~1 -- …`). Con Claude Code esto no aplica, porque se edita directo; si alguna vez hay un zip, usar `unzip -o` en la terminal.
- En el README de GymPass había usuarios y contraseñas de prueba de Mercado Pago; se recomendó sacarlos.
