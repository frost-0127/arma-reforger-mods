# FROST MODS — Arma Reforger

Biblioteca pública de mods probados para los vídeos de FROST en TikTok.

## Publicar la web con GitHub Pages
1. Abre **Settings → Pages** en este repositorio.
2. En **Build and deployment**, selecciona **Deploy from a branch**.
3. Selecciona la rama **main** y la carpeta **/(root)**.
4. Pulsa **Save**. GitHub mostrará aquí mismo la URL cuando termine de publicar:
   https://frost-0127.github.io/arma-reforger-mods/

## Añadir un mod
Edita el archivo `mods.js` y agrega un objeto dentro del arreglo `window.MODS`:

```js
{
  title: "Nombre del mod",
  category: "ARMAS",
  author: "Autor",
  description: "Qué hace el mod y qué te pareció.",
  image: "https://enlace-a-la-imagen.jpg",
  workshop: "https://reforger.armaplatform.com/workshop/ID-NombreDelMod",
  tested: true,
  date: "2026-12-12",
  tags: ["armas", "realismo"]
}
```

Categorías sugeridas: ARMAS, VEHÍCULOS, UNIFORMES, MAPAS, SONIDOS, EQUIPO y OTROS.

Usa enlaces públicos y directos de imágenes. El botón de cada tarjeta abre la publicación original del mod en la Workshop oficial de Arma Reforger.

## Nota
FROST MODS es un proyecto comunitario no oficial y no está afiliado con Bohemia Interactive.
