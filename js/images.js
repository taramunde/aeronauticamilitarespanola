// Gestor de imágenes: prioridad Custom (localStorage) -> Local (assets/images) -> Wikipedia API -> Blueprint SVG
window.AERO_IMAGES = (function () {
  const STORAGE_CUSTOM = "aero_esp_custom_images_v1";
  const STORAGE_WIKI_CACHE = "aero_esp_wiki_cache_v1";

  let customImages = loadJson(STORAGE_CUSTOM, {});
  let wikiCache = loadJson(STORAGE_WIKI_CACHE, {});
  const pendingFetches = new Map();

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveCustom() {
    try {
      localStorage.setItem(STORAGE_CUSTOM, JSON.stringify(customImages));
    } catch (e) {
      alert("No se pudo guardar en localStorage (límite de espacio). Prueba con una URL o una imagen más ligera.");
    }
  }

  function saveWikiCache() {
    try {
      localStorage.setItem(STORAGE_WIKI_CACHE, JSON.stringify(wikiCache));
    } catch {}
  }

  function getCustomImage(id) {
    return customImages[id] || null;
  }

  function setCustomImage(id, urlOrData) {
    customImages[id] = urlOrData;
    saveCustom();
  }

  function removeCustomImage(id) {
    delete customImages[id];
    saveCustom();
  }

  function getCustomCount() {
    return Object.keys(customImages).length;
  }

  function exportCustomJson() {
    const blob = new Blob([JSON.stringify(customImages, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "fotos-aeronautica-espana.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  function importCustomJson(file, onDone) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (parsed && typeof parsed === "object") {
          customImages = Object.assign({}, customImages, parsed);
          saveCustom();
          onDone(true, Object.keys(parsed).length);
        } else {
          onDone(false, 0);
        }
      } catch {
        onDone(false, 0);
      }
    };
    reader.readAsText(file);
  }

  function compressImageFile(file, maxWidth = 960, quality = 0.78) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
          const scale = Math.min(1, maxWidth / img.width);
          const canvas = document.createElement("canvas");
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/jpeg", quality));
        };
        img.onerror = reject;
        img.src = ev.target.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  async function fetchWikiThumbnail(title) {
    if (!title) return null;
    if (wikiCache[title] !== undefined) return wikiCache[title];
    if (pendingFetches.has(title)) return pendingFetches.get(title);

    const promise = (async () => {
      const endpoints = [
        `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`,
        `https://es.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`
      ];
      for (const url of endpoints) {
        try {
          const res = await fetch(url);
          if (!res.ok) continue;
          const data = await res.json();
          const src = (data.thumbnail && data.thumbnail.source) || (data.originalimage && data.originalimage.source) || null;
          if (src) {
            wikiCache[title] = src;
            saveWikiCache();
            return src;
          }
        } catch {}
      }
      wikiCache[title] = null;
      saveWikiCache();
      return null;
    })();

    pendingFetches.set(title, promise);
    const result = await promise;
    pendingFetches.delete(title);
    return result;
  }

  async function resolveImage(aircraft) {
    const custom = getCustomImage(aircraft.id);
    if (custom) return { src: custom, source: "PERSONALIZADA" };
    if (aircraft.localImage) return { src: aircraft.localImage, source: "LOCAL" };
    const wiki = await fetchWikiThumbnail(aircraft.wikiTitle);
    if (wiki) return { src: wiki, source: "WIKIPEDIA" };
    return { src: null, source: "BLUEPRINT" };
  }

  // Observador para carga diferida de tarjetas
  let observer = null;
  function observeCards(container, aircraftById) {
    if (observer) observer.disconnect();
    const nodes = container.querySelectorAll("[data-lazy-photo]");
    if (!nodes.length) return;

    const loadNode = async (el) => {
      const id = el.getAttribute("data-lazy-photo");
      const ac = aircraftById.get(id);
      if (!ac) return;
      const resolved = await resolveImage(ac);
      if (resolved.src && el.isConnected) {
        const img = document.createElement("img");
        img.src = resolved.src;
        img.alt = ac.nombre;
        img.loading = "lazy";
        img.onerror = () => {};
        img.onload = () => {
          const svg = el.querySelector("svg.blueprint-svg");
          if (svg) svg.remove();
          el.prepend(img);
          const tag = el.querySelector(".media-tag");
          if (tag) tag.textContent = resolved.source;
        };
      }
    };

    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            observer.unobserve(entry.target);
            loadNode(entry.target);
          }
        });
      }, { rootMargin: "120px" });
      nodes.forEach((n) => observer.observe(n));
    } else {
      nodes.forEach(loadNode);
    }
  }

  return {
    getCustomImage,
    setCustomImage,
    removeCustomImage,
    getCustomCount,
    exportCustomJson,
    importCustomJson,
    compressImageFile,
    resolveImage,
    observeCards
  };
})();
