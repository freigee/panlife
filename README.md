# PANLIFE — tu sitio web

Esta carpeta es tu página web completa, lista para usar. No necesitás instalar nada.

## 1. Ver la web en tu computadora

Hacé doble clic en el archivo `index.html`. Se abre en tu navegador y ya podés navegarla, tal cual se ve online.

## 2. Subir la web a Hostinger

1. Entrá al **hPanel** de Hostinger → **Administrador de archivos** (File Manager).
2. Andá a la carpeta `public_html` (o la carpeta de tu dominio).
3. Arrastrá **todos los archivos y carpetas de esta carpeta** (`index.html`, `styles.css`, `main.js`, `lib`, `assets`, `.htaccess`, `creditos.html`) directamente ahí adentro.
4. Listo. Entrá a tu dominio y ya está online.

**Importante:** el archivo `.htaccess` es un archivo "oculto" — si tu explorador de archivos no lo muestra, activá "mostrar archivos ocultos" antes de arrastrar la carpeta, para asegurarte de que también se suba.

## 3. Editar los textos y datos del negocio

Todo lo que se puede editar sin tocar código vive en un solo archivo:

```
lib/manifest.js
```

Abrilo con el **Bloc de notas** (clic derecho → Abrir con → Bloc de notas). Vas a ver bloques de texto entre comillas, por ejemplo:

```js
whatsapp: "5491139103726",
address: "Río Turbio 3769, Florencio Varela, Buenos Aires",
hours: "Lunes a domingo · 07:00 → 19:30",
```

Cambiá solamente lo que está **entre comillas**, sin borrar las comillas ni las comas. Guardá con Ctrl+S.

### Cambiar el teléfono / WhatsApp

Buscá `whatsapp:` cerca del principio del archivo y reemplazá el número (sin espacios, con código de país 549 + código de área + número). También existen `whatsappDisplay` y `phoneDisplay`, que son la versión "linda" del mismo número que se muestra en pantalla — cambialos junto con el número real.

### Cambiar dirección, horario, Instagram

Son las líneas `address`, `hours`, `instagram` e `instagramUrl` dentro del mismo bloque `brand`.

### Modificar productos

Más abajo en el archivo vas a encontrar el bloque `products`, con un grupo de datos por cada producto (nombre, categoría, presentación, descripción, color y foto). Copiá el formato de uno existente si querés agregar un producto nuevo, o simplemente editá los textos de uno ya creado.

### Cambiar fotos

1. Poné tu foto nueva dentro de la carpeta `assets/img/` (podés arrastrarla ahí con el explorador de archivos de Windows).
2. En `lib/manifest.js`, en el campo `photo` del producto (o `gallery` para la galería), escribí el nombre exacto de tu archivo, por ejemplo:
   ```js
   photo: "assets/img/mi-foto-nueva.jpg",
   ```
3. Guardá y actualizá la página.

## 4. Si algo no se actualiza al mirar la web online

Los navegadores a veces guardan una versión "vieja" de la página en su memoria. Si subiste cambios y no se ven:

1. Probá **Ctrl+F5** (recarga forzada) en la página.
2. Si sigue igual, abrí el sitio en una ventana de incógnito.
3. Si cambiaste `styles.css` o `main.js` y seguís sin ver el cambio, pedile a quien te ayude con la web que suba una nueva versión cambiando el número al final de estos archivos en `index.html` (por ejemplo `styles.css?v=20260701` → `?v=20260702`). Eso le indica al navegador "esta es una versión nueva, no uses la vieja".

## 5. Créditos de imágenes

Mientras no tengas fotos propias para todos los productos, el sitio usa algunas fotos de stock con licencia libre (Creative Commons), listadas en `creditos.html`. A medida que vayas sacando fotos reales de tu fábrica y tus productos, reemplazalas en `assets/img/` siguiendo el paso "Cambiar fotos" de arriba.

---

¿Dudas o querés que te ayude a hacer un cambio? Escribime.
