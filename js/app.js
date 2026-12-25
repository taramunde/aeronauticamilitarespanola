/**
 * Lógica principal de la aplicación
 */

function scrollToSection(id) {
  const section = document.getElementById(id);
  if (section) section.scrollIntoView({ behavior: 'smooth' });
}

/**
 * Marcador para cuando falta la imagen en img/: un SVG generado aquí mismo
 * con el nombre de la aeronave (no depende de ninguna web externa).
 */
function placeholderSrc(name, width, height) {
  const safe = String(name).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    <rect width="100%" height="100%" fill="#1a2436"/>
    <text x="50%" y="50%" fill="#8b9bb4" font-family="sans-serif" font-size="${Math.round(width / 22)}" text-anchor="middle" dominant-baseline="middle">${safe}</text>
  </svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

// Las tarjetas, filtros y menús de la flota están en js/fleet.js

function openModal(id) {
  const aircraft = aircraftData.find(a => a.id === id);
  if (!aircraft) return;

  document.getElementById('modal-name').textContent = aircraft.name;
  document.getElementById('modal-role').textContent = aircraft.role;
  const historic = aircraft.badge === 'historic';
  const prototype = aircraft.estado === 'prototipo';
  document.getElementById('modal-fleet').textContent = historic
    ? `${prototype ? 'Prototipo' : 'Retirado'} (${aircraft.serviceShort || aircraft.service || '—'})`
    : (aircraft.fleet ?? 'Sin cifra oficial');
  document.getElementById('modal-order').textContent = aircraft.onOrder || '—';
  document.getElementById('modal-unit').textContent = aircraft.unit;
  document.getElementById('modal-description').textContent = aircraft.description;
  renderFacts(aircraft);

  const variantNote = document.getElementById('modal-variant-note');
  if (variantNote) {
    variantNote.innerHTML = aircraft.variantNote
      ? `<strong>Nota de variante</strong><p>${escText(aircraft.variantNote)}</p>`
      : '';
  }

  const img = document.getElementById('modal-img');
  img.src = aircraft.image;
  img.alt = aircraft.name;
  img.onerror = function () {
    this.onerror = null;
    this.src = placeholderSrc(aircraft.name, 640, 360);
  };

  // Crédito de la foto principal (campo opcional imageCredit)
  const credit = document.getElementById('modal-img-credit');
  if (credit) credit.textContent = aircraft.imageCredit ? `Foto: ${aircraft.imageCredit}` : '';

  const specsContainer = document.getElementById('modal-specs');
  specsContainer.innerHTML = Object.entries(aircraft.specs || {})
    .map(([key, value]) => `<div><strong>${escText(key)}</strong>${escText(value)}</div>`)
    .join('');

  const specsNote = document.getElementById('modal-specs-note');
  if (specsNote) specsNote.textContent = aircraft.specsNote || '';

  renderVariants(aircraft.variants);
  renderExtra(aircraft);

  const modal = document.getElementById('aircraft-modal');
  modal.classList.add('show');
  modal.scrollTop = 0;
}

const escText = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/**
 * Datos de la ficha ampliada (ejército, fabricante, bases…).
 * Solo aparecen las filas que la aeronave tiene rellenas.
 */
function renderFacts(a) {
  const container = document.getElementById('modal-facts');
  if (!container) return;
  const rows = [
    ['Rama', a.branch],
    ['Operador', a.operator],
    ['Apodo', a.nickname],
    ['Años en España', a.badge === 'historic' && a.service === a.serviceShort ? null : a.service],
    ['Cifra en servicio', a.fleetNote],
    ['Total recibido', a.totalReceivedNote ?? a.totalReceived],
    ['Bases', Array.isArray(a.bases) ? a.bases.join(' · ') : a.bases],
    ['Fabricante', a.maker],
    ['País de origen', a.origin],
    ['Modelo', a.model],
    ['Subvariante', a.subvariant],
    ['Condición', a.condition],
    ['Nº de índice', a.indexId]
  ].filter(([, v]) => v !== null && v !== undefined && v !== '');

  container.innerHTML = rows
    .map(([k, v]) => `<div><dt>${k}</dt><dd>${escText(v)}</dd></div>`)
    .join('');
}

/** Discrepancias y fuentes, plegadas al final de la ficha. */
function renderExtra(a) {
  const container = document.getElementById('modal-extra');
  if (!container) return;
  const disc = Array.isArray(a.discrepancies) ? a.discrepancies : [];
  const src = Array.isArray(a.sources) ? a.sources : [];
  const host = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return u; } };

  container.innerHTML = `
    ${disc.length ? `
    <details class="extra-block">
      <summary>Discrepancias y datos por confirmar <span>${disc.length}</span></summary>
      <ul>${disc.map(d => `<li>${escText(d)}</li>`).join('')}</ul>
    </details>` : ''}
    ${src.length ? `
    <details class="extra-block">
      <summary>Fuentes <span>${src.length}</span></summary>
      <ol>${src.map(u => /^https?:\/\//i.test(u)
        ? `<li><a href="${escText(u)}" target="_blank" rel="noopener noreferrer">${escText(host(u))}</a></li>`
        : `<li>${escText(u)}</li>`).join('')}</ol>
    </details>` : ''}`;
}

/**
 * Variantes de un modelo (campo opcional `variants` de cada aeronave).
 * Cada variante se muestra plegada; al tocarla se ven sus datos.
 */
function renderVariants(variants) {
  const container = document.getElementById('modal-variants');
  if (!container) return;
  if (!Array.isArray(variants) || variants.length === 0) {
    container.innerHTML = '';
    return;
  }

  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rows = [
    ['Ejemplares', 'count'],
    ['Unidades', 'units'],
    ['Motores', 'engine'],
    ['Fuselaje', 'fuselage']
  ];

  container.innerHTML = `
    <h3 class="variants-title">Variantes en España <span>${variants.length}</span></h3>
    ${variants.map(v => `
      <details class="variant">
        <summary>
          <span class="variant-name">${esc(v.name)}</span>
          ${v.designation ? `<span class="variant-desig">${esc(v.designation)}</span>` : ''}
          <span class="variant-meta">${esc(v.branch)}${v.years ? ` · ${esc(v.years)}` : ''}</span>
        </summary>
        <div class="variant-body">
          ${v.image ? `
          <figure class="variant-img">
            <img src="${esc(v.image)}" alt="${esc(v.name)}${v.designation ? ' (' + esc(v.designation) + ')' : ''}" loading="lazy" onerror="this.closest('figure').remove()">
            ${v.imageCredit ? `<figcaption>${esc(v.imageCredit)}</figcaption>` : ''}
          </figure>` : ''}
          <dl>
            ${rows.filter(([, k]) => v[k]).map(([label, k]) => `<div><dt>${label}</dt><dd>${esc(v[k])}</dd></div>`).join('')}
          </dl>
          ${v.desc ? `<p>${esc(v.desc)}</p>` : ''}
        </div>
      </details>
    `).join('')}
  `;
}

function closeModal() {
  document.getElementById('aircraft-modal').classList.remove('show');
}

function animateValue(id, start, end, duration) {
  const obj = document.getElementById(id);
  if (!obj) return;

  const range = end - start;
  let startTime = null;

  function step(timestamp) {
    if (!startTime) startTime = timestamp;
    const progress = Math.min((timestamp - startTime) / duration, 1);
    obj.textContent = Math.floor(progress * range + start);
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

// Datos estáticos
const timelineData = [
  { year: "1792", text: "Primeras experiencias militares con globos aerostáticos en Segovia ante Carlos IV." },
  { year: "1911", text: "Llegada de los primeros aviones Henry Farman a <strong>Cuatro Vientos</strong>. Nacimiento de la aviación militar española." },
  { year: "1913", text: "Creación del <strong>Servicio de Aeronáutica Militar</strong>. Primer bombardeo aéreo organizado de la historia (Marruecos)." },
  { year: "1926", text: "<strong>Plus Ultra</strong>: Ramón Franco realiza el primer gran raid transatlántico a Buenos Aires." },
  { year: "1939", text: "7 de octubre: se crea oficialmente el <strong>Ejército del Aire</strong>." },
  { year: "1953-1992", text: "Acuerdos hispano-estadounidenses. Modernización con F-86, F-104, F-4 y F-18." },
  { year: "2003-2026", text: "Eurofighter, A400M, A330 MRTT, programas Halcón y Hürjet." },
  { year: "2022", text: "El Ejército del Aire pasa a denominarse <strong>Ejército del Aire y del Espacio</strong>." }
];

const basesData = [
  { name: "Torrejón de Ardoz", location: "Madrid · LECM", desc: "Ala 12 (EF-18) · Ala 45 (A330 MRTT) · Cuartel General MACOM" },
  { name: "Zaragoza", location: "Zaragoza · LEZG", desc: "Ala 15 (EF-18) · Ala 31 (A400M)" },
  { name: "Los Llanos", location: "Albacete · LEAB", desc: "Ala 14 (Eurofighter) · TLP" },
  { name: "Morón de la Frontera", location: "Sevilla · LEMO", desc: "Ala 11 (Eurofighter) · Presencia USAF" },
  { name: "Gando", location: "Gran Canaria · GCLP", desc: "Ala 46 · Defensa del archipiélago" },
  { name: "San Javier", location: "Murcia · LELC", desc: "Academia General del Aire · PC-21" },
  { name: "Talavera la Real", location: "Badajoz · LETR", desc: "Ala 23 · Escuela de Caza y Ataque" },
  { name: "Armilla", location: "Granada · LEGA", desc: "Ala 78 · Helicópteros · Patrulla Aspa" }
];

const unitsData = [
  { unit: "Ala 11", base: "Morón", material: "Eurofighter Typhoon", mission: "Defensa aérea / Multirrol" },
  { unit: "Ala 12", base: "Torrejón", material: "EF-18 Hornet", mission: "Multirrol / Defensa aérea" },
  { unit: "Ala 14", base: "Los Llanos", material: "Eurofighter Typhoon", mission: "Caza / TLP" },
  { unit: "Ala 15", base: "Zaragoza", material: "EF-18 Hornet", mission: "Caza y ataque" },
  { unit: "Ala 46", base: "Gando", material: "EF-18 → Eurofighter", mission: "Defensa Canarias" },
  { unit: "Ala 31", base: "Zaragoza", material: "A400M", mission: "Transporte estratégico" },
  { unit: "Ala 45", base: "Torrejón", material: "A330 MRTT", mission: "Reabastecimiento / Transporte" },
  { unit: "Ala 23", base: "Talavera", material: "F-5M", mission: "Entrenamiento de combate" }
];

const newsData = [
  { title: "3er A330 MRTT entregado", date: "20 de octubre de 2026", text: "Airbus entrega en Getafe el tercer y último A330 MRTT. Flota de cisternas completada." },
  { title: "A400M: dos más en 2026", date: "Octubre-diciembre 2026", text: "Ala 31 recibirá dos nuevos A400M (14 → 16). Objetivo final: 20 unidades." },
  { title: "Programa Halcón", date: "45 Eurofighters Tranche 4", text: "20 + 25 aviones nuevos para reemplazar Hornets, especialmente en Canarias." },
  { title: "Hürjet", date: "30 (+15 posibles)", text: "Entrenador turco. Entregas desde 2028. Posible ampliación a 45 unidades." },
  { title: "Ejercicio SDT26", date: "19-30 octubre 2026", text: "Sirio-Dragón-Tormenta 26: el mayor ejercicio del año con todas las alas de caza." },
  { title: "MRTT+ y VIP", date: "2028+", text: "Negociación de 3 A330-800 MRTT+ (2 en configuración VIP) junto con Polonia." }
];

function renderTimeline() {
  const container = document.getElementById('timeline');
  if (!container) return;
  container.innerHTML = timelineData.map(item => `
    <div class="timeline-item">
      <div class="timeline-year">${item.year}</div>
      <p>${item.text}</p>
    </div>
  `).join('');
}

function renderBases() {
  const container = document.getElementById('bases-grid');
  if (!container) return;
  container.innerHTML = basesData.map(b => `
    <div class="card base-card">
      <h3>${b.name}</h3>
      <div class="base-location">${b.location}</div>
      <p>${b.desc}</p>
    </div>
  `).join('');
}

function renderUnits() {
  const tbody = document.getElementById('units-table');
  if (!tbody) return;
  tbody.innerHTML = unitsData.map(u => `
    <tr>
      <td data-l="Unidad"><strong>${u.unit}</strong></td>
      <td data-l="Base">${u.base}</td>
      <td data-l="Material">${u.material}</td>
      <td data-l="Misión">${u.mission}</td>
    </tr>
  `).join('');
}

function renderNews() {
  const container = document.getElementById('news-grid');
  if (!container) return;
  container.innerHTML = newsData.map(n => `
    <div class="card">
      <h3>${n.title}</h3>
      <p class="date">${n.date}</p>
      <p>${n.text}</p>
    </div>
  `).join('');
}

// ========== INICIALIZACIÓN ==========
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initFleet();

  // Modal
  const closeBtn = document.querySelector('.modal-close');
  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  const modal = document.getElementById('aircraft-modal');
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target.id === 'aircraft-modal') closeModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  renderTimeline();
  renderBases();
  renderUnits();
  renderNews();

  // Contadores: solo la flota actual del Ejército del Aire y del Espacio
  // (sin históricas ni aeronaves de Tierra o de la Armada)
  if (typeof aircraftData !== 'undefined') {
    const current = aircraftData.filter(a => a.badge !== 'historic' && (!a.branch || a.branch === 'Aire'));
    const combatTypes = fleetCategories.find(c => c.id === 'combate').types.map(t => t.id);
    const combat = current
      .filter(a => combatTypes.includes(a.type))
      .reduce((sum, a) => sum + (a.fleet || 0), 0);
    const total = current.reduce((sum, a) => sum + (a.fleet || 0), 0);

    animateValue('stat-combat', 0, combat, 1600);
    animateValue('stat-total', 0, total, 1800);
  }
});
