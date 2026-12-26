/**
 * Revisa que toda designación militar española mencionada en el catálogo
 * (C.16, CE.16, C.15, HT.27, TK.17…) tenga su propia ficha.
 *
 * Nació porque el Typhoon biplaza (CE.16) se citaba en la ficha del C.16
 * pero no tenía ficha propia, mientras que los biplazas del Hornet sí.
 *
 * Uso:  node tools/revisar-designaciones.js
 *
 * Una designación cuenta como "con ficha" si aparece en el nombre (name)
 * de alguna aeronave. Si se menciona en cualquier otro texto (descripción,
 * notas, variantes…) y no tiene ficha, se avisa indicando dónde aparece.
 *
 * Si una designación se cita a propósito sin tener ficha (por ejemplo un
 * avión que solo se nombra de pasada), añádela a IGNORAR con el motivo.
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const IGNORAR = {
  // 'X.00': 'motivo por el que no necesita ficha propia',
  'B.21': 'errata de B.2I que la ficha del CASA 2.111B cita a propósito',
  'T.24': 'designación provisional de los A330 antes de su conversión a TK.24',
  'AE.10': 'designación del Hürjet sin confirmar oficialmente (solo vista en una maqueta)',
};

const raiz = path.join(__dirname, '..');
const archivos = [
  'js/data/categories.js',
  'js/data/aircraft.js',
  'js/data/aircraft-historic.js',
  'js/data/aircraft-fichas.js',
];
const ctx = { console };
vm.createContext(ctx);
vm.runInContext(
  archivos.map((f) => fs.readFileSync(path.join(raiz, f), 'utf8')).join('\n;\n') +
    '\n;this.__datos = aircraftData;',
  ctx,
);
const datos = ctx.__datos;

// Designación del sistema español: 1-3 letras mayúsculas, punto y número
// (C.16, CE.16, HT.27, TK.17, T.22, E.25…). "C.16-20" (matrícula) cuenta
// como C.16.
// Solo letras del sistema de designación del Ejército del Aire (desde los
// años cincuenta): así no se confunden con modelos de fabricante como
// "Breguet A.2", "Airco DH.9" o "Macchi M.7".
const PREFIJOS = 'A|AE|B|BR|C|CE|CR|D|E|HD|HE|HR|HS|HT|HU|P|T|TE|TK|TM|TR|U';
const RE = new RegExp(`\\b(${PREFIJOS})\\.(\\d{1,2}[A-Z]?)\\b`, 'g');
// Las fichas de los lotes de orígenes (hasta 1930) usan designaciones de
// otra época que no siguen este sistema; no se revisan.
const LOTES_ANTIGUOS = /origenes|aerostaticos/;
const designaciones = (texto) =>
  [...String(texto).matchAll(RE)].map((m) => `${m[1]}.${m[2]}`);

// Campos que no son texto para el lector (enlaces, rutas…)
const CAMPOS_IGNORADOS = new Set(['sources', 'image', 'imageSource', 'lote', 'id', 'indexId']);
function textos(valor, clave = '') {
  if (CAMPOS_IGNORADOS.has(clave)) return [];
  if (typeof valor === 'string') return [valor];
  if (Array.isArray(valor)) return valor.flatMap((v) => textos(v));
  if (valor && typeof valor === 'object')
    return Object.entries(valor).flatMap(([k, v]) => textos(v, k));
  return [];
}

// Designaciones oficiales con ficha: las que van entre paréntesis en el
// nombre, como en "Eurofighter Typhoon (C.16)" o "Mirage F1BE (CE.14A)".
// (Lo que va fuera del paréntesis suele ser el modelo del fabricante,
// como "Fiat CR.20" o "Cierva C.6", y no se tiene en cuenta.)
const delNombre = (nombre) =>
  [...String(nombre).matchAll(/\(([^)]*)\)/g)].flatMap((m) => designaciones(m[1]));
const conFicha = new Set(datos.flatMap((a) => delNombre(a.name || '')));
// Familias (número de la designación): 16 para C.16 y CE.16, 14 para C.14…
const numero = (d) => d.split('.')[1].replace(/[A-Z]$/, '');
const familias = new Set([...conFicha].map(numero));
// Cubierta si hay ficha con esa designación o con una más concreta
// (CE.14 queda cubierta por CE.14A).
const cubierta = (d) => [...conFicha].some((c) => c === d || (c.startsWith(d) && /^[A-Z]$/.test(c.slice(d.length))));

const faltan = new Map(); // designación → [nombres de fichas donde aparece]
for (const a of datos) {
  if (a.lote && LOTES_ANTIGUOS.test(a.lote)) continue;
  const vistas = new Set(textos(a).flatMap(designaciones));
  for (const d of vistas) {
    // Solo variantes de una familia que ya tiene ficha (p. ej. CE.16 si
    // existe C.16): es justo el caso del biplaza que faltaba.
    if (!familias.has(numero(d))) continue;
    if (cubierta(d) || IGNORAR[d]) continue;
    if (!faltan.has(d)) faltan.set(d, []);
    faltan.get(d).push(a.name || a.id);
  }
}

if (!faltan.size) {
  console.log(`✅ Todas las designaciones mencionadas tienen ficha (${conFicha.size} designaciones con ficha).`);
  process.exit(0);
}
console.log(`⚠️  ${faltan.size} designaciones se mencionan pero no tienen ficha propia:\n`);
for (const [d, donde] of [...faltan].sort()) {
  console.log(`  ${d.padEnd(7)} citada en: ${donde.slice(0, 4).join(' · ')}${donde.length > 4 ? ` (+${donde.length - 4})` : ''}`);
}
console.log('\nCrea su ficha o, si no la necesita, añádela a IGNORAR en este script con el motivo.');
process.exit(1);
