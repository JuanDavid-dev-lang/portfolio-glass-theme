# Portfolio Glass Theme

Portafolio web estático, estilo **glassmorphism**, con toggle de tema claro/oscuro.
Sin frameworks ni dependencias externas: solo HTML, CSS y JavaScript vanilla.

## Estructura

```
index.html    -> Home, About, Projects
styles.css    -> variables de tema, blobs animados, glass cards, responsive
script.js     -> render de proyectos, theme toggle, scroll suave, reveal on scroll, parallax
```

## Cómo añadir un nuevo proyecto

Abre `script.js` y agrega un objeto al array `projects`:

```js
const projects = [
  // ...proyectos existentes
  {
    title: 'Mi Proyecto Nuevo',
    desc: 'Descripción corta del proyecto.',
    tag: 'Categoría',
    link: 'https://mi-proyecto.com',
  },
];
```

La project card se genera automáticamente en el grid de la sección Projects
(`renderProjects()` en `script.js`), incluyendo su animación de aparición al
hacer scroll. No es necesario tocar el HTML.

## Cómo funciona el theme toggle

- El tema se controla con el atributo `data-theme="dark"` en `<html>`.
  Cuando no está presente, se usa el tema claro (`:root`).
- `styles.css` define dos bloques de variables CSS (custom properties):
  `:root { ... }` para claro y `[data-theme="dark"] { ... }` para oscuro
  (colores, fondos de vidrio, acentos, blobs, etc.).
- Al hacer clic en el botón `#theme-toggle`, `script.js` alterna el atributo
  `data-theme` y guarda la elección en `localStorage` bajo la clave
  `portfolio-theme`.
- En la carga de la página, se lee `localStorage`; si no hay preferencia
  guardada, se usa `prefers-color-scheme` del sistema como valor inicial.

## Otros detalles

- **Scroll suave**: los enlaces del navbar (`#home`, `#about`, `#projects`)
  usan `scrollIntoView({ behavior: 'smooth' })`.
- **Reveal on scroll**: `IntersectionObserver` agrega la clase `.in-view` a
  los elementos `.reveal` cuando entran en el viewport (fade + slide,
  escalonado en las project cards con `transition-delay`).
- **Parallax de blobs**: cada blob de fondo está envuelto en un
  `.blob-parallax` con un `data-speed` distinto; el scroll traslada ese
  wrapper mientras el `.blob` interno sigue con su propia animación CSS
  (`@keyframes`), para que ambos efectos no se pisen entre sí.
- Se respeta `prefers-reduced-motion` desactivando animaciones para usuarios
  que lo prefieran.

## Uso local

Solo abre `index.html` en el navegador. No requiere build ni servidor.
