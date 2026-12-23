[![KOVA](assets/kova-compartir.jpg)](https://soycaxte-lab.github.io/kova/)

# KOVA

Tras el accidente del vuelo 72, un perro lobo te espera entre los pinos. Explora El Valle y construye un hogar bajo tierra antes de la próxima tormenta.

[Tráiler](https://soycaxte-lab.github.io/kova/#trailer) · [Diario](https://soycaxte-lab.github.io/kova/#diario) · [Hoja de ruta](https://soycaxte-lab.github.io/kova/#ruta) · [Galería](https://soycaxte-lab.github.io/kova/#galeria)

Esta página reúne las novedades y capturas del juego en desarrollo. Los prototipos se identifican en el diario y en la galería. La página se publica desde la rama main mediante GitHub Pages.

El código del juego y los archivos de producción se mantienen en privado. Las licencias de tipografías e iconos de terceros están en la carpeta assets.

## Español e inglés

La página se escribe en español y también se puede leer en inglés. El botón EN / ES de arriba cambia de idioma y recuerda la elección. Quien entra por primera vez la ve en español si su navegador está en español, y en inglés en cualquier otro caso. Los enlaces `?lang=en` y `?lang=es` abren la página directamente en ese idioma.

- `ingles.js` guarda todo el inglés: las frases de la página, cada entrada del diario (por su `id`), los objetivos del roadmap (por su clave), los títulos de la galería (por el nombre de la foto) y los objetos de fabricación (por su id).
- `idioma.js` elige el idioma y pone el inglés encima del español. `assets/valle-en.vtt` son los subtítulos del tráiler en inglés.
- Lo que no tenga inglés se sigue viendo en español, así que una entrada nueva nunca rompe la página.
- Al añadir o cambiar un texto en español, hay que añadir o cambiar su inglés en `ingles.js`. `node revisar-ingles.js` dice qué falta.
- El juego está en español: en el inglés, los nombres de menús y misiones van en español con la traducción entre paréntesis.
- Al cambiar `estilo.css`, `valle.js`, `fabricar.js`, `crafteo.js`, `diario.js`, `idioma.js` o `ingles.js`, subir el número de `?v=` de ese archivo en `index.html`.
