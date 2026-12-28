# La última función

Puerto Bruma, 1958. A las 23:17, un fotógrafo llama desde el palco seis del Rialto. Un golpe interrumpe la conversación. Cuando llegas al cine, hay tres personas que pueden ayudarte a reconstruir la noche.

![La entrada del cine Rialto bajo la lluvia](lluvia.webp)

## Jugar

Descarga el ZIP del repositorio, descomprímelo y abre `index.html` en un navegador moderno. Mantén todos los archivos juntos. El juego incluye sus imágenes y tipografías y funciona sin conexión.

1. Pregunta por las coartadas de Vera, Tomás e Inés.
2. Muestra al menos una pista a cada persona. Prueba diferentes combinaciones para descubrir nuevas preguntas.
3. Contrasta los testimonios en el cuaderno y confirma tu acusación.
4. Tras el epílogo, puedes reabrir el caso para descubrir los otros finales.

Usa el botón del altavoz para escuchar la lluvia. En el prólogo puedes avanzar con la barra espaciadora o con Intro. El progreso se guarda en el navegador cuando permite almacenamiento local.

## Ejecutar en un servidor local

Si tienes Python 3, desde la carpeta del juego ejecuta

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Abre [el juego en tu equipo](http://127.0.0.1:8000/).

## Estructura

- `index.html` contiene la página inicial.
- `noir.css` controla el diseño y su adaptación a las pantallas.
- `game.js` controla las elecciones, el cuaderno, la lluvia, el sonido y el guardado.
- `story.js` contiene el guion y revela los tres finales.
- Las ilustraciones están en formato WebP. Las fuentes Oswald y DM Mono incluyen sus [licencias de Oswald](oswald-license.txt) y [DM Mono](dm-mono-license.txt).

## GitHub Pages

El proyecto es estático y está preparado para servirlo desde la raíz del repositorio sin compilar. Para publicarlo, selecciona la rama principal y la carpeta raíz en la configuración de GitHub Pages.
