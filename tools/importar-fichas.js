#!/usr/bin/env node
/**
 * Importa fichas del formato ampliado (plantilla v0.1, JSON) a la web.
 *
 * Uso:
 *   node tools/importar-fichas.js datos/piloto/Piloto_JSON.json
 *
 * Genera js/data/aircraft-fichas.js. Ese archivo se carga después de
 * aircraft.js y aircraft-historic.js y:
 *   - sustituye la ficha que ya exista con el mismo id (conservando su imagen),
 *   - o añade la ficha nueva al final.
 *
 * El JSON es la fuente: no edites aircraft-fichas.js a mano, edita el JSON
 * (o AJUSTES, abajo) y vuelve a ejecutar el script.
 */
const fs = require('fs');
const path = require('path');

const entrada = process.argv[2] || 'datos/piloto/Piloto_JSON.json';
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
  'AE-544': { siteId: 'taihurjet', status: 'En pedido · entregas desde 2028' }
};

const EJERCITOS = {
  Aire: 'Ejército del Aire y del Espacio',
  Tierra: 'Ejército de Tierra',
  Armada: 'Armada',
  'INTA/industria': 'INTA / industria'
};

// Siglas y nombres propios que no se pasan a minúsculas al convertir el rol
const SIGLAS = ['ISR', 'ASW', 'ASuW', 'SAR', 'CSAR', 'LAMPS', 'OTAN', 'UAV', 'Marruecos', 'España', 'Canarias'];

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
      if (sub.includes('bombard')) return 'bombardero';
      if (sub.includes('ataque')) return 'ataque';
      return 'caza';
    case 'Helicópteros':
      if (sub.includes('ataque')) return 'heliataque';
      if (sub.includes('embarcado') || sub.includes('asw')) return 'heliembarcado';
      if (sub.includes('enseñanza')) return 'heliescuela';
      if (sub.includes('autoridades') || sub.includes('vip')) return 'helivip';
      return 'helisar';
    case 'Drones/UAV': return 'uav';
    case 'Enseñanza': return 'entrenamiento';
    case 'Globos y dirigibles': return 'dirigible';
    case 'Vigilancia e inteligencia':
      if (sub.includes('reconoc')) return 'reconocimiento';
      return 'patrulla';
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
  'subida_a_5.000_m': 'Subida a 5.000 m'
};
function etiqueta(k) {
  if (ETIQUETAS[k]) return ETIQUETAS[k];
  if (!k.includes('_')) return k.charAt(0).toUpperCase() + k.slice(1);
  const s = k.replace(/_/g, ' ');
  return s.charAt(0).toUpperCase() + s.slice(1);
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
  const d = f.designacion_espanola;
  if (!d || /no confirmada/i.test(d) || f.nombre.includes(d)) return f.nombre;
  return /^\d+$/.test(d) ? `${f.nombre} (código ${d})` : `${f.nombre} (${d})`;
}

function convertir(f) {
  const aj = AJUSTES[f.id] || {};
  const id = aj.siteId || f.id.toLowerCase();
  const servicio = cifra(f.en_servicio_2026_12);
  const pedido = cifra(f.en_pedido_2026_12);
  const recibidos = cifra(f.total_recibidos);
  const b = aj.badge || badge(f);
  const anos = f.anos_servicio_espana || null;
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
    status: aj.status || (b === 'historic' ? `${estadoCorto(f)}${anos ? ` (${anos.replace(/\s*\(.*\)\s*$/, '')})` : ''}` : estadoCorto(f)),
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
        .map(([k, v]) => [etiqueta(k), v])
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
  return ficha;
}

const fichas = JSON.parse(fs.readFileSync(entrada, 'utf8')).map(convertir);

const ids = new Set();
for (const f of fichas) {
  if (ids.has(f.id)) throw new Error(`id repetido: ${f.id}`);
  ids.add(f.id);
}

const cabecera = `/**
 * FICHAS AMPLIADAS (plantilla v0.1) — ARCHIVO GENERADO, NO EDITAR A MANO.
 *
 * Origen: ${entrada.replace(/\\/g, '/')}
 * Regenerar con: node tools/importar-fichas.js ${entrada.replace(/\\/g, '/')}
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
console.log(`${fichas.length} fichas → ${path.relative(process.cwd(), salida)}`);
for (const f of fichas) console.log(`  ${f.indexId}  ${f.id.padEnd(13)} ${f.type.padEnd(14)} ${f.badge.padEnd(8)} ${f.name}`);
