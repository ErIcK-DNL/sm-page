# SM Telecomunicaciones — Sitio Web

Sitio web multipágina para **SM Telecomunicaciones**, negocio de equipos tecnológicos y de
seguridad (cámaras CCTV, alarmas, control de acceso, monitoreo y más).

## Stack tecnológico

| Tecnología | Versión | Uso |
| --- | --- | --- |
| React | 19 | Interfaz de usuario |
| TypeScript | 6 | Tipado estático |
| Vite | 8 | Build y servidor de desarrollo |
| Tailwind CSS | 4 | Estilos (utility-first, tema personalizado con `@theme`) |
| React Router | 7 | Navegación multipágina |

## Requisitos

- Node.js 18 o superior
- npm

## Puesta en marcha

```bash
npm install      # instalar dependencias
npm run dev      # servidor de desarrollo (http://localhost:5173)
```

## Scripts disponibles

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Levanta el servidor de desarrollo con HMR |
| `npm run build` | Compila TypeScript y genera el build de producción en `dist/` |
| `npm run preview` | Vista previa del build de producción |
| `npm run lint` | Ejecuta ESLint sobre el proyecto |

## Estructura del proyecto

```
src/
├── App.tsx                    # Router: define las rutas del sitio
├── main.tsx                   # Punto de entrada de React
├── index.css                  # Tema oscuro (tokens de color con @theme de Tailwind v4)
│
├── layouts/
│   └── RootLayout.tsx         # Estructura base: Header + página + Footer
│
├── components/                # Componentes reutilizables
│   ├── Header.tsx             # Navegación sticky con menú móvil y botón WhatsApp
│   ├── Footer.tsx             # Info del negocio, navegación y contacto
│   ├── ProductCard.tsx        # Tarjeta de producto (catálogo y relacionados)
│   ├── PostCard.tsx           # Tarjeta de artículo del blog
│   └── Icon.tsx               # Iconos SVG en línea (uso: <Icon name="camera" />)
│
├── pages/                     # Una página por ruta
│   ├── HomePage.tsx           # /              → Hero + destacados + blog + CTA
│   ├── ServiciosPage.tsx      # /servicios     → Catálogo de servicios
│   ├── CatalogoPage.tsx       # /catalogo      → Grilla de equipos con filtros
│   ├── ProductoPage.tsx       # /catalogo/:id  → Detalle de producto
│   ├── BlogPage.tsx           # /blog          → Listado de artículos
│   ├── BlogPostPage.tsx       # /blog/:slug    → Artículo completo
│   └── ContactoPage.tsx       # /contacto      → Datos de contacto + formulario
│
├── data/                      # Contenido separado de la interfaz
│   ├── contact.ts             # Teléfono, correo, dirección, horario, enlace WhatsApp
│   ├── services.ts            # Lista de servicios (agregar o quitar fácilmente)
│   ├── catalog.ts             # Productos, precios, stock y categorías
│   ├── blog.ts                # Artículos del blog y categorías
│   └── gallery.ts             # Proyectos de la galería
│
├── lib/
│   └── format.ts              # Formato de precios (S/) y fechas en español
│
└── assets/                    # Imágenes usadas en los componentes (logo, etc.)
```

## Rutas

| Ruta | Página | Descripción |
| --- | --- | --- |
| `/` | `HomePage` | Portada con presentación del negocio |
| `/servicios` | `ServiciosPage` | Catálogo de servicios |
| `/catalogo` | `CatalogoPage` | Equipos con filtros por categoría |
| `/catalogo/:id` | `ProductoPage` | Detalle con precio, stock, especificaciones y relacionados |
| `/blog` | `BlogPage` | Noticias, proyectos y consejos |
| `/blog/:slug` | `BlogPostPage` | Artículo completo y relacionados |
| `/contacto` | `ContactoPage` | Formulario y datos de contacto |
| cualquier otra | redirección a `/` | |

## Cómo personalizar el sitio

- **Datos de contacto**: editar `src/data/contact.ts` (teléfono, WhatsApp, correo, dirección,
  horario). Todo el sitio lee de este archivo.
- **Servicios**: editar `src/data/services.ts` para agregar, quitar o renombrar servicios.
- **Productos**: editar `src/data/catalog.ts`. Cada producto incluye `price`, `oldPrice`
  (opcional), `stock`, `sku`, `warranty`, `longDescription` y `features`. El campo `stock`
  en `0` marca el equipo como agotado y `stock <= 5` lo muestra con pocas unidades.
- **Blog**: editar `src/data/blog.ts`. Cada artículo tiene `slug`, `title`, `excerpt`,
  `category`, `date`, `image`, `readingTime` y `content` (un párrafo por elemento).
  La portada muestra automáticamente los tres artículos más recientes.
- **Colores / tema**: editar el bloque `@theme` en `src/index.css`
  (`--color-primary`, `--color-surface`, `--color-line`, etc.).
- **Logo**: colocarlo en `src/assets/` e importarlo en `Header.tsx` y `Footer.tsx`
  (ver sección siguiente).

> **Datos de prueba:** los precios, stock, noticias y proyectos del catálogo y del blog
> son referenciales. Reemplazarlos por la información real antes de publicar.

## Logo

1. Colocar el archivo en `src/assets/` (recomendado: `.svg`, o `.png` con fondo transparente).
2. Importarlo en el componente:

   ```tsx
   import logo from '../assets/logo.png'
   ```

3. Usarlo donde se necesite:

   ```tsx
   <img src={logo} alt="SM Telecomunicaciones" className="h-9 w-auto" />
   ```

Para el **favicon** (el ícono de la pestaña del navegador), colocar el archivo en `public/`
y referenciarlo en `index.html`:

```html
<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
```

## Formulario de contacto

El formulario de `/contacto` **no necesita backend**: al enviarlo abre WhatsApp con el mensaje
pre-armado, usando los datos de `src/data/contact.ts`. Para conectarlo a un servicio real
(Formspree, correo propio, etc.), modificar `handleSubmit` en `src/pages/ContactoPage.tsx`.

## Convención de commits

Se usan mensajes convencionales (tipo [Conventional Commits](https://www.conventionalcommits.org/)):

- `feat:` → nueva funcionalidad o página
- `fix:` → corrección
- `docs:` → documentación (README, comentarios)
- `style:` → cambios de estilo sin afectar la lógica
- `refactor:` → reestructuración sin cambiar comportamiento
- `chore:` → tareas de mantenimiento (dependencias, configuración)
