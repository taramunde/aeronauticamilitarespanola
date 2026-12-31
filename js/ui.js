// Renderizado de interfaz: barra de décadas, tarjetas, tabla, línea temporal y fichas (incluyendo variantes y subvariantes)
window.AERO_UI = (function () {
  const BRANCH_LABELS = {
    EA: "Ejército del Aire",
    ARMADA: "Armada / FLOAN",
    ET: "Tierra / FAMET",
    GC: "Guardia Civil / SAER",
    PIONEROS: "Pioneros 1911–39"
  };

  const STATUS_LABELS = {
    activo: "EN SERVICIO",
    retirado: "RETIRADO",
    futuro: "FUTURO / EN CURSO",
    evaluado: "EVALUADO · NO ESCOGIDO"
  };

  function branchClass(rama) {
    return "pill-" + String(rama || "ea").toLowerCase();
  }

  function statusClass(estado) {
    return "pill-" + String(estado || "retirado").toLowerCase();
  }

  function renderDecadesBar(container, decades, scopedAircraft, activeDecade, onSelect) {
    const counts = {};
    scopedAircraft.forEach((a) => {
      counts[a.decada] = (counts[a.decada] || 0) + 1;
    });

    const allPill = `
      <button class="decade-pill ${activeDecade === "ALL" ? "active" : ""}" data-decade="ALL">
        Todas <span class="pill-count">${scopedAircraft.length}</span>
      </button>`;

    const pills = decades
      .map(
        (d) => `
        <button class="decade-pill ${activeDecade === d.id ? "active" : ""}" data-decade="${d.id}">
          ${d.label} <span class="pill-count">${counts[d.id] || 0}</span>
        </button>`
      )
      .join("");

    container.innerHTML = allPill + pills;
    container.querySelectorAll("[data-decade]").forEach((btn) => {
      btn.onclick = () => onSelect(btn.dataset.decade);
    });
  }

  function renderDecadeContext(container, decades, activeDecade) {
    if (activeDecade === "ALL") {
      container.classList.add("hidden");
      return;
    }
    const d = decades.find((x) => x.id === activeDecade);
    if (!d) {
      container.classList.add("hidden");
      return;
    }
    container.innerHTML = `<h2>${d.titulo}</h2><p>${d.resumen}</p>`;
    container.classList.remove("hidden");
  }

  function renderStats(container, filtered) {
    const baseCount = filtered.filter((a) => !a.isVariant).length;
    const varCount = filtered.filter((a) => a.isVariant).length;
    const activos = filtered.filter((a) => a.estado === "activo").length;
    const helis = filtered.filter((a) => a.categoria === "helicoptero").length;
    const evaluados = filtered.filter((a) => a.estado === "evaluado").length;
    container.innerHTML = `
      <span>Fichas mostradas: <strong>${filtered.length}</strong> (${baseCount} modelos base + ${varCount} variantes/subvariantes)</span>
      <span>En servicio: <strong>${activos}</strong></span>
      <span>Helicópteros: <strong>${helis}</strong></span>
      <span>Evaluadas / No escogidas: <strong>${evaluados}</strong></span>
    `;
  }

  function renderResults(container, filtered, viewMode, globalMediaMode, compareIds, aircraftById, callbacks) {
    if (!filtered.length) {
      container.innerHTML = `<div class="empty-state">No se han encontrado aeronaves o variantes con los filtros actuales. Prueba a ampliar la búsqueda o reiniciar los filtros.</div>`;
      return;
    }

    if (viewMode === "table") {
      renderTableView(container, filtered, callbacks);
      return;
    }
    if (viewMode === "timeline") {
      renderTimelineView(container, filtered, callbacks);
      return;
    }

    container.innerHTML = `
      <div class="cards-grid">
        ${filtered
          .map((a) => {
            const isEval = a.estado === "evaluado";
            const inCompare = compareIds.includes(a.id);
            const blueprintSvg = window.AERO_BLUEPRINTS.render(a.blueprint, a.nombre, isEval);
            const lazyAttr = globalMediaMode === "photo" ? `data-lazy-photo="${a.id}"` : "";
            const variantCount = !a.isVariant && a.childVariantIds ? a.childVariantIds.length : 0;
            return `
              <article class="card ${isEval ? "is-evaluated" : ""} ${a.isVariant ? "is-variant" : ""}" data-open-id="${a.id}">
                <div class="card-media" ${lazyAttr}>
                  ${blueprintSvg}
                  <div class="card-top-badges">
                    <span class="pill ${branchClass(a.rama)}">${BRANCH_LABELS[a.rama] || a.rama}</span>
                    <span class="pill ${a.isVariant ? "pill-variant" : statusClass(a.estado)}">
                      ${a.isVariant ? "VARIANTE / SUBVARIANTE" : STATUS_LABELS[a.estado] || a.estado}
                    </span>
                  </div>
                  <span class="media-tag">${globalMediaMode === "photo" ? "CARGANDO FOTO / SVG" : "BLUEPRINT SVG"}</span>
                </div>
                <div class="card-body">
                  <div class="card-code-row">
                    <span>${a.designacion}</span>
                    <span>${a.anioInicio}${a.anioFin ? "–" + a.anioFin : ""}</span>
                  </div>
                  <h3 class="card-title">${a.nombre}</h3>
                  <div class="card-maker">${a.fabricante} · ${a.unidades}</div>
                  <p class="card-vinculacion">${a.vinculacion}</p>
                  <div class="card-specs-mini">
                    <div class="mini-spec"><span>Vel. máx.</span><strong>${a.specs.prestaciones.velMax.split(" ")[0]} km/h</strong></div>
                    <div class="mini-spec"><span>Alcance</span><strong>${a.specs.prestaciones.alcance.split(" (")[0]}</strong></div>
                    <div class="mini-spec"><span>Techo</span><strong>${a.specs.prestaciones.techo}</strong></div>
                  </div>
                </div>
                <div class="card-footer">
                  <span class="mono" style="font-size:0.72rem;color:#94a3b8;">
                    ${a.isVariant ? "FICHA VARIANTE" : `${a.categoria.toUpperCase()} · ${variantCount} var.`}
                  </span>
                  <button class="btn btn-sm ${inCompare ? "btn-accent" : "btn-ghost"}" data-compare-id="${a.id}">
                    ${inCompare ? "✓ En comparador" : "⚖️ Comparar"}
                  </button>
                </div>
              </article>
            `;
          })
          .join("")}
      </div>
    `;

    bindResultEvents(container, callbacks);
    if (globalMediaMode === "photo") {
      window.AERO_IMAGES.observeCards(container, aircraftById);
    }
  }

  function renderTableView(container, filtered, callbacks) {
    container.innerHTML = `
      <div class="table-wrap">
        <table class="catalog-table">
          <thead>
            <tr>
              <th>Año</th>
              <th>Aeronave / Variante</th>
              <th>Tipo</th>
              <th>Designación</th>
              <th>Rama</th>
              <th>Situación</th>
              <th>Vel. Máx.</th>
            </tr>
          </thead>
          <tbody>
            ${filtered
              .map(
                (a) => `
                <tr data-open-id="${a.id}">
                  <td class="mono">${a.anioInicio}</td>
                  <td><strong>${a.nombre}</strong><br /><span style="color:#94a3b8;font-size:0.74rem;">${a.fabricante}</span></td>
                  <td>${a.isVariant ? '<span class="pill pill-variant">VARIANTE</span>' : '<span class="pill">MODELO BASE</span>'}</td>
                  <td class="mono">${a.designacion}</td>
                  <td><span class="pill ${branchClass(a.rama)}">${BRANCH_LABELS[a.rama] || a.rama}</span></td>
                  <td><span class="pill ${statusClass(a.estado)}">${STATUS_LABELS[a.estado] || a.estado}</span></td>
                  <td class="mono">${a.specs.prestaciones.velMax}</td>
                </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>
    `;
    bindResultEvents(container, callbacks);
  }

  function renderTimelineView(container, filtered, callbacks) {
    const groups = new Map();
    filtered.forEach((a) => {
      if (!groups.has(a.decada)) groups.set(a.decada, []);
      groups.get(a.decada).push(a);
    });

    const sortedKeys = Array.from(groups.keys()).sort();
    container.innerHTML = `
      <div class="timeline-list">
        ${sortedKeys
          .map((dec) => {
            const list = groups.get(dec);
            return `
              <div class="timeline-decade-block">
                <div class="timeline-decade-header">Década ${dec} (${list.length} fichas)</div>
                <div class="timeline-items">
                  ${list
                    .map(
                      (a) => `
                      <div class="timeline-item ${a.estado === "evaluado" ? "is-evaluated" : ""}" data-open-id="${a.id}">
                        <div style="display:flex;justify-content:space-between;gap:0.4rem;margin-bottom:0.25rem;">
                          <span class="mono" style="color:#38bdf8;font-size:0.76rem;">${a.anioInicio} · ${a.designacion}</span>
                          <span class="pill ${a.isVariant ? "pill-variant" : statusClass(a.estado)}">
                            ${a.isVariant ? "VARIANTE" : a.estado === "evaluado" ? "EVALUADO" : a.rama}
                          </span>
                        </div>
                        <strong>${a.nombre}</strong>
                        <p style="font-size:0.78rem;color:#94a3b8;margin-top:0.25rem;">${a.vinculacion.slice(0, 115)}…</p>
                      </div>`
                    )
                    .join("")}
                </div>
              </div>
            `;
          })
          .join("")}
      </div>
    `;
    bindResultEvents(container, callbacks);
  }

  function bindResultEvents(container, callbacks) {
    container.querySelectorAll("[data-compare-id]").forEach((btn) => {
      btn.onclick = (e) => {
        e.stopPropagation();
        callbacks.onToggleCompare(btn.dataset.compareId);
      };
    });
    container.querySelectorAll("[data-open-id]").forEach((el) => {
      el.onclick = () => callbacks.onOpenDetail(el.dataset.openId);
    });
  }

  function renderModalTab(container, ac, tab, aircraftById, onOpenDetail) {
    if (tab === "overview") {
      container.innerHTML = `
        <div class="spain-box">
          <h3>🇪🇸 Vinculación con España</h3>
          <p>${ac.vinculacion}</p>
        </div>
        <div class="spec-card">
          <h4>Reseña histórica y servicio</h4>
          <p style="font-size:0.88rem;color:#cbd5e1;">${ac.historia}</p>
        </div>
      `;
    } else if (tab === "specs") {
      const d = ac.specs.dimensiones;
      const p = ac.specs.propulsion;
      const pr = ac.specs.prestaciones;
      const op = ac.specs.operacion;
      container.innerHTML = `
        <div class="specs-blocks">
          <div class="spec-card">
            <h4>1. Identificación y Servicio en España</h4>
            <div class="spec-list">
              <div class="spec-row"><span>Tipo de ficha</span><strong>${ac.isVariant ? "Variante / Subvariante" : "Modelo base (Familia)"}</strong></div>
              <div class="spec-row"><span>Designación militar</span><strong>${ac.designacion}</strong></div>
              <div class="spec-row"><span>Rama principal</span><strong>${BRANCH_LABELS[ac.rama] || ac.rama}</strong></div>
              <div class="spec-row"><span>Periodo</span><strong>${ac.anioInicio} – ${ac.anioFin}</strong></div>
              <div class="spec-row"><span>Unidades</span><strong>${ac.unidades}</strong></div>
            </div>
          </div>
          <div class="spec-card">
            <h4>2. Dimensiones y Pesos</h4>
            <div class="spec-list">
              <div class="spec-row"><span>Longitud</span><strong>${d.longitud}</strong></div>
              <div class="spec-row"><span>Envergadura / Rotor</span><strong>${d.envergadura}</strong></div>
              <div class="spec-row"><span>Altura</span><strong>${d.altura}</strong></div>
              <div class="spec-row"><span>Peso en vacío</span><strong>${d.pesoVacio}</strong></div>
              <div class="spec-row"><span>Peso máx. despegue</span><strong>${d.mtow}</strong></div>
            </div>
          </div>
          <div class="spec-card">
            <h4>3. Propulsión</h4>
            <div class="spec-list">
              <div class="spec-row"><span>Planta motriz</span><strong>${p.plantaMotriz}</strong></div>
              <div class="spec-row"><span>Potencia / Empuje</span><strong>${p.potencia}</strong></div>
            </div>
          </div>
          <div class="spec-card">
            <h4>4. Prestaciones</h4>
            <div class="spec-list">
              <div class="spec-row"><span>Velocidad máxima</span><strong>${pr.velMax}</strong></div>
              <div class="spec-row"><span>Velocidad de crucero</span><strong>${pr.crucero}</strong></div>
              <div class="spec-row"><span>Alcance / Autonomía</span><strong>${pr.alcance}</strong></div>
              <div class="spec-row"><span>Techo de servicio</span><strong>${pr.techo}</strong></div>
              <div class="spec-row"><span>Régimen de ascenso</span><strong>${pr.ascenso}</strong></div>
            </div>
          </div>
          <div class="spec-card" style="grid-column: 1 / -1;">
            <h4>5. Tripulación, Armamento y Aviónica</h4>
            <div class="spec-list">
              <div class="spec-row"><span>Tripulación / Capacidad</span><strong>${op.tripulacion}</strong></div>
              <div class="spec-row"><span>Armamento / Carga</span><strong>${op.armamento}</strong></div>
              <div class="spec-row"><span>Aviónica y sensores</span><strong>${op.avionica}</strong></div>
            </div>
          </div>
        </div>
      `;
    } else if (tab === "variants") {
      // Si es modelo base: listar fichas clicables de todas sus variantes/subvariantes
      // Si es variante: mostrar enlace al modelo base + otras variantes hermanas
      const parent = ac.isVariant ? aircraftById.get(ac.parentId) : ac;
      const childIds = (parent && parent.childVariantIds) || [];
      const childCards = childIds
        .map((cid) => aircraftById.get(cid))
        .filter(Boolean)
        .filter((v) => v.id !== ac.id);

      container.innerHTML = `
        <div class="spec-card" style="margin-bottom:0.9rem;">
          <h4>Bases y unidades en España</h4>
          <p style="font-size:0.86rem;color:#e2e8f0;">${ac.bases}</p>
        </div>
        ${
          ac.isVariant && parent
            ? `<div class="spec-card" style="margin-bottom:0.9rem;">
                 <h4>Modelo base de la familia</h4>
                 <div class="variant-card-link" data-jump-id="${parent.id}" style="margin-top:0.5rem;">
                   <div>
                     <div class="vcl-title">${parent.nombre}</div>
                     <div class="vcl-meta">${parent.designacion} · ${parent.anioInicio}–${parent.anioFin}</div>
                   </div>
                   <span class="vcl-cta">Abrir ficha base →</span>
                 </div>
               </div>`
            : ""
        }
        <div class="spec-card">
          <h4>${ac.isVariant ? "Otras variantes y subvariantes de esta familia" : "Fichas individuales de variantes y subvariantes"} (${childCards.length})</h4>
          <div class="variants-list" style="margin-top:0.55rem;">
            ${
              childCards.length
                ? childCards
                    .map(
                      (v) => `
                      <div class="variant-card-link" data-jump-id="${v.id}">
                        <div>
                          <div class="vcl-title">${v.nombre}</div>
                          <div class="vcl-meta">${v.designacion} · ${v.anioInicio}–${v.anioFin} · ${v.unidades}</div>
                        </div>
                        <span class="vcl-cta">Abrir ficha completa →</span>
                      </div>`
                    )
                    .join("")
                : `<div class="variant-item">Esta es la única variante documentada de esta familia.</div>`
            }
          </div>
        </div>
      `;

      container.querySelectorAll("[data-jump-id]").forEach((el) => {
        el.onclick = () => onOpenDetail(el.dataset.jumpId);
      });
    } else if (tab === "evaluation" && ac.evaluacion) {
      container.innerHTML = `
        <div class="eval-dossier">
          <h3>📁 Expediente de Evaluación (No Escogido)</h3>
          <div class="spec-list">
            <div class="spec-row"><span>Concurso / Programa</span><strong>${ac.evaluacion.concurso}</strong></div>
            <div class="spec-row"><span>Modelo ganador</span><strong>${ac.evaluacion.ganador}</strong></div>
          </div>
          <p style="margin-top:0.8rem;font-size:0.88rem;color:#f3e8ff;"><strong>Motivo del descarte:</strong> ${ac.evaluacion.motivo}</p>
        </div>
      `;
    }
  }

  return {
    BRANCH_LABELS,
    STATUS_LABELS,
    branchClass,
    statusClass,
    renderDecadesBar,
    renderDecadeContext,
    renderStats,
    renderResults,
    renderModalTab
  };
})();
