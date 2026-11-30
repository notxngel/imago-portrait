# Método de trabajo: de un diseño a una página

Acordado el 2026-11-29. Es **el orden de trabajo** de este proyecto, para Ángel y para cualquier IA que le dé tutoría.

**Por qué existe:** hasta ahora la tutoría era reactiva: revisar → señalar errores → corregir → nuevos errores.
Ángel conoce las **piezas** (propiedades, variables, elementos), pero le faltaba el **proceso**: qué se hace primero,
qué después y dónde va cada cosa. Este método es ese proceso. Se repite igual en cada página hasta que sale solo.

## Regla de alcance
- **Una página a la vez y, dentro de ella, una sección a la vez.**
- El diseño de referencia es Stitch (ver `docs/plan-v1.md`). Mientras se construye una sección, **no cambia**.
- Las ideas nuevas o los problemas de otras secciones van a la lista **«Para después»**, al final de este archivo.
  Nunca se convierten en la tarea de hoy.

## Los 6 pasos

| # | Paso | La pregunta | Lo que se produce |
|---|---|---|---|
| 1 | **Congelar el diseño** | ¿Qué voy a construir exactamente? | Una captura de la sección en Stitch |
| 2 | **Cajas** | ¿En qué bloques se divide? | Rectángulos dibujados sobre la captura: primero los bloques grandes, luego los de dentro |
| 3 | **Nombrar las cajas** | ¿Qué *es* cada caja? | La etiqueta HTML junto a cada caja (`header`, `nav`, `section`, `h2`, `ul`, `figure`…). Ese dibujo ya es el HTML |
| 4 | **Dirección** | ¿Sus hijos van en fila, en columna o en rejilla? | Una flecha → (fila), ↓ (columna) o ▦ (rejilla) en cada caja. Fila o columna = `flex`; rejilla = `grid`. **Aquí se decide dónde va cada cosa** |
| 5 | **Escribir** | — | Primero el HTML de la sección entero, sin CSS. Después el CSS de fuera hacia dentro: sección → cajas → texto y detalles |
| 6 | **Checklist de «terminado»** | ¿Está realmente acabada? | Ver abajo |

Cuando surja la duda «¿dónde pongo esto?», la respuesta casi siempre sale del paso 4:
**¿en qué caja está, y esa caja ordena a sus hijos en fila, en columna o en rejilla?**

### Checklist de «terminado» (paso 6)
- [ ] Se ve como la captura del paso 1.
- [ ] Funciona solo con teclado (Tab, foco visible, orden lógico).
- [ ] Se ve bien en el móvil (DevTools → modo dispositivo).
- [ ] `npm run lint` pasa.
- [ ] Commit con Conventional Commits y una línea en `docs/diario-tecnico.md`.

## Herramientas para los pasos 1 a 4
- **Excalidraw** (excalidraw.com, gratis, en el navegador): pegar la captura y dibujar encima rectángulos, flechas y
  texto. Elegido el 2026-11-29 porque Obsidian Canvas no permite dibujar sobre la imagen con comodidad.
- Exportar el boceto como PNG a `docs/bocetos/` (por ejemplo, `home-header.png`) para que cualquier IA pueda verlo.
  Si se quiere editar más tarde, guardar también el `.excalidraw` junto a él.

## Papel de la IA tutora en cada paso
Sigue las reglas de `AGENTS.md` (Ángel escribe el código; escalera de pistas). Además:

- **Pasos 2 a 4:** Ángel enseña su dibujo y la IA comprueba si las cajas, las etiquetas y las direcciones tienen
  sentido **antes** de escribir código. Los errores se ven en el papel, no después de una hora de CSS.
  Se corrige con preguntas («¿esta caja ordena a sus hijos en fila o en columna?»), no dando el dibujo hecho.
- **Paso 5:** Ángel escribe. Si se atasca, escalera de pistas.
- **Paso 6:** cuando diga «revisa», la IA revisa **con la checklist de arriba y solo la sección en curso**.
  Lo que vea fuera de esa sección va a «Para después», no a la tarea.
- **Vocabulario fijo:** «enlace» = `<a>` (navega); «botón» = `<button>` (hace una acción). Nunca llamar «botón» a un
  `<a>` aunque se vea como botón.
- **Antes de responder:** releer el estado actual del archivo (`git diff`) en lugar de fiarse de una revisión
  anterior, para no contradecir lo dicho antes.

## Dónde estamos
_Actualizado el 2026-11-29 por la noche, al pasar la tutoría a una sesión dentro del proyecto._

- **Página:** Home (`index.html`).
- **Sección:** header.
- **Paso:** 2–3. Ángel dibuja las cajas sobre la captura de Stitch con el **plugin Excalidraw de Obsidian**
  (bóveda: `01 - Proyectos/Imago Portraits/bocetos/home-header`). Va por la **barra de navegación**: le cuesta
  dividir los enlaces del menú en cajas.
- **Pistas ya dadas (escalón 1, preguntas; no darle las etiquetas):**
  1. ¿Qué caja agrupa todos los enlaces del menú juntos? ¿Qué etiqueta le toca?
  2. Esos enlaces juntos son una lista de opciones: ¿qué etiqueta es una lista sin orden?
  3. Cada palabra del menú es un elemento de la lista con un enlace dentro (dos etiquetas, una dentro de otra).
  4. Dirección: en la captura, ¿los enlaces van en fila o en columna, y a qué caja se le pone esa flecha?
- **Siguiente:** que responda esas preguntas en su dibujo; si se atasca en una, subir un escalón solo en esa.
  Después, el resto del header (logo, acciones de la derecha y la caja del header entero con su dirección).
  Cuando lo exporte a `docs/bocetos/home-header.png` y diga «revisa», revisar el boceto (pasos 2–4) antes de código.
- El HTML y el CSS ya escritos no se pierden: se reorganizan según las cajas.

Actualiza este bloque al cerrar cada sección.

## Para después
Cosas vistas fuera de la sección en curso. Se atienden cuando toque su sección.

- `body`: debería llevar la fuente sans (`--font-sans`), el fondo `--surface` y el color `--on-surface`; los títulos
  sobrescriben solo la fuente serif (herencia, MDN: *Cascade and inheritance*).
- `--font-serif` y `--font-sans`: añadir fuentes de respaldo (serif con serif, sans con sans).
- Regla base de imágenes para que no se salgan de su contenedor.
- Pendientes de HTML listados en `docs/plan-v1.md` → «Estado de la sesión 1».
