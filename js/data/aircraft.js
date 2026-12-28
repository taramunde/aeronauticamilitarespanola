/**
 * Flota del Ejército del Aire y del Espacio (noviembre 2026)
 *
 * Cada ficha describe UNA aeronave concreta. Los datos técnicos (specs)
 * corresponden a la versión indicada en specsNote; no se mezclan cifras
 * de otras variantes del mismo modelo.
 *
 * Imágenes: si falta el archivo se muestra un marcador con el nombre.
 */
const aircraftData = [
  // ===================== CAZA =====================
  {
    id: "eurofighter",
    name: "Eurofighter Typhoon (C.16)",
    role: "Caza multirrol",
    type: "caza",
    fleet: 67,
    onOrder: 45,
    unit: "Ala 11 (Morón), Ala 14 (Los Llanos) y Ala 46 (Gando)",
    status: "En expansión (Halcón)",
    badge: "order",
    image: "img/eurofighter.webp",
    description: "Caza bimotor de ala en delta con planos canard, desarrollado por Alemania, Reino Unido, Italia y España. Es el principal avión de superioridad aérea y ataque del Ejército del Aire, donde entró en servicio en 2003 con la designación C.16. Opera en el Ala 11 de Morón y el Ala 14 de Albacete, y desde junio de 2026 también en el Ala 46 de Gando, que ha recibido sus primeros ejemplares Tranche 3. España ha encargado 45 aviones nuevos Tranche 4 en dos lotes: Halcón I (20 aviones, junio de 2022) y Halcón II (25 aviones, diciembre de 2024). El primero se presentó en junio de 2026 y sustituirán a los EF-18 más antiguos.",
    specsNote: "Datos del C.16 monoplaza. La versión biplaza de entrenamiento se designa CE.16.",
    specs: {
      "Envergadura": "10,95 m",
      "Longitud": "15,96 m",
      "Altura": "5,28 m",
      "Peso vacío": "11.000 kg",
      "Peso máx. despegue": "23.500 kg",
      "Motores": "2 × Eurojet EJ200 (90 kN con poscombustión)",
      "Velocidad máxima": "Mach 2,0",
      "Techo de servicio": "16.765 m",
      "Radio de combate": "1.389 km (ataque hi-lo-hi)",
      "Armamento": "Cañón Mauser BK-27 de 27 mm; 13 puntos de anclaje (IRIS-T, AMRAAM, Meteor, Taurus, GBU-48…)",
      "Tripulación": "1"
    }
  },
  {
    "id": "eurofighterce16",
    "name": "Eurofighter Typhoon biplaza (CE.16)",
    "role": "Biplaza de entrenamiento y combate",
    "type": "caza",
    "branch": "Aire",
    "badge": "active",
    "status": "En servicio",
    "service": "2003-actualidad",
    "serviceShort": "2003-actualidad",
    "unit": "Ala 11 (Morón) y Ala 14 (Los Llanos)",
    "fleet": 13,
    "fleetNote": "13 biplazas en servicio (14 recibidos menos 1 perdido en accidente en 2010); en 2019 el Ejército del Aire tenía 53 C.16 y 13 CE.16",
    "onOrder": 0,
    "totalReceived": 14,
    "description": "Versión biplaza del Eurofighter Typhoon, con el instructor en la cabina trasera. España recibió 14 dentro de sus Tranches 1, 2 y 3, y el primer Eurofighter entregado al Ejército del Aire, en 2003, fue precisamente un biplaza. Se emplea para la conversión y el entrenamiento de los pilotos de C.16 en las alas de Morón y Albacete, sin perder la capacidad de combate. Los biplazas de los programas Halcón I (4) y Halcón II (4), de la Tranche 4, son otra subvariante y no se incluyen aquí.",
    "specsNote": "Misma célula y motores que el C.16 monoplaza; se dan sus dimensiones. El fabricante no publica pesos propios del biplaza.",
    "specs": {
      "Tripulación": "2 (alumno e instructor)",
      "Longitud": "15,96 m",
      "Envergadura": "10,95 m",
      "Altura": "5,28 m",
      "Motores": "2 × Eurojet EJ200 (90 kN con poscombustión)",
      "Velocidad máxima": "Mach 2,0"
    },
    "sources": [
      "https://www.airhistory.net/registration/CE-16-12",
      "https://www.altair.com.pl/wiadomosci/pdf/34727",
      "https://www.defensa.com/espana/firma-programa-halcon-2-dotara-25-aviones-combate-eurofighter",
      "https://www.airbus.com/sites/default/files/2024-12/sp_press_release_halcon2_final.docx.pdf"
    ],
    "image": "img/eurofighterce16.webp"
  },
  {
    "id": "ef18a",
    "name": "McDonnell Douglas EF-18A Hornet (C.15)",
    "role": "Caza polivalente monoplaza",
    "type": "caza",
    "badge": "historic",
    "status": "Modernizado a EF-18A+ y EF-18M",
    "service": "1986–años 90",
    "unit": "Ala 12 (Torrejón) y Ala 15 (Zaragoza)",
    "totalReceived": 60,
    "description": "Versión monoplaza española del F/A-18A, la E por España. El contrato se firmó el 31 de mayo de 1983 por 72 Hornet (60 EF-18A y 12 EF-18B) más 12 opciones que no se ejercieron, y el C.15 entró en servicio el 10 de julio de 1986. En los años noventa estos aviones pasaron al estándar EF-18A+ y, a principios de los 2000, al EF-18M, así que hoy ninguno vuela en su configuración original.",
    "specsNote": "Datos del EF-18A de entrega (configuración F/A-18A).",
    "specs": {
      "Tripulación": "1",
      "Longitud": "17,07 m",
      "Envergadura": "11,43 m (12,31 m con misiles en las puntas)",
      "Altura": "4,66 m",
      "Peso vacío": "10.455 kg",
      "Peso máx. despegue": "25.401 kg",
      "Motores": "2 × General Electric F404-GE-400 (71,2 kN con poscombustión)",
      "Velocidad máxima": "Mach 1,8 (1.915 km/h a 12.190 m)",
      "Techo de servicio": "15.240 m",
      "Radio de combate": "740 km",
      "Armamento": "Cañón M61A1 Vulcan de 20 mm; 9 puntos de anclaje (AIM-7 Sparrow, AIM-9 Sidewinder, HARM, bombas)"
    },
    "sources": [
      "https://es.wikipedia.org/wiki/McDonnell_Douglas_EF-18_Hornet",
      "https://aeronavesmilitaresespanolas.com/f-18-ejercito-del-aire/",
      "https://www.ecured.cu/F/A-18",
      "https://keymilitary.com/article/spanish-stingers"
    ],
    "onOrder": 0,
    "fleet": 0,
    "image": "img/ef18a.webp"
  },
  {
    "id": "ef18b",
    "name": "McDonnell Douglas EF-18B Hornet (CE.15)",
    "role": "Biplaza de entrenamiento y combate",
    "type": "caza",
    "badge": "historic",
    "status": "Modernizado a EF-18B+ y EF-18BM",
    "service": "1986–años 90",
    "unit": "Ala 12 (Torrejón) y Ala 15 (Zaragoza)",
    "totalReceived": 12,
    "description": "Versión biplaza del EF-18, derivada del F/A-18B, con el instructor en la cabina trasera. España recibió 12 dentro del contrato de 72 Hornet. Conserva la capacidad de combate del monoplaza y sirvió para la conversión de los pilotos al Hornet. Igual que los EF-18A, pasó a EF-18B+ en los años noventa y más tarde a EF-18BM.",
    "specsNote": "Datos del EF-18B de entrega (configuración F/A-18B). Misma célula y motores que el EF-18A.",
    "specs": {
      "Tripulación": "2 (alumno e instructor)",
      "Longitud": "17,07 m",
      "Envergadura": "11,43 m (12,31 m con misiles en las puntas)",
      "Altura": "4,66 m",
      "Peso vacío": "10.455 kg",
      "Peso máx. despegue": "25.401 kg",
      "Motores": "2 × General Electric F404-GE-400 (71,2 kN con poscombustión)",
      "Velocidad máxima": "Mach 1,8 (1.915 km/h a 12.190 m)",
      "Techo de servicio": "15.240 m",
      "Radio de combate": "740 km",
      "Armamento": "Cañón M61A1 Vulcan de 20 mm; 9 puntos de anclaje"
    },
    "sources": [
      "https://es.wikipedia.org/wiki/McDonnell_Douglas_EF-18_Hornet",
      "https://aeronavesmilitaresespanolas.com/f-18-ejercito-del-aire/",
      "https://www.ecured.cu/F/A-18",
      "https://keymilitary.com/article/spanish-stingers"
    ],
    "onOrder": 0,
    "fleet": 0,
    "image": "img/ef18b.webp"
  },
  {
    "id": "ef18aplus",
    "name": "McDonnell Douglas EF-18A+ Hornet (C.15)",
    "role": "Caza polivalente monoplaza",
    "type": "caza",
    "badge": "historic",
    "status": "Modernizado después a EF-18M",
    "service": "años 90–años 2000",
    "unit": "Ala 12 (Torrejón) y Ala 15 (Zaragoza)",
    "description": "Primera modernización de los EF-18A. En 1993 se anunció el plan para llevar la flota al nivel del F/A-18C/D: McDonnell Douglas modernizó 46 aviones y CASA el resto. La mayoría de los cambios fueron de informática y software, con algunos cambios en los pilones de armamento. Después de esta etapa los aviones pasaron por la gran modernización de media vida que los convirtió en EF-18M.",
    "specsNote": "Célula y motores del EF-18A; cambian la aviónica y el software.",
    "specs": {
      "Tripulación": "1",
      "Longitud": "17,07 m",
      "Envergadura": "11,43 m (12,31 m con misiles en las puntas)",
      "Altura": "4,66 m",
      "Peso vacío": "10.455 kg",
      "Peso máx. despegue": "25.401 kg",
      "Motores": "2 × General Electric F404-GE-400 (71,2 kN con poscombustión)",
      "Velocidad máxima": "Mach 1,8 (1.915 km/h a 12.190 m)",
      "Techo de servicio": "15.240 m",
      "Radio de combate": "740 km",
      "Armamento": "Cañón M61A1 Vulcan de 20 mm; 9 puntos de anclaje"
    },
    "sources": [
      "https://es.wikipedia.org/wiki/McDonnell_Douglas_EF-18_Hornet",
      "https://aeronavesmilitaresespanolas.com/f-18-ejercito-del-aire/",
      "https://www.ecured.cu/F/A-18",
      "https://keymilitary.com/article/spanish-stingers"
    ],
    "onOrder": 0,
    "fleet": 0,
    "image": "img/ef18aplus.webp"
  },
  {
    "id": "ef18bplus",
    "name": "McDonnell Douglas EF-18B+ Hornet (CE.15)",
    "role": "Biplaza de entrenamiento y combate",
    "type": "caza",
    "badge": "historic",
    "status": "Modernizado después a EF-18BM",
    "service": "años 90–años 2000",
    "unit": "Ala 12 (Torrejón) y Ala 15 (Zaragoza)",
    "description": "Primera modernización de los biplazas EF-18B, dentro del mismo programa de 1993 que llevó a los monoplazas al estándar EF-18A+, equivalente al F/A-18C/D. Los cambios fueron sobre todo de informática y software. Más tarde estos biplazas pasaron a EF-18BM.",
    "specsNote": "Célula y motores del EF-18B; cambian la aviónica y el software.",
    "specs": {
      "Tripulación": "2 (alumno e instructor)",
      "Longitud": "17,07 m",
      "Envergadura": "11,43 m (12,31 m con misiles en las puntas)",
      "Altura": "4,66 m",
      "Peso vacío": "10.455 kg",
      "Peso máx. despegue": "25.401 kg",
      "Motores": "2 × General Electric F404-GE-400 (71,2 kN con poscombustión)",
      "Velocidad máxima": "Mach 1,8 (1.915 km/h a 12.190 m)",
      "Techo de servicio": "15.240 m",
      "Radio de combate": "740 km"
    },
    "sources": [
      "https://es.wikipedia.org/wiki/McDonnell_Douglas_EF-18_Hornet",
      "https://aeronavesmilitaresespanolas.com/f-18-ejercito-del-aire/",
      "https://www.ecured.cu/F/A-18",
      "https://keymilitary.com/article/spanish-stingers"
    ],
    "onOrder": 0,
    "fleet": 0,
    "image": "img/ef18bplus.webp"
  },
  {
    "id": "ef18mhornet",
    "name": "McDonnell Douglas EF-18M Hornet (C.15M)",
    "role": "Caza polivalente monoplaza",
    "type": "caza",
    "badge": "active",
    "fleet": 49,
    "status": "En servicio · previsto hasta mediados de los años 2030",
    "service": "Principios de los 2000–actualidad",
    "unit": "Ala 12 (Torrejón) y Ala 15 (Zaragoza)",
    "description": "Modernización de media vida que EADS CASA hizo en Getafe a principios de los años 2000 a 67 EF-18A/B, con nueva aviónica, navegación y comunicaciones. Introdujo el misil IRIS-T en las puntas de ala y amplió el armamento con AMRAAM y el misil de crucero Taurus. Quedan 49 monoplazas en las Alas 12 y 15, y Defensa prevé mantenerlos en vuelo hasta mediados de la próxima década, por encima de lo previsto al principio.",
    "specsNote": "Datos del EF-18M monoplaza (C.15M).",
    "specs": {
      "Tripulación": "1",
      "Longitud": "17,07 m",
      "Envergadura": "11,43 m (12,31 m con misiles en las puntas)",
      "Altura": "4,66 m",
      "Peso vacío": "10.455 kg",
      "Peso máx. despegue": "25.401 kg",
      "Motores": "2 × General Electric F404-GE-400 (71,2 kN con poscombustión)",
      "Velocidad máxima": "Mach 1,8 (1.915 km/h a 12.190 m)",
      "Techo de servicio": "15.240 m",
      "Radio de combate": "740 km",
      "Armamento": "Cañón M61A1 Vulcan de 20 mm; 9 puntos de anclaje (IRIS-T, AMRAAM, HARM, Taurus, bombas guiadas)"
    },
    "sources": [
      "https://es.wikipedia.org/wiki/McDonnell_Douglas_EF-18_Hornet",
      "https://aeronavesmilitaresespanolas.com/f-18-ejercito-del-aire/",
      "https://www.ecured.cu/F/A-18",
      "https://keymilitary.com/article/spanish-stingers",
      "https://www.flightglobal.com/horet-delivered/58809.article",
      "https://www.defensa.com/espana/f-18m-hornet-ejercito-aire-espacio-volaran-rompiendo-previsiones"
    ],
    "onOrder": 0,
    "image": "img/ef18mhornet.webp"
  },
  {
    "id": "ef18bm",
    "name": "McDonnell Douglas EF-18BM Hornet (CE.15M)",
    "role": "Biplaza de entrenamiento y combate",
    "type": "caza",
    "badge": "active",
    "fleet": 12,
    "status": "En servicio",
    "service": "Principios de los 2000–actualidad",
    "unit": "Ala 12 (Torrejón) y Ala 15 (Zaragoza)",
    "description": "Versión biplaza modernizada del Hornet, resultado de la misma modernización de media vida de EADS CASA que dio lugar al EF-18M. Los 12 biplazas recibidos siguen en servicio y se usan para la formación de pilotos de Hornet y para misiones de combate con dos tripulantes.",
    "specsNote": "Datos del EF-18BM biplaza (CE.15M). Misma célula y motores que el monoplaza.",
    "specs": {
      "Tripulación": "2",
      "Longitud": "17,07 m",
      "Envergadura": "11,43 m (12,31 m con misiles en las puntas)",
      "Altura": "4,66 m",
      "Peso vacío": "10.455 kg",
      "Peso máx. despegue": "25.401 kg",
      "Motores": "2 × General Electric F404-GE-400 (71,2 kN con poscombustión)",
      "Velocidad máxima": "Mach 1,8 (1.915 km/h a 12.190 m)",
      "Techo de servicio": "15.240 m",
      "Radio de combate": "740 km",
      "Armamento": "Cañón M61A1 Vulcan de 20 mm; 9 puntos de anclaje"
    },
    "sources": [
      "https://es.wikipedia.org/wiki/McDonnell_Douglas_EF-18_Hornet",
      "https://aeronavesmilitaresespanolas.com/f-18-ejercito-del-aire/",
      "https://www.ecured.cu/F/A-18",
      "https://keymilitary.com/article/spanish-stingers"
    ],
    "onOrder": 0,
    "image": "img/ef18bm.webp",
    "imageCredit": "Lieuwe Hofstra · Airfighters.com"
  },
  {
    "id": "fa18aplus",
    "name": "McDonnell Douglas F/A-18A+ Hornet ex-US Navy (C.15)",
    "role": "Caza polivalente monoplaza",
    "type": "caza",
    "badge": "retire",
    "fleet": 6,
    "status": "Baja oficial en diciembre de 2026",
    "service": "1995–2026",
    "unit": "Ala 46 (Gando) · últimos seis, Ala 15 (Zaragoza)",
    "totalReceived": 24,
    "description": "Entre 1995 y 1999 España compró 24 F/A-18A de segunda mano a la US Navy, actualizados al nivel F/A-18A+, equivalente al F/A-18C. Se destinaron a Canarias, donde equiparon al 462 Escuadrón del Ala 46 en Gando y no pasaron por la modernización EF-18M. El 26 de junio de 2026 se despidieron en Gando los seis últimos, que vuelan en el Ala 15 de Zaragoza hasta su baja oficial en diciembre.",
    "specsNote": "Datos del F/A-18A+ (célula F/A-18A de la US Navy).",
    "specs": {
      "Tripulación": "1",
      "Longitud": "17,07 m",
      "Envergadura": "11,43 m (12,31 m con misiles en las puntas)",
      "Altura": "4,66 m",
      "Peso vacío": "10.455 kg",
      "Peso máx. despegue": "25.401 kg",
      "Motores": "2 × General Electric F404-GE-400 (71,2 kN con poscombustión)",
      "Velocidad máxima": "Mach 1,8 (1.915 km/h a 12.190 m)",
      "Techo de servicio": "15.240 m",
      "Radio de combate": "740 km",
      "Armamento": "Cañón M61A1 Vulcan de 20 mm; 9 puntos de anclaje"
    },
    "sources": [
      "https://es.wikipedia.org/wiki/McDonnell_Douglas_EF-18_Hornet",
      "https://aeronavesmilitaresespanolas.com/f-18-ejercito-del-aire/",
      "https://www.ecured.cu/F/A-18",
      "https://keymilitary.com/article/spanish-stingers",
      "https://migflug.com/air-forces/spanish-air-and-space-force/"
    ],
    "onOrder": 0,
    "image": "img/fa18aplus.webp"
  },
  {
    "id": "sf5a",
    "name": "CASA-Northrop SF-5A Freedom Fighter (C.9, después A.9)",
    "role": "Caza y ataque monoplaza",
    "type": "caza",
    "badge": "historic",
    "status": "Retirado en 1998",
    "service": "1969–1998",
    "unit": "Ala 21 (Morón) · después Ala 23 (Talavera la Real)",
    "totalReceived": 18,
    "description": "Monoplaza de caza y ataque que CASA fabricó bajo licencia de Northrop entre 1969 y 1971; la S de SF-5 indica que es español. Se designó C.9 y pasó a A.9 cuando cambió su misión principal a ataque. Voló en los Escuadrones 211 y 212 del Ala 21 de Morón. Al disolverse el Ala 21 en octubre de 1992, seis SF-5A y SRF-5A pasaron al Ala 23 y el resto se desguazó. Se retiró en 1998.",
    "specsNote": "Datos del F-5A de serie.",
    "specs": {
      "Tripulación": "1",
      "Longitud": "14,38 m",
      "Envergadura": "7,70 m",
      "Motores": "2 × General Electric J85-GE-13 (18,1 kN con poscombustión)",
      "Altura": "4,01 m",
      "Peso vacío": "3.667 kg",
      "Peso máx. despegue": "9.374 kg",
      "Velocidad máxima": "Mach 1,4",
      "Techo de servicio": "15.390 m",
      "Armamento": "2 cañones M39 de 20 mm en el morro; bombas y cohetes en 5 puntos de anclaje"
    },
    "sources": [
      "https://www.defensa.com/en-abierto/talavera-real-50-anos-entrenamiento-vuelo-avanzado",
      "https://www.outono.net/elentir/2025/04/23/el-avion-de-reconocimiento-espanol-srf-5a-explicado-por-uno-de-sus-antiguos-pilotos/",
      "https://www.joebaugher.com/usaf_fighters/f5_24.html",
      "https://en.wikipedia.org/wiki/Northrop_F-5"
    ],
    "onOrder": 0,
    "fleet": 0,
    "image": "img/sf5a.webp"
  },
  {
    "id": "srf5a",
    "name": "CASA-Northrop SRF-5A Freedom Fighter (CR.9, después AR.9)",
    "role": "Reconocimiento fotográfico",
    "type": "reconocimiento",
    "badge": "historic",
    "status": "Retirado en 1998",
    "service": "1970–1998",
    "unit": "Ala 21 (Morón) · después Ala 23 (Talavera la Real)",
    "totalReceived": 18,
    "description": "Versión monoplaza de reconocimiento con un morro de cuatro cámaras. España recibió 18, fabricados entre 1970 y 1972 y designados CR.9 y después AR.9. El último F-5 que entregó CASA fue un SRF-5A, el CR.9-070, el 11 de abril de 1972, para el 212 Escuadrón del Ala 21 de Morón. Se retiró en 1998 junto a los SF-5A.",
    "specsNote": "Célula del F-5A con morro de cámaras.",
    "specs": {
      "Tripulación": "1",
      "Envergadura": "7,70 m",
      "Motores": "2 × General Electric J85-GE-13 (18,1 kN con poscombustión)",
      "Velocidad máxima": "Mach 1,4",
      "Equipo": "Morro con 4 cámaras de reconocimiento"
    },
    "sources": [
      "https://www.defensa.com/en-abierto/talavera-real-50-anos-entrenamiento-vuelo-avanzado",
      "https://www.outono.net/elentir/2025/04/23/el-avion-de-reconocimiento-espanol-srf-5a-explicado-por-uno-de-sus-antiguos-pilotos/",
      "https://www.joebaugher.com/usaf_fighters/f5_24.html",
      "https://en.wikipedia.org/wiki/Northrop_F-5"
    ],
    "onOrder": 0,
    "fleet": 0,
    "image": "img/srf5a.webp"
  },
  {
    "id": "sf5b",
    "name": "CASA-Northrop SF-5B Freedom Fighter (CE.9, después AE.9)",
    "role": "Entrenador avanzado biplaza",
    "type": "entrenamiento",
    "badge": "historic",
    "status": "Modernizado a SF-5B+ y F-5M",
    "service": "1969–1991",
    "unit": "Ala 21 (Morón) y Ala 23 (Talavera la Real)",
    "totalReceived": 34,
    "description": "Biplaza de entrenamiento avanzado, sin los cañones del morro pero con capacidad de combate. Se fabricaron 34 entre 1967 y 1969; los ocho primeros llegaron de Estados Unidos en piezas y se montaron en Getafe. El primero, CE.9-001, voló el 22 de mayo de 1968 y se entregó al Ejército del Aire el 16 de junio de 1969. Desde 1991 pasaron al estándar SF-5B+ y después al F-5M.",
    "specsNote": "Datos del F-5B de serie.",
    "specs": {
      "Tripulación": "2 (alumno e instructor)",
      "Longitud": "14,12 m",
      "Envergadura": "7,70 m",
      "Motores": "2 × General Electric J85-GE-13 (18,1 kN con poscombustión)",
      "Altura": "3,99 m",
      "Peso cargado": "9.380 kg",
      "Velocidad máxima": "1.424 km/h",
      "Techo de servicio": "15.850 m"
    },
    "sources": [
      "https://www.defensa.com/en-abierto/talavera-real-50-anos-entrenamiento-vuelo-avanzado",
      "https://www.outono.net/elentir/2025/04/23/el-avion-de-reconocimiento-espanol-srf-5a-explicado-por-uno-de-sus-antiguos-pilotos/",
      "https://www.joebaugher.com/usaf_fighters/f5_24.html",
      "https://en.wikipedia.org/wiki/Northrop_F-5",
      "https://aviagraphers.net/index.php/armed-forces-reports/97-ejercito-del-aire-300-000-flight-hours-f-5"
    ],
    "onOrder": 0,
    "fleet": 0,
    "image": "img/sf5b.webp"
  },
  {
    "id": "sf5bplus",
    "name": "CASA-Northrop SF-5B+ (AE.9)",
    "role": "Entrenador avanzado biplaza",
    "type": "entrenamiento",
    "badge": "historic",
    "status": "Modernizado después a F-5M",
    "service": "1991–años 2000",
    "unit": "Ala 23 (Talavera la Real)",
    "description": "Primera modernización de los biplazas SF-5B. El plan preveía devolver al Ejército del Aire el primer avión modificado el 24 de junio de 1991 y el último el 12 de diciembre de 1994. Desde 1998 fue el único F-5 en servicio, tras la retirada de los SF-5A y SRF-5A. A partir de 2000 recibió la segunda modernización, que lo convirtió en F-5M.",
    "specsNote": "Célula y motores del SF-5B; cambia la aviónica.",
    "specs": {
      "Tripulación": "2 (alumno e instructor)",
      "Longitud": "14,12 m",
      "Envergadura": "7,70 m",
      "Motores": "2 × General Electric J85-GE-13 (18,1 kN con poscombustión)",
      "Altura": "3,99 m",
      "Velocidad máxima": "1.424 km/h"
    },
    "sources": [
      "https://www.defensa.com/en-abierto/talavera-real-50-anos-entrenamiento-vuelo-avanzado",
      "https://www.outono.net/elentir/2025/04/23/el-avion-de-reconocimiento-espanol-srf-5a-explicado-por-uno-de-sus-antiguos-pilotos/",
      "https://www.joebaugher.com/usaf_fighters/f5_24.html",
      "https://en.wikipedia.org/wiki/Northrop_F-5"
    ],
    "onOrder": 0,
    "fleet": 0,
    "image": "img/sf5bplus.webp"
  },
  {
    id: "northropf5m",
    name: "Northrop F-5M (AE.9)",
    role: "Entrenador avanzado de combate",
    type: "entrenamiento",
    fleet: 19,
    onOrder: 0,
    unit: "Ala 23 (Talavera la Real)",
    status: "A retirar (Hürjet desde 2028)",
    badge: "retire",
    image: "img/northropf5m.webp",
    description: "Biplaza supersónico que CASA fabricó bajo licencia de Northrop. Llegó a Talavera la Real el 12 de noviembre de 1970 para sustituir al T-33 y al F-86 Sabre. Es la última modernización del biplaza SF-5B: en 2000 IAI y EADS-CASA renovaron la cabina y la aviónica. Hoy siguen en vuelo 19. Con ellos el Ala 23 forma a todos los pilotos de caza del Ejército del Aire. El Hürjet los sustituirá desde 2028.",
    specsNote: "Datos del F-5B biplaza, la célula sobre la que se hizo la modernización F-5M.",
    specs: {
      "Envergadura": "7,70 m",
      "Longitud": "14,12 m",
      "Altura": "3,99 m",
      "Peso cargado": "9.380 kg",
      "Motores": "2 × General Electric J85-GE-13 (18,1 kN con poscombustión)",
      "Velocidad máxima": "1.424 km/h",
      "Techo de servicio": "15.850 m",
      "Tripulación": "2 (alumno e instructor)"
    }
  },

  // ===================== TRANSPORTE / CISTERNA =====================
  {
    id: "airbusa330mrtt",
    name: "Airbus A330 MRTT (TK.24)",
    role: "Cisterna / Transporte estratégico",
    type: "cisterna",
    fleet: 3,
    onOrder: 0,
    unit: "Ala 45 (Torrejón)",
    status: "Flota completada 20/10/2026",
    badge: "active",
    image: "img/airbusa330mrtt.webp",
    description: "Avión cisterna y de transporte multimisión basado en el A330-200. Los tres aviones españoles son A330-200 que habían volado con Iberia y que Airbus convirtió en Getafe. Antes de la conversión volaron como transportes T.24. El primero llegó en 2025 y el tercero completó la flota en octubre de 2026. Reabastecen en vuelo con dos pods subalares de manguera y cesta, compatibles con el Eurofighter y el Hornet. También sirven para transporte estratégico y evacuación médica.",
    specsNote: "Datos de la conversión española (A330-200 ex-Iberia), equipada solo con manguera y cesta.",
    specs: {
      "Envergadura": "60,30 m",
      "Longitud": "58,80 m",
      "Altura": "17,40 m",
      "Peso máx. despegue": "233.000 kg",
      "Combustible": "111.000 kg",
      "Carga útil": "45.000 kg o 300 pasajeros",
      "Motores": "2 × Rolls-Royce Trent 772B",
      "Velocidad de crucero": "Mach 0,86",
      "Techo de servicio": "12.650 m",
      "Alcance": "14.800 km",
      "Reabastecimiento": "2 pods subalares Cobham 905E (manguera y cesta)",
      "Tripulación": "3 (2 pilotos y operador de reabastecimiento)"
    }
  },
  {
    id: "airbusa400matlas",
    name: "Airbus A400M Atlas (T.23)",
    role: "Transporte estratégico/táctico",
    type: "transporte",
    fleet: 14,
    onOrder: 6,
    unit: "Ala 31 (Zaragoza)",
    status: "→ 16 antes de fin 2026 · Objetivo 20",
    badge: "order",
    image: "img/airbusa400matlas.webp",
    description: "Transporte militar cuatrimotor de hélices contrarrotatorias. Se monta en la planta de Airbus en San Pablo (Sevilla), donde voló por primera vez el 11 de diciembre de 2009. Llegó al Ala 31 en 2016 para sustituir al C-130 Hércules. Combina capacidad estratégica, con alcance y velocidad de reactor, y táctica, porque opera en pistas cortas y sin preparar. También puede reabastecer en vuelo a cazas y helicópteros. España ha subido el objetivo de flota a 20 aviones.",
    specsNote: "Datos del A400M estándar de producción.",
    specs: {
      "Envergadura": "42,40 m",
      "Longitud": "45,10 m",
      "Altura": "14,70 m",
      "Peso máx. despegue": "141.000 kg",
      "Carga máxima": "37.000 kg o 116 paracaidistas",
      "Combustible": "46.700 kg (58.000 kg con depósitos en bodega)",
      "Motores": "4 × Europrop TP400-D6 (8.200 kW cada uno)",
      "Velocidad de crucero": "Mach 0,72 (~780 km/h)",
      "Techo de servicio": "11.300 m",
      "Alcance": "3.300 km con 37 t · 8.900 km en traslado",
      "Tripulación": "3–4 (2 pilotos y jefe de carga)"
    }
  },
  {
    id: "airbusc295m",
    name: "Airbus C295M (T.21)",
    role: "Transporte táctico",
    type: "transporte",
    fleet: 13,
    onOrder: 18,
    unit: "Ala 35 (Getafe) · Destacamento en Gando",
    status: "+18 para el GRUEMA (Matacán)",
    badge: "order",
    image: "img/airbusc295m.webp",
    description: "Bimotor de transporte táctico desarrollado por CASA a partir del CN235, con un fuselaje más largo y motores más potentes. El Ejército del Aire fue su cliente de lanzamiento, y desde 2001 lo opera el Ala 35 de Getafe para transporte logístico y táctico, lanzamiento de paracaidistas y carga, y evacuación médica. Puede despegar en pistas cortas y sin preparar, y reabastecerse en vuelo desde el A400M. En diciembre de 2025 se encargaron 18 más para sustituir a los CN235 y C-212 de la escuela de Matacán. El primero voló en noviembre de 2026.",
    specsNote: "Datos del C295M de transporte.",
    specs: {
      "Envergadura": "25,81 m",
      "Longitud": "24,50 m",
      "Altura": "8,66 m",
      "Peso máx. despegue": "23.200 kg",
      "Carga útil": "9.250 kg o 24 camillas",
      "Motores": "2 × Pratt & Whitney Canada PW127G",
      "Velocidad máxima": "576 km/h",
      "Velocidad de crucero": "480 km/h",
      "Techo de servicio": "7.620 m",
      "Alcance": "4.167 km (hasta 11 h)",
      "Tripulación": "3 (2 pilotos y supervisor de carga)"
    }
  },
  {
    id: "casacn235",
    name: "CASA CN235 (T.19B)",
    role: "Transporte y enseñanza",
    type: "transporte",
    fleet: 8,
    onOrder: 0,
    unit: "744 Escuadrón · GRUEMA (Matacán, Salamanca)",
    status: "A sustituir por C295 (2026-2028)",
    badge: "retire",
    image: "img/casacn235.webp",
    description: "Transporte bimotor desarrollado por CASA e IPTN (Indonesia) dentro del programa FATAM, que buscaba un avión entre el C-212 Aviocar y el C-130 Hércules. Entró en servicio en 1988 y en los años noventa formó parte del Ala 35 de Getafe hasta la llegada del C295. Desde 2008 ocho ejemplares vuelan en el 744 Escuadrón de Matacán, donde forman a pilotos de transporte y lanzan paracaidistas. Los nuevos C295 los relevarán entre 2026 y 2028.",
    specsNote: "Datos del CN235-100M de transporte (T.19B).",
    specs: {
      "Envergadura": "25,81 m",
      "Longitud": "21,35 m",
      "Altura": "8,17 m",
      "Peso vacío": "8.800 kg",
      "Peso máx. despegue": "16.000 kg",
      "Carga útil": "5.950 kg o 48 soldados (46 paracaidistas)",
      "Motores": "2 × General Electric CT7-9C3 (1.750 CV cada uno)",
      "Velocidad máxima": "452 km/h",
      "Velocidad de crucero": "422 km/h",
      "Autonomía": "10 h",
      "Tripulación": "4 (2 pilotos, mecánico de vuelo y supervisor de carga)"
    }
  },

  // ===================== VIGILANCIA MARÍTIMA / SAR =====================
  {
    id: "casacn235vigma",
    name: "CASA CN235 VIGMA (D.4)",
    role: "Vigilancia marítima y salvamento (SAR)",
    type: "patrulla",
    fleet: 8,
    onOrder: 0,
    unit: "Ala 37 · vuela con los Esc. 801 (Palma), 802 (Gando) y 803 (Cuatro Vientos)",
    status: "A sustituir por C295 MSA antes de 2031",
    badge: "retire",
    image: "img/casacn235vigma.webp",
    description: "En 2008 y 2009 se modernizaron ocho CN235 para vigilancia marítima y búsqueda y salvamento. Se les instaló el sistema táctico FITS de CASA y pasaron a llamarse D.4. Desde 2012 dependen administrativamente del Ala 37 de Villanubla, aunque operan desde las bases de los escuadrones SAR 801, 802 y 803. Vigilan el tráfico marítimo y la inmigración irregular, participan en la lucha contra el narcotráfico y buscan náufragos. Desde 2019 llevan pintura gris con rotulación SAR negra. Los C295 MSA los sustituirán.",
    specsNote: "Célula del CN235 con el sistema de misión FITS. Las cifras de vuelo coinciden con las del T.19B; cambian la tripulación y el equipo.",
    specs: {
      "Envergadura": "25,81 m",
      "Longitud": "21,35 m",
      "Altura": "8,17 m",
      "Peso máx. despegue": "16.000 kg",
      "Motores": "2 × General Electric CT7-9C3 (1.750 CV cada uno)",
      "Velocidad de crucero": "422 km/h",
      "Autonomía": "10 h",
      "Sistema de misión": "FITS (Fully Integrated Tactical System) de CASA",
      "Tripulación": "4 (2 pilotos, operador de sistemas y observador)"
    }
  },
  {
    id: "casac295msasar",
    name: "Airbus C295 MSA/SAR (D.6)",
    role: "Vigilancia marítima y salvamento (SAR)",
    type: "patrulla",
    fleet: 2,
    onOrder: 6,
    unit: "Ala 46 (Gando) · Esc. 802",
    status: "2 de 8 entregados (nov 2026)",
    badge: "order",
    image: "img/casac295msasar.webp",
    description: "Versión de vigilancia marítima y búsqueda y salvamento del C295, fabricada en Sevilla. Forma parte del pedido de 16 C295 de diciembre de 2023: 8 MSA/SAR y 8 MPA. El primero se entregó en junio de 2026 para Gando y el segundo en noviembre del mismo año. Sustituirá a los CN235 VIGMA en misiones contra el contrabando, el narcotráfico y la inmigración irregular, y en la búsqueda y rescate en el mar.",
    specsNote: "Datos del fabricante para la célula C295. El equipo de misión es propio de esta versión.",
    specs: {
      "Envergadura": "25,81 m",
      "Longitud": "24,50 m",
      "Altura": "8,66 m",
      "Peso máx. despegue": "23.200 kg",
      "Motores": "2 × Pratt & Whitney Canada PW127G",
      "Velocidad de crucero": "480 km/h",
      "Autonomía": "Hasta 11 h",
      "Sistema de misión": "FITS de Airbus con radar de búsqueda y sensor electroóptico"
    }
  },
  {
    id: "casac295mpa",
    name: "Airbus C295 MPA",
    role: "Patrulla marítima y antisubmarina",
    type: "patrulla",
    fleet: 0,
    onOrder: 8,
    unit: "Futuro (pendiente de asignación)",
    status: "Primera entrega prevista en 2028",
    badge: "order",
    image: "img/casac295mpa.webp",
    description: "Versión de patrulla marítima del C295 y la más compleja de la familia. Hará misiones antisubmarinas, antisuperficie, de inteligencia y de reconocimiento, y podrá llevar torpedos y otras armas. Con ella el Ejército del Aire recuperará la capacidad antisubmarina que perdió al retirar los P-3 Orion. Se encargaron 8 en diciembre de 2023 junto con los MSA/SAR, y la primera entrega está prevista para 2028.",
    specsNote: "Avión aún no entregado. Las cifras de la célula son las del C295; el equipo y el armamento concretos no se han publicado.",
    specs: {
      "Envergadura": "25,81 m",
      "Longitud": "24,50 m",
      "Altura": "8,66 m",
      "Motores": "2 × Pratt & Whitney Canada PW127G",
      "Armamento": "Torpedos y otras armas en soportes subalares",
      "Misiones": "ASW, ASuW, ISR"
    }
  },

  // ===================== ENTRENAMIENTO =====================
  {
    id: "pilatuspc21",
    name: "Pilatus PC-21 (E.27)",
    role: "Entrenamiento básico y avanzado",
    type: "entrenamiento",
    fleet: 31,
    onOrder: 9,
    unit: "Academia General del Aire (San Javier) · 2 en el CLAEX",
    status: "+9 en pedido",
    badge: "order",
    image: "img/pilatuspc21.webp",
    description: "Entrenador suizo de turbohélice. Su cabina reproduce la de los cazas modernos y puede simular radar y armamento. Sustituyó al reactor C-101 Aviojet en la Academia General del Aire de San Javier. El primer lote de 24 aviones estaba completo a mediados de 2022, y un segundo pedido de 16 elevará la flota a 40. Dos ejemplares están destinados al Centro Logístico de Armamento y Experimentación (CLAEX) de Torrejón.",
    specsNote: "Datos del PC-21 de serie con motor PT6A-68B.",
    specs: {
      "Envergadura": "9,11 m",
      "Longitud": "11,23 m",
      "Altura": "3,75 m",
      "Peso vacío": "2.270 kg",
      "Peso máx. despegue": "3.100 kg (acrobático) · 4.250 kg (utilitario)",
      "Motor": "Pratt & Whitney Canada PT6A-68B (1.193 kW / 1.600 shp)",
      "Velocidad máxima": "685 km/h",
      "Techo de servicio": "11.580 m",
      "Alcance": "1.333 km",
      "Factor de carga": "+8 / −4 g",
      "Tripulación": "2"
    }
  },
  {
    id: "taihurjet",
    name: "TAI Hürjet",
    role: "Entrenador de combate avanzado",
    type: "entrenamiento",
    fleet: 0,
    onOrder: 30,
    unit: "Futuro (Ala 23, Talavera la Real)",
    status: "Entregas desde 2028 · Posible ampliación a 45",
    badge: "order",
    image: "img/taihurjet.webp",
    description: "Entrenador supersónico biplaza de Turkish Aerospace, que voló por primera vez el 25 de abril de 2023. España firmó la compra de 30 aviones el 28 de diciembre de 2025, con opción a llegar a 45, para sustituir al F-5M del Ala 23 dentro de un sistema integrado de entrenamiento con Airbus. Los primeros llegarán en configuración básica en 2028 y 2029, y el equipo español se instalará entre 2031 y 2035.",
    specsNote: "Datos del fabricante (TAI). La configuración española definitiva aún no se ha publicado.",
    specs: {
      "Envergadura": "9,50 m",
      "Longitud": "13,60 m",
      "Altura": "4,10 m",
      "Motor": "General Electric F404 (78,7 kN con poscombustión)",
      "Velocidad máxima": "Mach 1,4",
      "Techo de servicio": "13.716 m",
      "Alcance": "~1.960 km",
      "Carga externa": "3.402 kg en 7 puntos de anclaje",
      "Factor de carga": "+8 / −3 g",
      "Tripulación": "2 (en tándem)"
    }
  },

  // ===================== UAV =====================
  {
    id: "mq9",
    name: "General Atomics MQ-9A Reaper Block 5",
    role: "UAV de vigilancia y ataque",
    type: "uav",
    fleet: 4,
    onOrder: 0,
    unit: "Escuadrón 233 (Talavera la Real)",
    status: "Armamento pedido en 2025",
    badge: "active",
    image: "img/mq9.jpg",
    description: "Dron de media altitud y gran autonomía (MALE) pilotado desde tierra. España recibió cuatro aviones y tres estaciones de control: los dos primeros a finales de 2019 y los dos últimos el 23 de noviembre de 2020. Vuela en misiones de vigilancia e inteligencia, sin armas. Su armado se anunció en 2023 y el pedido de armamento se adjudicó en agosto de 2025, pero la capacidad de ataque no se espera antes de 2027.",
    specsNote: "Datos del fabricante para el MQ-9A Block 5 de ala estándar.",
    specs: {
      "Envergadura": "20,1 m",
      "Longitud": "11,0 m",
      "Altura": "3,8 m",
      "Peso vacío": "2.223 kg",
      "Peso máx. despegue": "4.763 kg",
      "Motor": "Honeywell TPE331-10 (900 shp)",
      "Velocidad máxima": "444 km/h (240 nudos)",
      "Techo de servicio": "15.240 m",
      "Autonomía": "27 h",
      "Puntos de anclaje": "7 (6 subalares y 1 ventral)",
      "Tripulación": "En tierra: piloto y operador de sensores"
    }
  },

  // ===================== HELICÓPTEROS =====================
  {
    id: "nh90",
    name: "NH90 «Lobo» (HD.29)",
    role: "Helicóptero SAR, CSAR y operaciones especiales",
    type: "helisar",
    fleet: 12,
    onOrder: 12,
    unit: "803 Escuadrón · Ala 48 (Cuatro Vientos)",
    status: "+12 en pedido (desde 2031)",
    badge: "order",
    image: "img/nh90.jpg",
    description: "Helicóptero medio de transporte táctico, el más moderno del Ejército del Aire, donde se llama «Lobo». Lo opera el 803 Escuadrón del Ala 48 en rescate en combate (CSAR), búsqueda y salvamento y apoyo a operaciones especiales, y sustituye al Super Puma. En diciembre de 2024 recibió el primero en Estándar 3, y en 2026 desplegó tres en Rumanía como helicópteros antidrones. Del pedido de 100 helicópteros de diciembre de 2025, otros 12 NH90 son para el Ejército del Aire.",
    specsNote: "Datos del fabricante para el NH90 TTH.",
    specs: {
      "Diámetro del rotor": "16,30 m",
      "Longitud": "19,56 m (rotores girando) · 16,13 m de fuselaje",
      "Altura": "5,31 m",
      "Peso vacío": "6.400 kg",
      "Peso máx. despegue": "10.600 kg (11.000 kg peso alternativo)",
      "Motores": "2 × General Electric CT7-8F5",
      "Velocidad máxima": "300 km/h",
      "Alcance": "982 km",
      "Autonomía": "5 h",
      "Capacidad": "20 soldados o 12 camillas",
      "Tripulación": "2 pilotos y operador de cabina"
    }
  },
  {
    "id": "as332b",
    "name": "Aérospatiale AS332B Super Puma (HD.21)",
    "role": "Helicóptero SAR y CSAR",
    "type": "helisar",
    "badge": "retire",
    "fleet": null,
    "fleetNote": "10 recibidos; 5 perdidos en accidentes y varios retirados en la Maestranza de Cuatro Vientos",
    "status": "Retiro progresivo (NH90)",
    "service": "1982–actualidad",
    "unit": "801 (Palma), 802 (Gando) y 803 (Cuatro Vientos) Escuadrones",
    "totalReceived": 10,
    "image": "img/as332b.webp",
    "imageCredit": "https://www.aviationcorner.net/",
    "description": "Primera versión militar del Super Puma y la primera que recibió España: los cuatro primeros en diciembre de 1982 y el resto en 1983 (HD.21-1 a HD.21-10). Formaron la flota SAR de los tres escuadrones y el núcleo CSAR del 803. Cinco se perdieron en accidentes (1985 en Alcudia, 1992 en Canarias, 2007 en Afganistán, 2014 frente a Gran Canaria y 2015 entre Gando y Dakar).",
    "specsNote": "Datos del AS332B, fuselaje corto.",
    "specs": {
      "Diámetro del rotor": "15,60 m",
      "Motores": "2 × Turbomeca Makila 1A (≈ 1.330 kW cada uno)",
      "Fuselaje": "Corto",
      "Capacidad": "21 soldados"
    },
    "sources": [
      "https://es.wikipedia.org/wiki/Eurocopter_AS332_Super_Puma"
    ],
    "onOrder": 0
  },
  {
    "id": "as332b1",
    "name": "Aérospatiale AS332B1 Super Puma (HD.21 / HT.21)",
    "role": "Helicóptero CSAR y operaciones especiales",
    "type": "helisar",
    "badge": "retire",
    "fleet": null,
    "fleetNote": "4 recibidos; el HD.21-12 no volvió a volar tras dañarse en 2012",
    "status": "Retiro progresivo (NH90)",
    "service": "Años 80–actualidad",
    "unit": "803 Escuadrón (Cuatro Vientos)",
    "totalReceived": 4,
    "image": "img/as332b1.webp",
    "imageCredit": "Fernando Herreros Hidalgo",
    "description": "Mismo fuselaje que el AS332B pero con el motor Makila 1A1, más potente (HD.21-11, HD.21-12, HT.21-01 y HT.21-02). Se dedican al rescate en combate (CSAR) y a operaciones especiales en el 803 Escuadrón, y fueron los que desplegaron en Afganistán, donde hicieron más de 1.200 evacuaciones médicas entre 2005 y 2013. El HD.21-12 quedó dañado en 2012 al aterrizar de noche allí y no volvió a volar.",
    "specsNote": "Datos del AS332B1 de rescate en combate.",
    "specs": {
      "Diámetro del rotor": "15,60 m",
      "Peso máx. despegue": "8.600 kg",
      "Motores": "2 × Turbomeca Makila 1A1 (1.400 kW cada uno)",
      "Velocidad de crucero": "262 km/h",
      "Capacidad": "21 soldados",
      "Equipo": "Radio táctica V/UHF ARC-210, teléfono por satélite Iridium"
    },
    "sources": [
      "https://es.wikipedia.org/wiki/Eurocopter_AS332_Super_Puma"
    ],
    "onOrder": 0
  },
  {
    "id": "as332c",
    "name": "Aérospatiale AS332C Super Puma (HD.21-15)",
    "role": "Helicóptero SAR",
    "type": "helisar",
    "badge": "historic",
    "status": "Almacenado como fuente de repuestos",
    "service": "2017",
    "unit": "801 Escuadrón (Palma)",
    "totalReceived": 1,
    "description": "Ejemplar usado que Francia donó cuando la Armée de l'Air retiró sus Super Puma. Se revisó y adaptó para SAR en el 801 Escuadrón, pero hoy se guarda en la Maestranza de Cuatro Vientos como fuente de repuestos.",
    "specsNote": "Datos del AS332C, fuselaje corto.",
    "specs": {
      "Diámetro del rotor": "15,60 m",
      "Motores": "2 × Turbomeca Makila 1A",
      "Fuselaje": "Corto"
    },
    "sources": [
      "https://es.wikipedia.org/wiki/Eurocopter_AS332_Super_Puma"
    ],
    "onOrder": 0,
    "fleet": 0,
    "image": "img/as332c.webp"
  },
  {
    "id": "as332c1e",
    "name": "Airbus AS332C1e Super Puma / H215 (HD.21)",
    "role": "Helicóptero SAR",
    "type": "helisar",
    "badge": "active",
    "fleet": 6,
    "status": "En servicio",
    "service": "2016–actualidad",
    "unit": "802 Escuadrón (Gando) y 801 Escuadrón (Palma)",
    "totalReceived": 6,
    "description": "Versión modernizada que Airbus vende como H215 (HD.21-16 a HD.21-21). Trae pantallas multifunción, cabina compatible con gafas de visión nocturna, depósitos extra, flotadores de emergencia y grúa de rescate. Cuatro llegaron nuevos entre 2016 y 2018 tras recibir en Albacete los equipos de misión SAR; el HD.21-19 es un ex francés incorporado en 2019 y el HD.21-20 se sumó en 2023. Cubren sobre todo el SAR de Canarias.",
    "specsNote": "Datos del AS332C1e (H215), fuselaje corto con cabina digital.",
    "specs": {
      "Diámetro del rotor": "15,60 m",
      "Motores": "2 × Turbomeca Makila 1A1 (1.400 kW cada uno)",
      "Fuselaje": "Corto · cabina digital",
      "Alcance": "Hasta 560 km con depósitos extra",
      "Equipo": "Grúa de rescate, flotadores de emergencia, cabina NVG"
    },
    "sources": [
      "https://es.wikipedia.org/wiki/Eurocopter_AS332_Super_Puma"
    ],
    "onOrder": 0,
    "image": "img/as332c1e.webp"
  },
  {
    "id": "as332m1",
    "name": "Aérospatiale AS332M1 Super Puma (HT.21A)",
    "role": "Transporte de autoridades",
    "type": "helivip",
    "badge": "retire",
    "fleet": 4,
    "status": "Lo sustituirá el H175M desde 2028",
    "service": "1994–actualidad",
    "unit": "402 Escuadrón (Cuatro Vientos)",
    "totalReceived": 4,
    "description": "Versión militar de fuselaje alargado (HT.21A-1 a HT.21A-4), configurada para el transporte de la Casa Real, la Presidencia del Gobierno y otras autoridades del Estado. Los H175M lo sustituirán a partir de 2028.",
    "specsNote": "Datos del AS332M1, fuselaje largo (+0,76 m).",
    "specs": {
      "Diámetro del rotor": "15,60 m",
      "Motores": "2 × Turbomeca Makila 1A1 (1.400 kW cada uno)",
      "Fuselaje": "Largo (+0,76 m) · cabina VIP"
    },
    "sources": [
      "https://es.wikipedia.org/wiki/Eurocopter_AS332_Super_Puma"
    ],
    "onOrder": 0,
    "image": "img/as332m1.webp"
  },
  {
    "id": "as532ul",
    "name": "Eurocopter AS532UL Cougar (HT.27)",
    "role": "Transporte de autoridades",
    "type": "helivip",
    "badge": "retire",
    "fleet": 2,
    "status": "Lo sustituirá el H175M desde 2028",
    "service": "En servicio",
    "unit": "402 Escuadrón (Cuatro Vientos)",
    "totalReceived": 2,
    "description": "Desde 1990 Aérospatiale vende los Super Puma militares con el nombre AS532 Cougar; UL significa versión de transporte sin armar (U) y fuselaje largo (L). Iban a ser los HT.21A-5 y HT.21A-6 y acabaron matriculados HT.27-01 y HT.27-02. Vuelan junto a los AS332M1 en el transporte de autoridades y también los relevará el H175M.",
    "specsNote": "Datos del AS532UL, fuselaje largo.",
    "specs": {
      "Diámetro del rotor": "15,60 m",
      "Motores": "2 × Turbomeca Makila 1A1 (1.400 kW cada uno)",
      "Fuselaje": "Largo · cabina VIP"
    },
    "sources": [
      "https://es.wikipedia.org/wiki/Eurocopter_AS332_Super_Puma"
    ],
    "onOrder": 0,
    "image": "img/as532ul.webp"
  },
  {
    "id": "as332famet",
    "name": "Aérospatiale AS332B / B1 Super Puma FAMET (HU.21)",
    "role": "Helicóptero de maniobra y transporte",
    "type": "helitransporte",
    "badge": "active",
    "fleet": 15,
    "fleetNote": "18 recibidos; unos 15–16 en servicio",
    "branch": "Tierra",
    "status": "En servicio",
    "service": "1985–actualidad",
    "unit": "BHELMA IV (El Copero), Colmenar Viejo y BHELMA VI (Tenerife)",
    "totalReceived": 18,
    "image": "img/as332famet.webp",
    "imageCredit": "F. Javier Chao",
    "description": "Helicópteros de maniobra y transporte del Ejército de Tierra (indicativos ET-501 en adelante). Se matricularon HT.21 y después pasaron a HU.21. Desde 2010 van sustituyendo a los AB-212 del BHELMA VI en Canarias, a medida que el NH90 libera ejemplares en la península.",
    "specsNote": "Datos de los AS332B y B1 de las FAMET, fuselaje corto.",
    "specs": {
      "Diámetro del rotor": "15,60 m",
      "Motores": "2 × Turbomeca Makila 1A / 1A1",
      "Fuselaje": "Corto",
      "Capacidad": "21 soldados"
    },
    "sources": [
      "https://es.wikipedia.org/wiki/Eurocopter_AS332_Super_Puma"
    ],
    "onOrder": 0
  },
  {
    id: "s76",
    name: "Sikorsky S-76C (HE.24 / HD.24)",
    role: "Helicóptero de enseñanza y SAR",
    type: "heliescuela",
    fleet: 8,
    onOrder: 0,
    unit: "781 Escuadrón · Ala 78 (Armilla) → Ala 49 (Son San Juan)",
    status: "De enseñanza a SAR en Mallorca",
    badge: "active",
    image: "img/s76.jpg",
    description: "Helicóptero bimotor ligero estadounidense. Llegaron ocho ejemplares en 1991 y durante más de tres décadas formaron a los pilotos de helicóptero en el 781 Escuadrón del Ala 78 de Armilla (Granada). El H135 los está relevando en la enseñanza. Desde 2025 se trasladan al Ala 49 de Son San Juan (Mallorca) como helicópteros de búsqueda y salvamento con la designación HD.24, para suplir la baja disponibilidad de los Super Puma hasta que llegue el NH90.",
    specsNote: "Datos del S-76C.",
    specs: {
      "Diámetro del rotor": "13,41 m",
      "Peso máx. despegue": "5.307 kg",
      "Motores": "2 × Turbomeca Arriel",
      "Capacidad": "Hasta 12 pasajeros",
      "Tripulación": "2 pilotos"
    }
  },
  {
    id: "h175m",
    name: "Airbus H175M",
    role: "Helicóptero de transporte de Estado y autoridades",
    type: "helivip",
    fleet: 0,
    onOrder: 6,
    unit: "Futuro (402 Escuadrón, Ala 48)",
    status: "Primer cliente mundial · entregas desde 2028",
    badge: "order",
    image: "img/h175m.jpg",
    description: "Versión militar del helicóptero civil «supermedio» H175. España es su primer cliente en el mundo, con seis unidades compradas en diciembre de 2025 dentro del Plan Nacional de Helicópteros. Las entregas empiezan en 2028. Irá sin armamento y servirá para misiones de Estado y transporte de autoridades, en sustitución de los Super Puma y Cougar del 402 Escuadrón.",
    specsNote: "Datos del fabricante para el H175M.",
    specs: {
      "Motores": "2 × Pratt & Whitney Canada PT6C-67E (1.324 kW cada uno)",
      "Velocidad de crucero": "278 km/h (150 nudos)",
      "Alcance": "1.111 km (600 NM)",
      "Autonomía": "6 h",
      "Cabina": "12 m³ · 15 asientos de tropa",
      "Tripulación": "1–2 pilotos"
    }
  }
];
