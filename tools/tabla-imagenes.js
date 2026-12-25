#!/usr/bin/env node
/**
 * Regenera img/README.md: nombre de archivo de cada ficha, si ya está
 * subida y, para las fichas ampliadas, la foto propuesta (enlace, autor,
 * licencia). Conserva el apartado «Créditos de las fotos».
 *
 * Uso: node tools/tabla-imagenes.js   (después de importar-fichas.js)
 */
const fs = require('fs');
const path = require('path');
const raiz = path.join(__dirname, '..');
const leer = f => fs.readFileSync(path.join(raiz, f), 'utf8');

global.aircraftData = undefined;
eval(['js/data/aircraft.js', 'js/data/aircraft-historic.js', 'js/data/aircraft-fichas.js']
  .map(leer).join('\n') + ';global.D = aircraftData;');

const existe = img => fs.existsSync(path.join(raiz, img));
const archivo = a => a.image.replace(/^img\//, '');

const tabla = D.map(a => `| \`${archivo(a)}\` | ${a.name} | ${existe(a.image) ? '✅' : '—'} |`).join('\n');

const propuestas = D.filter(a => a.imageSource && !existe(a.image) && (a.imageSource.url || a.imageSource.page)).map(a => {
  const s = a.imageSource;
  const l = [`### \`${archivo(a)}\` — ${a.name}`, ''];
  if (s.url) l.push(`- Descarga directa: ${s.url}`);
  if (s.page) l.push(`- Página de origen: ${s.page}`);
  l.push(`- Autor / crédito: ${s.credit || '—'}`);
  l.push(`- Licencia: ${s.license || '—'}`);
  if (s.spanish) l.push(`- Ejemplar español: ${s.spanish}`);
  if (s.note) l.push(`- Nota: ${s.note}`);
  return l.join('\n');
}).join('\n\n');

const anterior = leer('img/README.md');
const i = anterior.indexOf('## Créditos de las fotos');
const creditos = i === -1 ? '## Créditos de las fotos\n\n<!-- archivo: autor, licencia, enlace -->\n' : anterior.slice(i);

fs.writeFileSync(path.join(raiz, 'img/README.md'), `# Imágenes de la flota

Sube aquí las fotos de las aeronaves. Cada ficha enlaza a su imagen con el campo \`image\` (por ejemplo \`"image": "img/eurofighter.webp"\`).

Para que una foto aparezca, el nombre del archivo debe ser **exactamente** el de esta tabla, en minúsculas. Si una imagen falta, la web muestra un recuadro con el nombre de la aeronave.

> Esta página se genera con \`node tools/tabla-imagenes.js\`. Solo se conserva a mano el apartado de créditos del final.

| Archivo | Aeronave | Subida |
|---|---|---|
${tabla}

## Recomendaciones

- Usa fotos horizontales de unos 1200 × 800 px y menos de 300 KB, para que la página cargue rápido.
- Formato \`.webp\` (o \`.jpg\`). Si usas otra extensión, cambia también el campo \`image\` de su ficha.
- Usa fotos con licencia libre (por ejemplo, Wikimedia Commons o las de Defensa) y anota abajo su autor.

## Fotos propuestas en las fichas ampliadas (aún sin subir)

Descarga la foto, guárdala con el nombre indicado y súbela aquí. Revisa la licencia antes: varias fichas piden confirmarla, y algunas fotos son genéricas, no de un ejemplar español.

${propuestas || '_Ninguna pendiente._'}

${creditos}`);
console.log(`img/README.md: ${D.length} fichas, ${D.filter(a => existe(a.image)).length} con foto`);
