# Chinacota — Sitio oficial

Sitio web informativo del municipio de Chinacota, Norte de Santander (Colombia). Construido con **Astro 4**, TypeScript y estructura moderna. Recarga en tiempo real durante el desarrollo.

## Tecnologías

- **Astro 4** — Framework estático, cero JS por defecto, ideal para sitios informativos
- **TypeScript** — Tipado y mejor mantenimiento
- **Vite** (integrado en Astro) — HMR (Hot Module Replacement): los cambios se ven al instante
- **Estructura** — Layouts, componentes reutilizables, estilos globales

## Estructura del proyecto

```
Chinacota.com/
├── public/              # Archivos estáticos (se sirven en la raíz)
│   ├── favicon.svg
│   ├── robots.txt
│   ├── sitemap.xml
│   └── images/          # Imágenes HD (turismo.jpg, gobierno.jpg, etc.)
├── src/
│   ├── components/      # Nav.astro, Hero.astro, Section.astro
│   ├── layouts/         # Layout.astro (meta, SEO, HTML base)
│   ├── pages/           # index.astro (página principal)
│   └── styles/          # global.css (paleta bandera Chinacota)
├── astro.config.mjs
├── tsconfig.json
└── package.json
```

## Desarrollo (recarga en tiempo real)

```bash
npm install
npm run dev
```

Se abre el navegador en **http://localhost:5174**. Cualquier cambio en `.astro`, `.css` o `.ts` se refleja **automáticamente** sin recargar a mano (HMR).

## Scripts

| Comando        | Descripción                                      |
|----------------|--------------------------------------------------|
| `npm run dev`  | Servidor de desarrollo con HMR en localhost:5174 |
| `npm run build`| Genera la carpeta `dist/` para producción       |
| `npm run preview` | Sirve `dist/` localmente para probar el build |

## Imágenes

- **Hero:** imagen real de Chinacota desde Wikimedia Commons (en `global.css`).
- **Otras secciones:** coloca en `public/images/` los archivos: `turismo.jpg`, `gobierno.jpg`, `cultura.jpg`, `gastronomia.jpg`, `contacto.jpg`. Si faltan, se muestra un gradiente.
- **Redes:** `public/images/og-image.jpg` (1200×630) para compartir.

## Publicar en un dominio

1. `npm run build` → se genera `dist/`.
2. Sube el contenido de `dist/` a tu hosting (Netlify, Vercel, cPanel, etc.).
3. Actualiza las URLs en `public/robots.txt` y `public/sitemap.xml` con tu dominio real.

## Licencia

Contenido para el municipio de Chinacota.
