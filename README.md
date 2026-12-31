# GREENNOVATURF

Web de prueba para un instalador de césped artificial en Estados Unidos, en inglés y español. El visitante pone las medidas de su patio, ve un rango de precio al momento y pide una visita. El botón «Ver lo que te llega a ti» enseña las solicitudes como las vería el dueño en su celular.

Es una web estática: no necesita instalación ni compilación.

## Verla en tu computadora

```
python3 -m http.server 8000
```

Abre http://localhost:8000

## Archivos

| Ruta | Contenido |
| --- | --- |
| `index.html` | Estructura de la página |
| `css/style.css` | Estilos |
| `js/app.js` | Textos en los dos idiomas, cálculo del precio y vista del dueño |
| `img/`, `fonts/` | Fotos y tipografía |

## Qué cambiar para dejarla con los datos del cliente

- **Nombre:** «Your Turf Co.» en `index.html` y en `title` dentro de `js/app.js`.
- **Teléfono y correo:** `(555) 555-0142` y `hello@example.com` en `index.html`.
- **Tarifas:** `rates` en `js/app.js`. En orden: césped de 2", 1¾", 1½" y 1¼" por pie cuadrado, quitar césped viejo por pie cuadrado y trabajo mínimo.
- **Horarios de visita:** `slots` en `js/app.js`.
- **Fotos:** sustituye los archivos de `img/` sin cambiarles el nombre.

## Pendiente antes de usarla con clientes reales

- El formulario no envía ni guarda nada: hay que conectarlo a un correo o a un servidor.
- Las solicitudes de la vista del dueño son de ejemplo, y esa vista no debe quedar en la web pública.
- Los recordatorios automáticos no están hechos.
- Quitar `<meta name="robots" content="noindex">` de `index.html` para que Google la muestre.
