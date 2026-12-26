# Alas de España

Aeronáutica militar española de 1896 a 2026: cronología, catálogo de aeronaves, comparador, mapa de bases, protagonistas, grandes vuelos y quiz.

HTML, CSS y JavaScript sin dependencias ni compilación.

## Estructura

```
img/aeronaves/         Fotos (ver LEEME.md con los 51 nombres)
index.html            Página y orden de carga de scripts
css/styles.css        Estilos (tema claro y oscuro)
js/data/              Solo datos
  config.js           Épocas, ramas y tipos
  aeronaves.js        Base de datos de aeronaves (aircraftData), con variantes
  cronologia.js       Hitos
  bases.js            Bases y unidades
  geografia.js        Contornos del mapa
  protagonistas.js    Figuras históricas
  gestas.js           Grandes vuelos
  quiz.js             Preguntas
js/app/               Solo lógica, una sección por archivo
  main.js             Arranque (siempre el último)
```

## Ampliar el catálogo

Crea `js/data/aeronaves-extra.js` con:

```js
aircraftData = aircraftData.concat([
  { id: 100, era: "actual", name: "...", designation: "...", year: 2025, yearEnd: null,
    branch: "ejercito", type: "caza", typeLabel: "Caza", crew: "1",
    image: "img/aeronaves/mi-avion.jpg", imageCredit: "",
    engine: "...", wingspan: 0, length: 0, height: 0, emptyWeight: 0, maxWeight: 0, maxSpeed: 0, range: 0, ceiling: 0, armament: "...", units: "...",
    description: "...", history: "...",
    variants: [ { name: "...", year: 2025, engine: "...", desc: "..." } ] }
]);
```

y añade su `<script>` en `index.html` después de `aeronaves.js` y antes de `js/app/`.

Prestaciones numéricas: km/h, km, m y kg.

## Publicar en GitHub Pages

Settings → Pages → Deploy from a branch → `main` / `(root)`.

## Fichas ampliadas (plantilla v0.1)

Cada lote de fichas se guarda en su carpeta de `datos/` (MD, CSV y/o JSON con el mismo contenido) y se pasa a la web con el importador:

```bash
node tools/importar-fichas.js   # importa todos los lotes
node tools/tabla-imagenes.js    # actualiza img/README.md (nombres de foto)
```

- El importador lee JSON o CSV y genera `js/data/aircraft-fichas.js`, que no se edita a mano.
- Si una ficha ya existe en la web (mismo id), la sustituye y conserva su foto; si no existe, la añade.
- Los lotes se listan en `LOTES`, dentro del script, en orden de entrega: **añade cada lote nuevo al final**. Si un mismo AE-xxx aparece en dos lotes, manda el posterior (así entran las revisiones).
- En `AJUSTES` se fija el id de la web de cada AE-xxx (que es también el nombre de su foto) y, si hace falta, su estado.

Lotes importados:

| Carpeta | Contenido |
|---|---|
| `datos/piloto/` | Piloto de 10 fichas |
| `datos/aerostaticos-1792-1930/` | Aerostáticos 1792-1930 (17 fichas; revisa la del Astra «España» del piloto) |
| `datos/origenes-1792-1930/` | Orígenes 1792-1930: todas las aeronaves hasta 1930 (129 fichas, incluye los 17 aerostáticos) |

## Antes de subir: revisar el catálogo

```bash
node tools/revisar-designaciones.js
```

Avisa si una designación militar (por ejemplo un biplaza `CE.16`) se menciona en alguna ficha pero no tiene ficha propia. También se ejecuta sola en GitHub en cada subida (pestaña **Actions**): si sale en rojo, falta alguna ficha. Las menciones intencionadas se anotan en `IGNORAR`, dentro del script, con su motivo.
