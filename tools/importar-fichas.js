#!/usr/bin/env node
/**
 * Importa fichas del formato ampliado (plantilla v0.1) a la web.
 *
 * Uso:
 *   node tools/importar-fichas.js            (importa todos los LOTES)
 *   node tools/importar-fichas.js a.json b.csv   (solo esos archivos)
 *
 * Lee JSON o CSV con las columnas de la plantilla. Genera
 * js/data/aircraft-fichas.js, que se carga después de aircraft.js y
 * aircraft-historic.js y:
 *   - sustituye la ficha que ya exista con el mismo id (conservando su imagen),
 *   - o añade la ficha nueva al final.
 *
 * Si una misma ficha (mismo AE-xxx) aparece en varios lotes, manda la del
 * lote posterior en la lista: así una revisión sustituye a la anterior.
 *
 * Los archivos de datos/ son la fuente: no edites aircraft-fichas.js a mano;
 * edita los datos (o AJUSTES, abajo) y vuelve a ejecutar el script.
 */
const fs = require('fs');
const path = require('path');

/** Lotes en orden de entrega. Añade cada lote nuevo AL FINAL. */
const LOTES = [
  'datos/piloto/Piloto_JSON.json',
  'datos/aerostaticos-1792-1930/Aerostaticos_CSV.csv',
  'datos/origenes-1792-1930/Origenes_CSV.csv'
];

const entradas = process.argv.length > 2 ? process.argv.slice(2) : LOTES;
const salida = path.join(__dirname, '..', 'js', 'data', 'aircraft-fichas.js');

/**
 * Ajustes por ficha (clave: id del índice AE-xxx).
 *  - siteId: id de la ficha de la web que sustituye (si ya existía) o id nuevo.
 *  - El resto de campos, si se ponen, mandan sobre lo calculado.
 */
const AJUSTES = {
  'AE-519': { siteId: 'eurofighter', status: 'En servicio' },
  'AE-683': { siteId: 'tigrehade', status: 'En servicio · MkIII previsto desde 2030' },
  'AE-636': { siteId: 'sh60bblock0', badge: 'retire', status: 'En retirada · relevo MH-60R' },
  'AE-558': { siteId: 'mq9', status: 'En servicio · Hellfire en integración' },
  'AE-393': { siteId: 'casa2111' },
  'AE-182': { siteId: 'i16tipo10' },
  'AE-175': { siteId: 'bf109e1' },
  'AE-454': { siteId: 'ha200r' },
  'AE-651': { siteId: 'astraespana' },
  'AE-544': { siteId: 'taihurjet', status: 'En pedido · entregas desde 2028' },
  // Lote Aerostáticos 1792-1930
  'AE-655': { siteId: 'globoproust' },
  'AE-653': { siteId: 'yonmariacristina' },
  'AE-652': { siteId: 'esfericolibre' },
  'AE-654': { siteId: 'parseval' },
  'AE-656': { siteId: 'torresquevedotq1' },
  'AE-657': { siteId: 'torresquevedotq2' },
  'AE-709': { siteId: 'caquotb' },
  'AE-593': { siteId: 'avorioprassonearmada' },
  'AE-594': { siteId: 'globolibrearmada' },
  'AE-595': { siteId: 'scaclaseo' },
  'AE-596': { siteId: 'sca1520' },
  'AE-713': { siteId: 'scaflexible' },
  'AE-711': { siteId: 'avorioprassonec' },
  'AE-104': { siteId: 'gotadeagua' },
  'AE-710': { siteId: 'caquotd' },
  'AE-712': { siteId: 'maldonadomdme1' }
};

const EJERCITOS = {
  Aire: 'Ejército del Aire y del Espacio',
  Tierra: 'Ejército de Tierra',
  Armada: 'Armada',
  'INTA/industria': 'INTA / industria'
};

// Siglas y nombres propios que no se pasan a minúsculas al convertir el rol
const SIGLAS = ['ISR', 'ASW', 'ASuW', 'SAR', 'CSAR', 'LAMPS', 'OTAN', 'UAV', 'Marruecos', 'España', 'Canarias', 'Dédalo', 'Alhucemas'];

function sentenceCase(txt) {
  if (!txt) return '';
  let s = txt.toLowerCase();
  for (const sig of SIGLAS) s = s.replace(new RegExp(`\\b${sig}\\b`, 'gi'), sig);
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/** Tipo de la web (categories.js) a partir de categoría y subcategoría. */
function tipo(f) {
  const sub = (f.subcategoria || '').toLowerCase();
  switch (f.categoria) {
    case 'Combate':
      if (sub.startsWith('caza')) return 'caza';
      if (sub.includes('torpeder')) return 'torpedero';
      if (sub.includes('bombard')) return 'bombardero';
      if (sub.includes('ataque')) return 'ataque';
      return 'caza';
    case 'Helicópteros':
      if (sub.includes('autogiro')) return 'autogiro';
      if (sub.includes('ataque')) return 'heliataque';
      if (sub.includes('embarcado') || sub.includes('asw')) return 'heliembarcado';
      if (sub.includes('enseñanza')) return 'heliescuela';
      if (sub.includes('autoridades') || sub.includes('vip')) return 'helivip';
      return 'helisar';
    case 'Drones/UAV': return 'uav';
    case 'Enseñanza': return 'entrenamiento';
    case 'Globos y dirigibles': return sub.includes('dirigible') ? 'dirigible' : 'globo';
    case 'Vigilancia e inteligencia':
      if (sub.includes('hidro')) return 'hidroavion';
      if (sub.includes('patrulla') || sub.includes('sar')) return 'patrulla';
      return 'reconocimiento';
    case 'Transporte y apoyo':
      return sub.includes('cisterna') ? 'cisterna' : 'transporte';
    default:
      throw new Error(`${f.id}: categoría desconocida «${f.categoria}»`);
  }
}

function badge(f) {
  const e = (f.estado || '').toLowerCase();
  if (e.startsWith('en servicio')) return 'active';
  if (e.startsWith('en pedido')) return 'order';
  if (e.startsWith('histórico') || e.startsWith('prototipo')) return 'historic';
  throw new Error(`${f.id}: estado desconocido «${f.estado}»`);
}

function estadoCorto(f) {
  const e = (f.estado || '').toLowerCase();
  if (e.startsWith('prototipo')) return 'Prototipo';
  if (e.startsWith('histórico')) return 'Histórico';
  if (e.startsWith('en pedido')) return 'En pedido';
  return 'En servicio';
}

/** Número de aparatos: número, texto que empieza por número, o null. */
function cifra(valor) {
  if (valor === null || valor === undefined || valor === '') return { n: null, nota: null };
  if (typeof valor === 'number') return { n: valor, nota: null };
  const m = String(valor).match(/^\s*(\d+)/);
  return { n: m ? Number(m[1]) : null, nota: String(valor) };
}

/** Clave de especificación (snake_case o ya legible) → etiqueta. */
const ETIQUETAS = {
  'peso_máximo_al_despegue': 'Peso máximo al despegue',
  'armamento_en_espana': 'Armamento en España',
  'sensores_en_espana': 'Sensores en España',
  'sensores_lamps_iii': 'Sensores LAMPS III',
  'diámetro_rotor_principal': 'Diámetro del rotor principal',
  'subida_a_5.000_m': 'Subida a 5.000 m',
  'equipo_observacion': 'Equipo de observación',
  'cable_retencion': 'Cable de retención',
  'forma_envoltura': 'Forma de la envoltura',
  'material_envoltura': 'Material de la envoltura'
};
// Palabras que en las claves snake_case llegan sin tilde
const TILDES = {
  diametro: 'diámetro', tripulacion: 'tripulación', autonomia: 'autonomía',
  paracaidas: 'paracaídas', camaras: 'cámaras', maximo: 'máximo', maxima: 'máxima',
  retencion: 'retención', observacion: 'observación', estabilizacion: 'estabilización',
  modificacion: 'modificación', propulsion: 'propulsión', helices: 'hélices', helice: 'hélice'
};
function etiqueta(k) {
  if (ETIQUETAS[k]) return ETIQUETAS[k];
  const s = k.split('_').map(w => TILDES[w] || w).join(' ');
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/** «1.000 m3» → «1.000 m³» */
const valor = v => String(v).replace(/(\d)\s?m3\b/g, '$1 m³');

/** id legible para la web a partir del nombre («Globo de Proust» → globo-de-proust). */
function slug(txt) {
  return txt.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
    .split('-').reduce((acc, w) => (acc.length + w.length < 32 ? (acc ? `${acc}-${w}` : w) : acc), '');
}

/** Años para la tarjeta: «1918-1926 (llegada 1918…)» → «1918-1926». */
function anosCortos(txt) {
  if (!txt) return null;
  const m = txt.match(/^\s*~?\d{4}(?:\/\d{4})?(?:\s*-\s*(?:hacia\s+)?(?:\d{4}|\?|actualidad))?/);
  if (m) return m[0].trim();
  const anos = (txt.match(/\b1[789]\d\d\b|\b20\d\d\b/g) || []).map(Number);
  if (!anos.length) return txt;
  const a = Math.min(...anos), b = Math.max(...anos);
  return a === b ? String(a) : `${a}-${b}`;
}

/** Orden de las especificaciones en la ficha (lo que no aparece va al final). */
const ORDEN = [
  'tipo', 'tripulación', 'longitud', 'envergadura', 'altura', 'diámetro', 'volumen', 'superficie',
  'peso vacío', 'peso total', 'peso máximo', 'combustible', 'carga', 'gas',
  'motor', 'potencia', 'empuje', 'hélice',
  'velocidad máxima', 'velocidad', 'subida', 'alcance', 'autonomía', 'techo', 'altura máxima', 'límites',
  'radar', 'sensores', 'armamento'
];
function rango(etq) {
  const e = etq.toLowerCase();
  // La coincidencia más larga manda («altura máxima» antes que «altura»)
  let mejor = -1;
  ORDEN.forEach((o, i) => { if (e.startsWith(o) && (mejor === -1 || o.length > ORDEN[mejor].length)) mejor = i; });
  return mejor === -1 ? ORDEN.length : mejor;
}

const lista = v => (Array.isArray(v) ? v.filter(Boolean) : v ? [v] : []);

function nombre(f) {
  const d = (f.designacion_espanola || '').split('(')[0].trim();
  if (!d || /no confirmada/i.test(f.designacion_espanola) || f.nombre.includes(d)) return f.nombre;
  return /^\d+$/.test(d) ? `${f.nombre} (código ${d})` : `${f.nombre} (${d})`;
}

function convertir(f) {
  const aj = AJUSTES[f.id] || {};
  const id = aj.siteId || slug(f.nombre) || f.id.toLowerCase();
  const servicio = cifra(f.en_servicio_2026_12);
  const pedido = cifra(f.en_pedido_2026_12);
  const recibidos = cifra(f.total_recibidos);
  const b = aj.badge || badge(f);
  const anos = f.anos_servicio_espana || null;
  const anosCorto = anosCortos(anos);
  const img = f.imagen || {};

  const ficha = {
    id,
    indexId: f.id,
    name: nombre(f),
    role: sentenceCase(f.rol),
    type: aj.type || tipo(f),
    branch: f.ejercito,
    branchLabel: EJERCITOS[f.ejercito] || f.ejercito,
    operator: f.bando_operador || null,
    fleet: b === 'historic' ? 0 : servicio.n,
    fleetNote: servicio.nota,
    onOrder: pedido.n || 0,
    totalReceived: recibidos.n,
    totalReceivedNote: recibidos.nota,
    unit: lista(f.unidades).join(' · '),
    bases: lista(f.bases),
    service: anos,
    serviceShort: anosCorto,
    status: aj.status || (b === 'historic' ? `${estadoCorto(f)}${anosCorto ? ` (${anosCorto})` : ''}` : estadoCorto(f)),
    estado: f.estado,
    condition: f.condicion,
    badge: b,
    nickname: f.apodo || null,
    maker: f.fabricante,
    origin: f.pais_origen,
    model: f.modelo,
    subvariant: f.subvariante,
    description: f.descripcion_es,
    variantNote: f.nota_variante || null,
    specsNote: f.subvariante ? `Datos de la subvariante: ${f.subvariante}.` : '',
    specs: Object.fromEntries(
      Object.entries(f.especificaciones || {})
        .map(([k, v]) => [etiqueta(k), valor(v)])
        .sort((a, b) => rango(a[0]) - rango(b[0]))
    ),
    discrepancies: lista(f.discrepancias_huecos),
    sources: lista(f.fuentes),
    // Foto propuesta en la ficha (para descargarla y subirla a img/)
    imageSource: img.url_pagina_origen || img.url_directa ? {
      url: img.url_directa || null,
      page: img.url_pagina_origen || null,
      credit: img.autor_credito || null,
      license: img.licencia || null,
      spanish: img.en_servicio_espanol || null,
      note: img.nota || null
    } : null,
    image: `img/${id}.webp`
  };
  if (aj.image) ficha.image = aj.image;
  // m3 → m³ en todos los textos de la ficha (no en enlaces)
  const m3 = v => typeof v === 'string' ? (/^https?:/.test(v) ? v : valor(v))
    : Array.isArray(v) ? v.map(m3)
    : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, k === 'url' || k === 'page' ? x : m3(x)]))
    : v;
  return m3(ficha);
}

/* ===================== LECTURA DE CSV ===================== */
function parseCSV(texto) {
  const filas = []; let fila = []; let campo = ''; let comillas = false;
  for (let i = 0; i < texto.length; i++) {
    const c = texto[i];
    if (comillas) {
      if (c === '"' && texto[i + 1] === '"') { campo += '"'; i++; }
      else if (c === '"') comillas = false;
      else campo += c;
    } else if (c === '"') comillas = true;
    else if (c === ',') { fila.push(campo); campo = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && texto[i + 1] === '\n') i++;
      fila.push(campo); campo = '';
      if (fila.some(x => x !== '')) filas.push(fila);
      fila = [];
    } else campo += c;
  }
  if (campo || fila.length) { fila.push(campo); if (fila.some(x => x !== '')) filas.push(fila); }
  const [cab, ...datos] = filas;
  return datos.map(r => Object.fromEntries(cab.map((k, i) => [k.trim(), r[i] ?? ''])));
}

/** Lista de una celda: «a | b», o «['a', 'b']» (formato del piloto). */
function celdaLista(v) {
  if (!v) return [];
  const t = v.trim();
  if (t.startsWith('[')) return [...t.matchAll(/'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)"/g)].map(m => m[1] ?? m[2]);
  return t.split(/\s\|\s/).map(x => x.trim()).filter(Boolean);
}

/** Número o texto, igual que en el JSON. */
function celdaCifra(v) {
  if (v === '' || v === undefined) return null;
  return /^\d+$/.test(v.trim()) ? Number(v) : v;
}

function filaCSV(r) {
  const vacio = v => (v === '' ? null : v);
  return {
    ...Object.fromEntries(Object.entries(r).map(([k, v]) => [k, vacio(v)])),
    total_recibidos: celdaCifra(r.total_recibidos),
    en_servicio_2026_12: celdaCifra(r.en_servicio_2026_12),
    en_pedido_2026_12: celdaCifra(r.en_pedido_2026_12),
    unidades: celdaLista(r.unidades),
    bases: celdaLista(r.bases),
    discrepancias_huecos: celdaLista(r.discrepancias_huecos),
    fuentes: celdaLista(r.fuentes),
    especificaciones: r.especificaciones_json ? JSON.parse(r.especificaciones_json) : {},
    imagen: {
      url_directa: vacio(r.imagen_url_directa),
      url_pagina_origen: vacio(r.imagen_url_pagina_origen),
      autor_credito: vacio(r.imagen_autor_credito),
      licencia: vacio(r.imagen_licencia),
      en_servicio_espanol: vacio(r.imagen_en_servicio_espanol),
      nota: vacio(r.imagen_nota)
    }
  };
}

function leer(archivo) {
  const texto = fs.readFileSync(archivo, 'utf8').replace(/^\uFEFF/, '');
  return archivo.toLowerCase().endsWith('.csv') ? parseCSV(texto).map(filaCSV) : JSON.parse(texto);
}

/* ===================== IMPORTACIÓN ===================== */
// Mismo AE-xxx en varios lotes: manda el lote posterior
const porIndice = new Map();
for (const archivo of entradas) {
  for (const f of leer(archivo)) {
    if (porIndice.has(f.id)) porIndice.delete(f.id);
    porIndice.set(f.id, { ...f, _lote: archivo });
  }
}
const fichas = [...porIndice.values()].map(f => ({ ...convertir(f), lote: f._lote }));

const ids = new Set();
for (const f of fichas) {
  if (ids.has(f.id)) throw new Error(`id repetido: ${f.id} (añade un siteId en AJUSTES)`);
  ids.add(f.id);
}

const cabecera = `/**
 * FICHAS AMPLIADAS (plantilla v0.1) — ARCHIVO GENERADO, NO EDITAR A MANO.
 *
 * Lotes: ${entradas.map(e => e.replace(/\\/g, '/')).join(', ')}
 * Regenerar con: node tools/importar-fichas.js
 *
 * Se carga después de aircraft.js y aircraft-historic.js. Si una ficha ya
 * existe (mismo id), la sustituye conservando su imagen y su crédito;
 * si no existe, se añade.
 */
`;

const codigo = `${cabecera}(function () {
  const fichas = ${JSON.stringify(fichas, null, 2)};

  for (const f of fichas) {
    const i = aircraftData.findIndex(a => a.id === f.id);
    if (i === -1) { aircraftData.push(f); continue; }
    const antigua = aircraftData[i];
    if (antigua.image) f.image = antigua.image;
    if (antigua.imageCredit) f.imageCredit = antigua.imageCredit;
    aircraftData[i] = f;
  }
})();
`;

fs.writeFileSync(salida, codigo);
console.log(`${fichas.length} fichas de ${entradas.length} lote(s) → ${path.relative(process.cwd(), salida)}`);
for (const f of fichas) console.log(`  ${f.indexId}  ${f.id.padEnd(13)} ${f.type.padEnd(14)} ${f.badge.padEnd(8)} ${f.name}`);
