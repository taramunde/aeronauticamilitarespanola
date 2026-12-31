// Motor de Fichas Independientes para TODAS las Variantes y Subvariantes
// Convierte cada variante/subvariante en una ficha completa navegable, buscable y comparable,
// aplicando datos técnicos diferenciados específicos cuando existen en VARIANT_OVERRIDES.
(function () {
  window.AERO_DATA = window.AERO_DATA || {};
  const baseList = window.AERO_DATA.AERONAVES || [];

  // Datos técnicos específicos por clave "<parentId>--v<indice1>"
  const VARIANT_OVERRIDES = {
    "ef18-hornet--v2": {
      nombre: "McDonnell Douglas F/A-18A CX Hornet (Canarias)",
      designacion: "C.15A (CX)",
      anioInicio: 1995,
      anioFin: 2028,
      unidades: "24 uds. (ex-US Navy)",
      bases: "Base Aérea de Gando (Ala 46, Gran Canaria)",
      estado: "activo",
      vinculacion: "Adquiridos en 1995 bajo el Programa CX para reforzar la defensa aérea del archipiélago canario en el Ala 46 de Gando; serán relevados por los nuevos Eurofighter Halcón I."
    },
    "ef18-hornet--v3": {
      nombre: "Boeing / Airbus EF-18M Hornet (MLU C.15M)",
      designacion: "C.15M / CE.15M",
      anioInicio: 2004,
      anioFin: 2035,
      unidades: "65 uds. modernizadas",
      bases: "Zaragoza (Ala 15) y Torrejón de Ardoz (Ala 12)",
      estado: "activo",
      vinculacion: "Modernización de media vida (MLU) diseñada y ejecutada íntegramente en España (CLAEX y Airbus Getafe) con ordenador táctico nacional TPAC, Link 16, casco JHMCS, misiles IRIS-T y misil de crucero Taurus KEPD 350."
    },
    "eurofighter--v3": {
      nombre: "Eurofighter Typhoon Tranche 4+ (Halcón I y II)",
      designacion: "C.16 Halcón",
      anioInicio: 2026,
      anioFin: 2060,
      unidades: "45 uds. contratadas (20 Halcón I + 25 Halcón II)",
      bases: "Gando (Ala 46), Morón (Ala 11), Albacete (Ala 14)",
      estado: "futuro",
      vinculacion: "Versión más avanzada del Typhoon contratada por España en 2022 y 2024 con radar de barrido electrónico activo AESA ECRS Mk1, cabina modernizada y mayor vida estructural para relevar a los EF-18.",
      specsPatch: {
        operacion: {
          avionica: "Radar AESA ECRS Mk1, nueva suite guerra electrónica DASS, casco Striker II y arquitectura digital avanzada"
        }
      }
    },
    "sh3d-sea-king--v2": {
      nombre: "Sikorsky SH-3D AEW Sea King ('Paquetera')",
      designacion: "HS.9 AEW",
      anioInicio: 1987,
      anioFin: 2018,
      unidades: "3 uds. convertidas",
      bases: "Base Naval de Rota (5.ª Escuadrilla), Portaaviones Príncipe de Asturias",
      estado: "retirado",
      vinculacion: "Pionera versión de Alerta Temprana Aerotransportada (AEW) equipada con el radar británico Thorn EMI Searchwater en radomo lateral retráctil, protegiendo al Grupo de Combate de la Armada.",
      specsPatch: {
        operacion: {
          armamento: "Desarmado (plataforma de vigilancia radar aérea y marítima)",
          avionica: "Radar de alerta temprana Thorn EMI Searchwater AEW con alcance superior a 180 km"
        }
      }
    },
    "sh60b-seahawk--v2": {
      nombre: "Sikorsky SH-60F Oceanhawk (Transporte Táctico)",
      designacion: "HS.23F",
      anioInicio: 2017,
      anioFin: 2035,
      unidades: "8 uds. (ex-US Navy)",
      bases: "Base Naval de Rota (5.ª Escuadrilla)",
      estado: "activo",
      vinculacion: "Adquiridos para relevar a los veteranos SH-3D en la 5.ª Escuadrilla en misiones de transporte táctico anfibio, operaciones especiales (FGNE) y apoyo desde el LHD Juan Carlos I.",
      specsPatch: {
        operacion: {
          tripulacion: "3–4 + hasta 8 infantes de marina / comandos",
          armamento: "Ametralladoras laterales M60D / M240 / M3M 12,7 mm"
        }
      }
    },
    "ab212-gatos--v2": {
      nombre: "Agusta-Bell AB 212+ PEVM (Transferidos a FAMET)",
      designacion: "HU.18+ (PEVM)",
      anioInicio: 2015,
      anioFin: 2032,
      unidades: "7 uds. modernizadas",
      bases: "BHELMA VI (Los Rodeos, Tenerife) — ex 3.ª Escuadrilla Armada",
      rama: "ET",
      estado: "activo",
      vinculacion: "Sometidos al Programa de Extensión de Vida Media (PEVM) con cabina digital de 4 pantallas, FLIR, radar y autoprotección; en julio de 2024 la Armada los transfirió al Ejército de Tierra para reforzar Canarias."
    },
    "nh90--v2": {
      nombre: "NHIndustries NH90 STD2/3 'Lobo' (SAR / PR Ejército del Aire)",
      designacion: "HD.29 Lobo",
      anioInicio: 2020,
      anioFin: 2055,
      unidades: "12 uds. (Fases I y II)",
      bases: "Base Aérea de Cuatro Vientos (Ala 48 / 803 Escuadrón)",
      rama: "EA",
      estado: "activo",
      vinculacion: "Versión especializada del Ejército del Aire para Recuperación de Personal (PR), rescate en combate (CSAR) y operaciones aéreas especiales (SAO), equipada con grúa doble, FLIR y tanques auxiliares."
    },
    "nh90--v3": {
      nombre: "NHIndustries NH90 MSPT (Transporte Anfibio Armada)",
      designacion: "HS.29 MSPT",
      anioInicio: 2025,
      anioFin: 2055,
      unidades: "7 uds. (Fase II)",
      bases: "Base Naval de Rota (14.ª Escuadrilla)",
      rama: "ARMADA",
      estado: "futuro",
      vinculacion: "Versión navalizada española (Maritime Spanish Tactical Transport) con plegado automático de palas y cola, tren reforzado para cubierta y protección anticorrosión para la nueva 14.ª Escuadrilla."
    },
    "ha200-saeta--v2": {
      nombre: "Hispano Aviación HA-220 Super Saeta",
      designacion: "C.10B",
      anioInicio: 1971,
      anioFin: 1981,
      unidades: "25 uds.",
      bases: "Morón (Esc. 214), Gando, El Aaiún (Sáhara)",
      estado: "retirado",
      vinculacion: "Versión monoplaza de ataque al suelo desarrollada específicamente para el Ejército del Aire, equipada con motores Marboré VI más potentes, depósitos autosellantes y amplio armamento de cohetes y bombas.",
      specsPatch: {
        operacion: {
          tripulacion: "1 (cabina trasera convertida en depósito de combustible)"
        }
      }
    },
    "sf5-freedom-fighter--v4": {
      nombre: "CASA / Northrop F-5M Freedom Fighter (Modernizado)",
      designacion: "AE.9M",
      anioInicio: 2002,
      anioFin: 2028,
      unidades: "19 uds. modernizadas",
      bases: "Base Aérea de Talavera la Real (Ala 23)",
      estado: "activo",
      vinculacion: "Profunda modernización estructural y de aviónica (cabina digital, HUD, pantallas multifunción y radar virtual) que permite formar a los pilotos de caza españoles hasta la llegada del TAI Hürjet."
    },
    "mirage-f1--v4": {
      nombre: "Dassault Mirage F1M (Modernizado España)",
      designacion: "C.14C / CE.14C",
      anioInicio: 1998,
      anioFin: 2013,
      unidades: "53 uds. modernizadas",
      bases: "Base Aérea de Los Llanos (Ala 14, Albacete)",
      estado: "retirado",
      vinculacion: "Modernización líder en su clase que dotó a los Mirage F1 españoles de HUD Sextant, navegación inercial láser/GPS, pantalla multifunción, alertador Indra ALR-300 y capacidad de ataque de precisión."
    },
    "b707-ea--v3": {
      nombre: "Boeing TM.17 'Programa Santiago' (Reina del Espectro)",
      designacion: "TM.17-4",
      anioInicio: 1998,
      anioFin: 2016,
      unidades: "1 ud. estratégica",
      bases: "Base Aérea de Torrejón (47 Grupo Mixto)",
      estado: "retirado",
      vinculacion: "Plataforma estratégica de inteligencia electrónica (ELINT/COMINT/SIGINT) desarrollada por Indra e IAI bajo el secreto Programa Santiago; fue el activo de guerra electrónica más capaz de las Fuerzas Armadas españolas."
    },
    "ch47-chinook--v3": {
      nombre: "Boeing CH-47F Foxtrot Chinook (FAMET)",
      designacion: "HT.17F",
      anioInicio: 2022,
      anioFin: 2050,
      unidades: "18 uds. (17 modernizados + 1 nuevo)",
      bases: "Colmenar Viejo (BHELTRA V, Madrid)",
      estado: "activo",
      vinculacion: "Última generación del Chinook en España con fuselaje monolítico de aluminio fresado, cabina digital CAAS, piloto automático DAFCS y plena interoperabilidad OTAN."
    },
    "cn235--v2": {
      nombre: "Airbus CN-235 VIGMA (Vigilancia Marítima y SAR)",
      designacion: "D.4",
      anioInicio: 2008,
      anioFin: 2035,
      unidades: "8 uds.",
      bases: "Getafe (803 Esc.), Son San Juan (801 Esc.), Gando (802 Esc.)",
      categoria: "patrulla",
      estado: "activo",
      vinculacion: "Conversión de 8 CN-235 de transporte en aviones de vigilancia marítima y salvamento (VIGMA) equipados con el sistema táctico FITS, radar de búsqueda y torreta FLIR."
    },
    "cn235--v3": {
      nombre: "Airbus CN-235-300 MPA Guardia Civil",
      designacion: "T.19 / SAER GC",
      anioInicio: 2008,
      anioFin: 2035,
      unidades: "2 uds.",
      bases: "Torrejón de Ardoz / despliegues Canarias y Mediterráneo (SAER)",
      rama: "GC",
      categoria: "patrulla",
      estado: "activo",
      vinculacion: "Aeronaves de ala fija de largo alcance del Servicio Aéreo de la Guardia Civil para patrulla fronteriza europea (Frontex), lucha contra el narcotráfico y salvamento marítimo."
    },
    "h135--v2": {
      nombre: "Airbus H135 P3H 'Nival' (Armada Española)",
      designacion: "HE.26 / 12.ª Escuadrilla",
      anioInicio: 2023,
      anioFin: 2050,
      unidades: "7 uds.",
      bases: "Base Naval de Rota (12.ª Escuadrilla)",
      rama: "ARMADA",
      estado: "activo",
      vinculacion: "Relevo oficial de los veteranos Hughes 500 de la Armada, inaugurando la nueva 12.ª Escuadrilla 'Nival' con capacidad de embarque en buques BAM y entrenamiento avanzado con cabina Helionix."
    }
  };

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function extractVariantTitle(rawLabel, parent) {
    const clean = String(rawLabel || "").trim();
    // Si ya contiene el nombre corto del modelo o código, usarlo limpio
    const parenIdx = clean.indexOf("(");
    const mainPart = parenIdx > 0 ? clean.slice(0, parenIdx).trim() : clean;
    const notePart = parenIdx > 0 ? clean.slice(parenIdx + 1, clean.lastIndexOf(")") > parenIdx ? clean.lastIndexOf(")") : clean.length).trim() : "";
    return { mainPart, notePart, clean };
  }

  const generatedVariants = [];

  baseList.forEach((parent) => {
    parent.isVariant = false;
    parent.parentId = null;
    parent.childVariantIds = [];

    const variantsArr = Array.isArray(parent.variantes) ? parent.variantes : [];
    variantsArr.forEach((rawLabel, idx) => {
      const varId = `${parent.id}--v${idx + 1}`;
      parent.childVariantIds.push(varId);

      const { mainPart, notePart, clean } = extractVariantTitle(rawLabel, parent);
      const ov = VARIANT_OVERRIDES[varId] || {};

      const specs = deepClone(parent.specs);
      if (ov.specsPatch) {
        Object.keys(ov.specsPatch).forEach((sec) => {
          specs[sec] = Object.assign({}, specs[sec], ov.specsPatch[sec]);
        });
      }

      const variantRecord = {
        id: varId,
        isVariant: true,
        parentId: parent.id,
        parentNombre: parent.nombre,
        variantIndex: idx + 1,
        nombre: ov.nombre || `${mainPart} [${parent.nombre.split("(")[0].trim()}]`,
        fabricante: ov.fabricante || parent.fabricante,
        designacion: ov.designacion || `${parent.designacion} · ${mainPart.slice(0, 18)}`,
        decada: ov.decada || parent.decada,
        anioInicio: ov.anioInicio || parent.anioInicio,
        anioFin: ov.anioFin || parent.anioFin,
        rama: ov.rama || parent.rama,
        estado: ov.estado || parent.estado,
        categoria: ov.categoria || parent.categoria,
        unidades: ov.unidades || `Subvariante de ${parent.unidades}`,
        bases: ov.bases || parent.bases,
        wikiTitle: ov.wikiTitle || parent.wikiTitle,
        localImage: ov.localImage || parent.localImage || "",
        blueprint: ov.blueprint || parent.blueprint,
        vinculacion:
          ov.vinculacion ||
          `Variante / subvariante específica (${clean}) perteneciente a la familia ${parent.nombre}. ${parent.vinculacion}`,
        historia:
          ov.historia ||
          `Configuración diferenciada dentro del historial español del ${parent.nombre}${notePart ? " enfocada en: " + notePart : ""}. ${parent.historia}`,
        variantes: [clean],
        specs
      };

      if (parent.evaluacion) {
        variantRecord.evaluacion = deepClone(parent.evaluacion);
      }

      generatedVariants.push(variantRecord);
    });
  });

  window.AERO_DATA.BASE_COUNT = baseList.length;
  window.AERO_DATA.VARIANT_COUNT = generatedVariants.length;
  window.AERO_DATA.AERONAVES = baseList.concat(generatedVariants);
})();
