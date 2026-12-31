// Comparador técnico lado a lado (hasta 3 aeronaves) + concursos históricos
window.AERO_COMPARATOR = (function () {
  let selectedIds = [];

  function getSelected() {
    return selectedIds.slice();
  }

  function toggle(id) {
    const idx = selectedIds.indexOf(id);
    if (idx >= 0) {
      selectedIds.splice(idx, 1);
      return false;
    }
    if (selectedIds.length >= 3) {
      alert("El comparador admite un máximo de 3 aeronaves a la vez.");
      return false;
    }
    selectedIds.push(id);
    return true;
  }

  function add(id) {
    if (!id || selectedIds.includes(id)) return;
    if (selectedIds.length >= 3) {
      alert("Máximo 3 aeronaves en el comparador. Elimina una para añadir otra.");
      return;
    }
    selectedIds.push(id);
  }

  function remove(id) {
    selectedIds = selectedIds.filter((x) => x !== id);
  }

  function clear() {
    selectedIds = [];
  }

  function loadPreset(ids) {
    selectedIds = ids.slice(0, 3);
  }

  function render(container, presetsContainer, selectEl, allAircraft, contests, onUpdate) {
    // Presets de concursos históricos
    presetsContainer.innerHTML = contests
      .map((c) => `<button class="btn btn-ghost btn-sm" data-preset="${c.id}">⚔️ ${c.nombre}</button>`)
      .join("");

    presetsContainer.querySelectorAll("[data-preset]").forEach((btn) => {
      btn.onclick = () => {
        const contest = contests.find((c) => c.id === btn.dataset.preset);
        if (contest) {
          loadPreset(contest.ids);
          onUpdate();
        }
      };
    });

    // Selector para añadir manualmente
    selectEl.innerHTML =
      `<option value="">— Selecciona una aeronave para comparar —</option>` +
      allAircraft
        .slice()
        .sort((a, b) => a.nombre.localeCompare(b.nombre))
        .map((a) => `<option value="${a.id}">${a.nombre} (${a.designacion})</option>`)
        .join("");

    const items = selectedIds
      .map((id) => allAircraft.find((a) => a.id === id))
      .filter(Boolean);

    if (!items.length) {
      container.innerHTML = `<div class="empty-state">Selecciona hasta 3 aeronaves desde las tarjetas o pulsa uno de los <strong>concursos históricos</strong> de arriba.</div>`;
      return;
    }

    const rows = [
      ["Rama / Situación", (a) => `${a.rama} · ${a.estado.toUpperCase()}`],
      ["Designación militar", (a) => a.designacion],
      ["Periodo en España", (a) => a.estado === "evaluado" ? `Evaluado (${a.anioInicio}–${a.anioFin})` : `${a.anioInicio} – ${a.anioFin}`],
      ["Unidades", (a) => a.unidades],
      ["Dimensiones (L × E × A)", (a) => `${a.specs.dimensiones.longitud} × ${a.specs.dimensiones.envergadura} × ${a.specs.dimensiones.altura}`],
      ["Peso vacío / MTOW", (a) => `${a.specs.dimensiones.pesoVacio} / ${a.specs.dimensiones.mtow}`],
      ["Planta motriz", (a) => `${a.specs.propulsion.plantaMotriz} (${a.specs.propulsion.potencia})`],
      ["Velocidad máxima", (a) => a.specs.prestaciones.velMax],
      ["Velocidad de crucero", (a) => a.specs.prestaciones.crucero],
      ["Alcance / Autonomía", (a) => a.specs.prestaciones.alcance],
      ["Techo de servicio", (a) => a.specs.prestaciones.techo],
      ["Régimen de ascenso", (a) => a.specs.prestaciones.ascenso],
      ["Tripulación", (a) => a.specs.operacion.tripulacion],
      ["Armamento / Carga", (a) => a.specs.operacion.armamento],
      ["Aviónica y sensores", (a) => a.specs.operacion.avionica],
      ["Vinculación con España", (a) => a.vinculacion]
    ];

    container.innerHTML = `
      <div class="table-wrap">
        <table class="compare-table">
          <thead>
            <tr>
              <th>Parámetro técnico</th>
              ${items
                .map(
                  (a) => `
                  <th>
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem;">
                      <span>${a.nombre}</span>
                      <button class="btn btn-ghost btn-sm" data-remove-compare="${a.id}" title="Quitar">✕</button>
                    </div>
                  </th>`
                )
                .join("")}
            </tr>
          </thead>
          <tbody>
            ${rows
              .map(
                ([label, fn]) => `
                <tr>
                  <th>${label}</th>
                  ${items.map((a) => `<td>${fn(a)}</td>`).join("")}
                </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>
    `;

    container.querySelectorAll("[data-remove-compare]").forEach((btn) => {
      btn.onclick = () => {
        remove(btn.dataset.removeCompare);
        onUpdate();
      };
    });
  }

  return { getSelected, toggle, add, remove, clear, loadPreset, render };
})();
