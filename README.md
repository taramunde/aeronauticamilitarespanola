# Enciclopedia de la Aeronáutica Militar Española (1911–2030+)

Archivo interactivo y enciclopedia técnica de las aeronaves militares que han servido o han sido evaluadas en España a lo largo de **12 décadas**, abarcando todas las ramas: **Ejército del Aire y del Espacio (EA)**, **Armada Española (FLOAN)**, **Ejército de Tierra (FAMET)**, **Guardia Civil (SAER)** y **Pioneros (1911–1939)**.

## Características principales
- **Recorrido cronológico por décadas (1911–2030+)** con contexto histórico en cada periodo.
- **Aeronaves en servicio y evaluadas/no escogidas**, incluyendo expediente de concurso, ganador elegido y motivo del descarte.
- **Vinculación con España** y **5 bloques de especificaciones técnicas** (identificación, dimensiones/pesos, propulsión, prestaciones y tripulación/armamento/aviónica).
- **Visor dual**: carga automática de fotografías reales mediante la API REST de Wikipedia + planos técnicos vectoriales SVG (*blueprints*).
- **Gestor propio de imágenes**: permite añadir fotos locales o por URL desde la web (guardadas en `localStorage`) y exportar/importar tu colección en JSON.
- **3 vistas dinámicas** (Tarjetas, Catálogo en tabla y Línea Temporal) y **Comparador Técnico** con accesos directos a concursos históricos (FACA, Helicóptero de Ataque, Sustituto C-101, Sustituto F-5M, etc.).
- **Cero dependencias de compilación**: funciona abriendo `index.html` directamente en el navegador y está lista para publicarse en **GitHub Pages**.

## Estructura del proyecto
```text
enciclopedia-aeronautica-espana/
├── index.html                      # Estructura principal de la aplicación
├── README.md                       # Documentación del proyecto
├── .gitignore                      # Archivos excluidos de Git
├── assets/
│   └── images/                     # Carpeta para tus propias fotografías locales
├── css/
│   └── styles.css                  # Diseño técnico aeroespacial (modo oscuro)
└── js/
    ├── data/
    │   ├── decadas.js              # Definición de las 12 décadas y contexto histórico
    │   ├── concursos.js            # Presets de concursos históricos para el comparador
    │   ├── aeronaves-1910-1940.js  # Pioneros, Guerra Civil y Posguerra (1911–1949)
    │   ├── aeronaves-1950-1970.js  # Era reactor, Pactos de Madrid y Transición (1950–1979)
    │   ├── aeronaves-1980-2000.js  # Programa FACA, OTAN, Eurofighter (1980–2009)
    │   └── aeronaves-2010-2030.js  # Siglo XXI, UAVs, Halcón, FCAS y futuros (2010–2030+)
    ├── blueprints.js               # Planos técnicos SVG por categoría de aeronave
    ├── images.js                   # Carga desde Wikipedia API + gestor local/JSON
    ├── comparator.js               # Lógica del comparador técnico lado a lado
    ├── ui.js                       # Renderizado de vistas, tarjetas, tabla y modal
    └── app.js                      # Estado, filtros, búsqueda e inicialización
```

## Cómo añadir nuevas aeronaves o fotografías locales
1. **Añadir una aeronave**: abre el archivo de su periodo en `js/data/` (por ejemplo `js/data/aeronaves-1980-2000.js`) y añade un objeto siguiendo la misma estructura.
2. **Usar tus propias fotos en el repositorio**: guarda la imagen en `assets/images/` (por ejemplo `assets/images/ef18.jpg`) y añade el campo `"localImage": "assets/images/ef18.jpg"` en el objeto de esa aeronave.

## Cómo subirlo a GitHub y activar GitHub Pages
```bash
git init
git add .
git commit -m "Versión inicial: Enciclopedia Aeronáutica Militar Española"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/enciclopedia-aeronautica-espana.git
git push -u origin main
```
Después, en GitHub entra en **Settings → Pages → Source: Deploy from a branch → Branch: `main` (`/root`)** y guarda.
