// Punto de entrada: estado global, filtros combinables (incluyendo variantes/subvariantes), búsqueda y eventos
(function () {
  const DECADAS = window.AERO_DATA.DECADAS || [];
  const CONCURSOS = window.AERO_DATA.CONCURSOS || [];
  const AERONAVES = window.AERO_DATA.AERONAVES || [];
  const aircraftById = new Map(AERONAVES.map((a) => [a.id, a]));

  const state = {
    decade: "ALL",
    scope: "all", // "all" | "base" | "variants"
    search: "",
    branch: "ALL",
    status: "ALL",
    category: "ALL",
    sortBy: "yearAsc",
    viewMode: "cards",
    globalMediaMode: "photo",
    activeModalId: null,
    activeModalTab: "overview",
    modalMediaMode: "photo",
    pendingImageData: null
  };

  const el = {
    decadesBar: document.getElementById("decadesBar"),
    decadeContext: document.getElementById("decadeContext"),
    searchInput: document.getElementById("searchInput"),
    btnClearSearch: document.getElementById("btnClearSearch"),
    filterScope: document.getElementById("filterScope"),
    filterBranch: document.getElementById("filterBranch"),
    filterStatus: document.getElementById("filterStatus"),
    filterCategory: document.getElementById("filterCategory"),
    sortBy: document.getElementById("sortBy"),
    btnResetFilters: document.getElementById("btnResetFilters"),
    statsBar: document.getElementById("statsBar"),
    resultsArea: document.getElementById("resultsArea"),
    btnToggleMediaMode: document.getElementById("btnToggleMediaMode"),
    globalMediaLabel: document.getElementById("globalMediaLabel"),
    btnOpenComparator: document.getElementById("btnOpenComparator"),
    compareBadge: document.getElementById("compareBadge"),
    btnPhotosJson: document.getElementById("btnPhotosJson"),

    detailModal: document.getElementById("detailModal"),
    modalParentBar: document.getElementById("modalParentBar"),
    modalBadges: document.getElementById("modalBadges"),
    modalTitle: document.getElementById("modalTitle"),
    modalSubtitle: document.getElementById("modalSubtitle"),
    modalVisual: document.getElementById("modalVisual"),
    btnModalShowPhoto: document.getElementById("btnModalShowPhoto"),
    btnModalShowBlueprint: document.getElementById("btnModalShowBlueprint"),
    btnCustomImage: document.getElementById("btnCustomImage"),
    btnModalCompare: document.getElementById("btnModalCompare"),
    tabEvaluationBtn: document.getElementById("tabEvaluationBtn"),
    tabContent: document.getElementById("tabContent"),

    comparatorModal: document.getElementById("comparatorModal"),
    contestPresets: document.getElementById("contestPresets"),
    compareAddSelect: document.getElementById("compareAddSelect"),
    btnCompareAdd: document.getElementById("btnCompareAdd"),
    btnCompareClear: document.getElementById("btnCompareClear"),
    comparatorContent: document.getElementById("comparatorContent"),

    imageModal: document.getElementById("imageModal"),
    imageModalTitle: document.getElementById("imageModalTitle"),
    customImageUrl: document.getElementById("customImageUrl"),
    customImageFile: document.getElementById("customImageFile"),
    customImagePreview: document.getElementById("customImagePreview"),
    btnDeleteCustomImage: document.getElementById("btnDeleteCustomImage"),
    btnSaveCustomImage: document.getElementById("btnSaveCustomImage"),

    jsonModal: document.getElementById("jsonModal"),
    jsonStatsNote: document.getElementById("jsonStatsNote"),
    btnExportImagesJson: document.getElementById("btnExportImagesJson"),
    importImagesJsonInput: document.getElementById("importImagesJsonInput")
  };

  function getScopedPool() {
    if (state.scope === "base") return AERONAVES.filter((a) => !a.isVariant);
    if (state.scope === "variants") return AERONAVES.filter((a) => a.isVariant);
    return AERONAVES;
  }

  function getFiltered() {
    const q = state.search.trim().toLowerCase();
    return getScopedPool()
      .filter((a) => {
        if (state.decade !== "ALL" && a.decada !== state.decade) return false;
        if (state.branch !== "ALL" && a.rama !== state.branch) return false;
        if (state.category !== "ALL" && a.categoria !== state.category) return false;

        if (state.status === "servicio" && a.estado === "evaluado") return false;
        if (["activo", "retirado", "futuro", "evaluado"].includes(state.status) && a.estado !== state.status) {
          return false;
        }

        if (q) {
          const haystack = [
            a.nombre,
            a.parentNombre || "",
            a.fabricante,
            a.designacion,
            a.bases,
            a.vinculacion,
            a.historia,
            (a.variantes || []).join(" "),
            a.evaluacion ? `${a.evaluacion.concurso} ${a.evaluacion.ganador} ${a.evaluacion.motivo}` : ""
          ]
            .join(" ")
            .toLowerCase();
          if (!haystack.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (state.sortBy === "yearAsc") {
          return a.anioInicio - b.anioInicio || Number(a.isVariant) - Number(b.isVariant) || a.nombre.localeCompare(b.nombre);
        }
        if (state.sortBy === "yearDesc") {
          return b.anioInicio - a.anioInicio || Number(a.isVariant) - Number(b.isVariant) || a.nombre.localeCompare(b.nombre);
        }
        if (state.sortBy === "nameAsc") return a.nombre.localeCompare(b.nombre);
        if (state.sortBy === "speedDesc") return (b.specs.prestaciones.velNum || 0) - (a.specs.prestaciones.velNum || 0);
        return 0;
      });
  }

  function renderAll() {
    const scopedPool = getScopedPool();
    const filtered = getFiltered();
    el.compareBadge.textContent = window.AERO_COMPARATOR.getSelected().length;

    window.AERO_UI.renderDecadesBar(el.decadesBar, DECADAS, scopedPool, state.decade, (dec) => {
      state.decade = dec;
      renderAll();
    });
    window.AERO_UI.renderDecadeContext(el.decadeContext, DECADAS, state.decade);
    window.AERO_UI.renderStats(el.statsBar, filtered);
    window.AERO_UI.renderResults(
      el.resultsArea,
      filtered,
      state.viewMode,
      state.globalMediaMode,
      window.AERO_COMPARATOR.getSelected(),
      aircraftById,
      {
        onOpenDetail: openDetailModal,
        onToggleCompare: (id) => {
          window.AERO_COMPARATOR.toggle(id);
          renderAll();
        }
      }
    );
  }

  async function renderModalVisual(ac) {
    const isEval = ac.estado === "evaluado";
    el.btnModalShowPhoto.classList.toggle("active", state.modalMediaMode === "photo");
    el.btnModalShowBlueprint.classList.toggle("active", state.modalMediaMode === "blueprint");

    if (state.modalMediaMode === "blueprint") {
      el.modalVisual.innerHTML = window.AERO_BLUEPRINTS.render(ac.blueprint, ac.nombre, isEval);
      return;
    }

    el.modalVisual.innerHTML = window.AERO_BLUEPRINTS.render(ac.blueprint, ac.nombre, isEval);
    const resolved = await window.AERO_IMAGES.resolveImage(ac);
    if (resolved.src && state.activeModalId === ac.id && state.modalMediaMode === "photo") {
      el.modalVisual.innerHTML = `<img src="${resolved.src}" alt="${ac.nombre}" />`;
    }
  }

  function openDetailModal(id) {
    const ac = aircraftById.get(id);
    if (!ac) return;
    state.activeModalId = id;
    state.activeModalTab = "overview";
    state.modalMediaMode = state.globalMediaMode;

    if (ac.isVariant && ac.parentId && aircraftById.has(ac.parentId)) {
      const parent = aircraftById.get(ac.parentId);
      el.modalParentBar.innerHTML = `
        <span>Ficha de <strong>Variante / Subvariante</strong> de la familia <strong>${parent.nombre}</strong></span>
        <button class="btn btn-ghost btn-sm" id="btnBackToParent">← Volver al modelo base</button>
      `;
      el.modalParentBar.classList.remove("hidden");
      document.getElementById("btnBackToParent").onclick = () => openDetailModal(parent.id);
    } else {
      el.modalParentBar.classList.add("hidden");
    }

    el.modalBadges.innerHTML = `
      ${ac.isVariant ? '<span class="pill pill-variant">VARIANTE / SUBVARIANTE</span>' : '<span class="pill">MODELO BASE</span>'}
      <span class="pill ${window.AERO_UI.branchClass(ac.rama)}">${window.AERO_UI.BRANCH_LABELS[ac.rama] || ac.rama}</span>
      <span class="pill ${window.AERO_UI.statusClass(ac.estado)}">${window.AERO_UI.STATUS_LABELS[ac.estado] || ac.estado}</span>
      <span class="pill mono">${ac.designacion}</span>
    `;
    el.modalTitle.textContent = ac.nombre;
    el.modalSubtitle.textContent = `${ac.fabricante} · ${ac.anioInicio}–${ac.anioFin} · ${ac.unidades}`;

    el.tabEvaluationBtn.classList.toggle("hidden", !ac.evaluacion);
    updateModalCompareBtn(ac.id);
    setActiveTab("overview", ac);
    renderModalVisual(ac);
    el.detailModal.classList.remove("hidden");
  }

  function updateModalCompareBtn(id) {
    const inCompare = window.AERO_COMPARATOR.getSelected().includes(id);
    el.btnModalCompare.textContent = inCompare ? "✓ Quitar del comparador" : "⚖️ Añadir al comparador";
  }

  function setActiveTab(tab, ac) {
    state.activeModalTab = tab;
    document.querySelectorAll(".tab-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.tab === tab);
    });
    window.AERO_UI.renderModalTab(el.tabContent, ac, tab, aircraftById, openDetailModal);
  }

  function openComparatorModal() {
    window.AERO_COMPARATOR.render(
      el.comparatorContent,
      el.contestPresets,
      el.compareAddSelect,
      AERONAVES,
      CONCURSOS,
      () => {
        el.compareBadge.textContent = window.AERO_COMPARATOR.getSelected().length;
        openComparatorModal();
        renderAll();
      }
    );
    el.comparatorModal.classList.remove("hidden");
  }

  function openImageModal() {
    const ac = aircraftById.get(state.activeModalId);
    if (!ac) return;
    state.pendingImageData = null;
    el.imageModalTitle.textContent = `Imagen para ${ac.nombre}`;
    const existing = window.AERO_IMAGES.getCustomImage(ac.id) || "";
    el.customImageUrl.value = existing.startsWith("http") ? existing : "";
    el.customImageFile.value = "";
    if (existing) {
      el.customImagePreview.innerHTML = `<img src="${existing}" alt="Vista previa" />`;
      el.customImagePreview.classList.remove("hidden");
    } else {
      el.customImagePreview.classList.add("hidden");
    }
    el.imageModal.classList.remove("hidden");
  }

  // Eventos búsqueda y filtros
  el.searchInput.addEventListener("input", (e) => {
    state.search = e.target.value;
    el.btnClearSearch.classList.toggle("hidden", !state.search);
    renderAll();
  });

  el.btnClearSearch.addEventListener("click", () => {
    state.search = "";
    el.searchInput.value = "";
    el.btnClearSearch.classList.add("hidden");
    renderAll();
  });

  el.filterScope.addEventListener("change", (e) => { state.scope = e.target.value; renderAll(); });
  el.filterBranch.addEventListener("change", (e) => { state.branch = e.target.value; renderAll(); });
  el.filterStatus.addEventListener("change", (e) => { state.status = e.target.value; renderAll(); });
  el.filterCategory.addEventListener("change", (e) => { state.category = e.target.value; renderAll(); });
  el.sortBy.addEventListener("change", (e) => { state.sortBy = e.target.value; renderAll(); });

  el.btnResetFilters.addEventListener("click", () => {
    state.decade = "ALL";
    state.scope = "all";
    state.search = "";
    state.branch = "ALL";
    state.status = "ALL";
    state.category = "ALL";
    state.sortBy = "yearAsc";
    el.searchInput.value = "";
    el.btnClearSearch.classList.add("hidden");
    el.filterScope.value = "all";
    el.filterBranch.value = "ALL";
    el.filterStatus.value = "ALL";
    el.filterCategory.value = "ALL";
    el.sortBy.value = "yearAsc";
    renderAll();
  });

  document.querySelectorAll(".view-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.viewMode = btn.dataset.view;
      document.querySelectorAll(".view-btn").forEach((b) => b.classList.toggle("active", b === btn));
      renderAll();
    });
  });

  el.btnToggleMediaMode.addEventListener("click", () => {
    state.globalMediaMode = state.globalMediaMode === "photo" ? "blueprint" : "photo";
    el.globalMediaLabel.textContent = state.globalMediaMode === "photo" ? "FOTO REAL" : "BLUEPRINT SVG";
    renderAll();
  });

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const ac = aircraftById.get(state.activeModalId);
      if (ac) setActiveTab(btn.dataset.tab, ac);
    });
  });

  el.btnModalShowPhoto.addEventListener("click", () => {
    const ac = aircraftById.get(state.activeModalId);
    if (ac) { state.modalMediaMode = "photo"; renderModalVisual(ac); }
  });

  el.btnModalShowBlueprint.addEventListener("click", () => {
    const ac = aircraftById.get(state.activeModalId);
    if (ac) { state.modalMediaMode = "blueprint"; renderModalVisual(ac); }
  });

  el.btnModalCompare.addEventListener("click", () => {
    if (!state.activeModalId) return;
    window.AERO_COMPARATOR.toggle(state.activeModalId);
    updateModalCompareBtn(state.activeModalId);
    renderAll();
  });

  el.btnCustomImage.addEventListener("click", openImageModal);

  el.btnOpenComparator.addEventListener("click", openComparatorModal);
  el.btnCompareAdd.addEventListener("click", () => {
    window.AERO_COMPARATOR.add(el.compareAddSelect.value);
    openComparatorModal();
    renderAll();
  });
  el.btnCompareClear.addEventListener("click", () => {
    window.AERO_COMPARATOR.clear();
    openComparatorModal();
    renderAll();
  });

  el.customImageFile.addEventListener("change", async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const dataUrl = await window.AERO_IMAGES.compressImageFile(file);
    state.pendingImageData = dataUrl;
    el.customImageUrl.value = "";
    el.customImagePreview.innerHTML = `<img src="${dataUrl}" alt="Vista previa" />`;
    el.customImagePreview.classList.remove("hidden");
  });

  el.btnSaveCustomImage.addEventListener("click", () => {
    const ac = aircraftById.get(state.activeModalId);
    if (!ac) return;
    const value = state.pendingImageData || el.customImageUrl.value.trim();
    if (!value) {
      alert("Introduce una URL válida o selecciona un archivo de imagen.");
      return;
    }
    window.AERO_IMAGES.setCustomImage(ac.id, value);
    el.imageModal.classList.add("hidden");
    state.modalMediaMode = "photo";
    renderModalVisual(ac);
    renderAll();
  });

  el.btnDeleteCustomImage.addEventListener("click", () => {
    const ac = aircraftById.get(state.activeModalId);
    if (!ac) return;
    window.AERO_IMAGES.removeCustomImage(ac.id);
    el.imageModal.classList.add("hidden");
    renderModalVisual(ac);
    renderAll();
  });

  el.btnPhotosJson.addEventListener("click", () => {
    const count = window.AERO_IMAGES.getCustomCount();
    el.jsonStatsNote.textContent = `Actualmente tienes ${count} imagen(es) personalizada(s) guardada(s) en este navegador.`;
    el.jsonModal.classList.remove("hidden");
  });

  el.btnExportImagesJson.addEventListener("click", () => {
    window.AERO_IMAGES.exportCustomJson();
  });

  el.importImagesJsonInput.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    window.AERO_IMAGES.importCustomJson(file, (ok, count) => {
      if (ok) {
        alert(`Importadas ${count} imagen(es) correctamente.`);
        el.jsonModal.classList.add("hidden");
        renderAll();
      } else {
        alert("El archivo JSON no tiene un formato válido.");
      }
    });
  });

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.dataset.closeModal);
      if (target) target.classList.add("hidden");
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      [el.imageModal, el.jsonModal, el.comparatorModal, el.detailModal].forEach((m) => m.classList.add("hidden"));
    }
  });

  renderAll();
})();
