# Portfolio de Martino Nervi

Sitio hecho con [Astro](https://astro.build). Los proyectos son cartas de una colección; la carta del medio "suena" en el tocadiscos.

## Correrlo en tu máquina

```bash
npm install
npm run dev        # abre http://localhost:4321
```

## Dónde está cada cosa

| Qué | Dónde |
|---|---|
| Proyectos (un archivo por idioma) | `src/content/projects/es/*.md` y `src/content/projects/en/*.md` |
| Textos de la interfaz (ES/EN) | `src/i18n.ts` |
| Colores de cada área | `AREAS` en `src/i18n.ts` |
| Home (sobre, cartas, tocadiscos, lista) | `src/pages/[lang]/index.astro` |
| Página de cada proyecto | `src/pages/[lang]/proyectos/[slug].astro` |
| Tu foto y tu CV | `public/foto.jpg` y `public/cv.pdf` |

### Agregar un proyecto

Copiá un `.md` en `es/` y en `en/` con el mismo nombre de archivo y cambiá el frontmatter. `order` define el orden (más alto = más nuevo) y `stars: 3` lo hace holográfico.

## Publicarlo en GitHub Pages

1. Creá un repo vacío llamado `martinonervi.github.io` (así queda en la raíz de `https://martinonervi.github.io`).
   Si usás otro nombre, cambiá `base` en `astro.config.mjs` a `'/<nombre-del-repo>'`.
2. Subí este proyecto a la rama `main`.
3. En el repo: **Settings → Pages → Source: GitHub Actions**.
4. Cada push a `main` lo vuelve a publicar solo (`.github/workflows/deploy.yml`).
