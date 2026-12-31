# GREENNOVATURF

Web para un instalador de césped artificial en Estados Unidos, en inglés y español, pensada primero para celular. El visitante desenrolla el césped con el dedo, ve el precio al momento y reserva una visita. «Ver lo que te llega a ti» enseña las solicitudes como las vería el dueño en su celular.

Es una web estática: no necesita instalación ni compilación. Cada cambio en `main` se despliega con Coolify (tipo Static).

## Cambiar los datos del negocio

Todo está en `js/config.js`: nombre, teléfono, correo, precio por pie cuadrado, trabajo mínimo, días de visita y festivos. El nombre aparece además en `index.html`, en `<title>` y en `og:title`, que es lo que se ve al compartir el enlace.

## Archivos

| Ruta | Contenido |
| --- | --- |
| `js/config.js` | Datos y precios del negocio |
| `js/textos.js` | Todos los textos, en inglés y en español |
| `js/app.js` | Rollo, precio, reserva y vista del dueño |
| `css/style.css` | Estilos, primero celular y al final pantalla grande |
| `img/` | Fotos. Las que acaban en `-m` son la versión vertical para celular |
| `img/compartir.jpg` | Imagen que sale al compartir el enlace |

Si cambias un archivo CSS o JS, sube el número `?v=2` en `index.html` para que los celulares carguen la versión nueva.

## Enlaces útiles

- `/?lang=es` o `/?lang=en` abre la web en ese idioma.
- `/?lang=es#owner` abre directamente la vista del dueño.

## Verla en tu computadora

```
python3 -m http.server 8000
```

## Pendiente antes de usarla con clientes reales

- El formulario no envía ni guarda nada: hay que conectarlo a un correo o a un servidor.
- La vista del dueño lleva solicitudes de ejemplo y no debe quedar en la web pública.
- Los recordatorios automáticos no están hechos.
- Las fotos, los precios y las respuestas de «Preguntas frecuentes» son de ejemplo: el dueño tiene que revisarlos.
- Quitar `<meta name="robots" content="noindex">` de `index.html` para que Google la muestre.
