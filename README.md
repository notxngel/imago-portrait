# Imago Portraits

Sitio web de fotografía editorial para **Imago Portraits** (Clara), construido **100 % a mano** para consolidar HTML, CSS y JavaScript antes de migrar a React.

## Alcance v1 (solo lo esencial)
- **Páginas:** `index.html` (Home), `services.html`, `portfolio.html`, `contact.html`, `about.html`.
- **Categorías:** `Couple`, `Maternity`, `Portraits`.
- **Enlaces reales de Pixieset** (abrir en pestaña nueva con `target="_blank" rel="noopener noreferrer"`):
  - Galerías (*Library*): `https://imagostudio9.pixieset.com/`
  - Reservas (*Book a Session*): `https://imagostudio9.pixieset.com/booking/`
- **Diseño:** estética editorial limpia (fondo marfil, serif para títulos, sans para interfaz, protagonismo a las fotos).

---

## Orden de 4 capas para escribir CSS (sin quedarse en blanco)
1. **Ver las cajas:** si algo no cuadra, pon temporalmente `outline: 1px solid red;` o inspecciona en DevTools.
2. **Colocar (Layout):** primero fila/columna y alineación (`display`, `justify-content`, `align-items`, `gap`).
3. **Aire y tamaño:** `max-width`, `padding`, `margin`.
4. **Estética:** `font-family`, `font-size`, `color`, `background-color`, `list-style`, `text-decoration`.

## Chuleta rápida de CSS (lo que resuelve el 90 %)
| Qué quiero ver | Propiedad CSS |
|---|---|
| Hijos uno al lado del otro (fila) | `display: flex;` (en el padre) |
| Hijos en rejilla (columnas iguales) | `display: grid; grid-template-columns: repeat(3, 1fr);` |
| Separar hijos entre sí (espacio fijo) | `gap: 1.5rem;` |
| Empujar hijos a los extremos | `justify-content: space-between;` |
| Centrar horizontalmente (en flex fila) | `justify-content: center;` |
| Centrar verticalmente (en flex fila) | `align-items: center;` |
| Aire por dentro de la caja | `padding: 1rem 2rem;` |
| Espacio por fuera de la caja | `margin: 0 auto;` (centra bloques con ancho máximo) |
| Evitar que se estire demasiado en pantallas grandes | `max-width: 1200px;` |
| Quitar puntitos a una `<ul>` | `list-style: none;` |
| Quitar subrayado a un `<a>` | `text-decoration: none;` |
| Evitar que una foto se salga de su caja | `max-width: 100%; height: auto;` |

---

## Siguiente micro-tarea (próxima sesión · 60 min)
- Maquetar la sección siguiente al Hero en `index.html` y `src/styles/styles.css` (la barra de valores *Timeless / Personal & Intimate / Editorial / Authentic Connection* + la cita *«Photographs you'll love for decades»*) siguiendo las 4 capas.
