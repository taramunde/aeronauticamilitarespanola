/**
 * Aeronaves históricas (ya retiradas) de Ejército del Aire.
 *
 * Se cargan después de aircraft.js y se añaden a aircraftData.
 * Usan badge "historic" y el campo `service` (años en servicio);
 * no cuentan en los contadores de la flota actual.
 *
 * Revisa las cifras antes de publicar: son valores nominales aproximados.
 */
aircraftData.push(
  // ===================== BOMBARDEROS =====================
  {
    id: "casa2111",
    name: "CASA 2.111 (B.2I)",
    role: "Bombardero medio",
    type: "bombardero",
    fleet: 0,
    onOrder: 0,
    service: "1950–1975",
    unit: "Alas de bombardeo de Tablada, Valenzuela y Albacete",
    status: "Retirado en 1975",
    badge: "historic",
    image: "img/casa2111.webp",
    description: "Versión española del Heinkel He 111H, fabricada por CASA en Tablada (Sevilla). La falta de motores alemanes tras 1945 llevó a montar primero Junkers Jumo y después Rolls-Royce Merlin. Fue el bombardero del Ejército del Aire durante dos décadas y actuó en la guerra de Ifni-Sáhara de 1957–58.",
    specsNote: "Datos aproximados de la versión con motores Merlin.",
    specs: {
      "Envergadura": "22,60 m",
      "Longitud": "16,40 m",
      "Motores": "2 × Rolls-Royce Merlin 500",
      "Velocidad máxima": "≈ 400 km/h",
      "Carga de bombas": "Hasta 2.000 kg",
      "Tripulación": "5"
    }
  },
  {
    "id": "casa2111a",
    "name": "CASA 2.111A (B.2H)",
    "role": "Bombardero medio (motor Jumo)",
    "type": "bombardero",
    "badge": "historic",
    "status": "Histórico",
    "service": "1948-años 50",
    "serviceShort": "1948-años 50",
    "fleet": 0,
    "onOrder": 0,
    "description": "Primera versión de serie del CASA 2.111: el Heinkel He 111H-16 construido bajo licencia en Tablada con motores alemanes Junkers Jumo 211F-2. Voló por primera vez el 23 de mayo de 1945 y en abril de 1948 se entregaron los diez primeros al Ejército del Aire; a principios de 1950 se habían montado unos cincuenta. Se designó primero B.7 y desde febrero de 1951 B.2H. En marzo de 1956 se destacaron B.2H a Canarias para reconocimiento sobre Marruecos y el Sáhara. La falta de motores y repuestos alemanes llevó desde 1957 a remotorizar la flota con Merlin (2.111B, B.2I).",
    "specsNote": "Misma célula que el resto de CASA 2.111 (He 111H-16); las fuentes no dan prestaciones propias de esta subvariante.",
    "specs": {
      "Tripulación": "5",
      "Envergadura": "22,5 m",
      "Longitud": "16,4 m",
      "Altura": "3,9 m",
      "Motores": "2 × Junkers Jumo 211F-2"
    },
    "discrepancies": [
      "De 130 aviones fabricados con Jumo, 117 llegaron a recibir motor alemán (archivoaereo y Wikipedia); no hay cifra separada de cuántos fueron 2.111A bombarderos frente a otras subvariantes Jumo."
    ],
    "sources": [
      "https://wp.archivoaereo.com/casa-2-111/",
      "https://en.wikipedia.org/wiki/CASA_2.111"
    ],
    "image": "img/casa2111.webp"
  },
  {
    "id": "casa2111c",
    "name": "CASA 2.111C (B.2HR)",
    "role": "Reconocimiento fotográfico (motor Jumo)",
    "type": "reconocimiento",
    "badge": "historic",
    "status": "Histórico",
    "service": "1951-años 50",
    "serviceShort": "1951-años 50",
    "fleet": 0,
    "onOrder": 0,
    "description": "Versión de reconocimiento del CASA 2.111 con motores Jumo, presentada en septiembre de 1951 con la designación B.2HR. Llevaba cámaras fotográficas en la bodega de bombas y no tenía armamento.",
    "specsNote": "Misma célula que el resto de CASA 2.111 (He 111H-16); las fuentes no dan prestaciones propias de esta subvariante.",
    "specs": {
      "Envergadura": "22,5 m",
      "Longitud": "16,4 m",
      "Altura": "3,9 m",
      "Motores": "2 × Junkers Jumo 211F-2"
    },
    "discrepancies": [
      "archivoaereo la describe como ejemplar único de su tipo; Wikipedia la trata como variante de reconocimiento sin dar cifras."
    ],
    "sources": [
      "https://wp.archivoaereo.com/casa-2-111/",
      "https://en.wikipedia.org/wiki/CASA_2.111"
    ],
    "image": "img/casa2111.webp"
  },
  {
    "id": "casa2111t",
    "name": "CASA 2.111T (T.8)",
    "role": "Transporte (motor Jumo)",
    "type": "transporte",
    "badge": "historic",
    "status": "Histórico",
    "service": "1950-años 50",
    "serviceShort": "1950-años 50",
    "fleet": 0,
    "onOrder": 0,
    "description": "Versión de transporte del CASA 2.111, en servicio desde diciembre de 1950 con la designación T.8. Se le quitaron el armamento y la góndola ventral, y llevaba una puerta lateral en el costado izquierdo y asientos para seis pasajeros.",
    "specsNote": "Misma célula que el resto de CASA 2.111 (He 111H-16); las fuentes no dan prestaciones propias de esta subvariante.",
    "specs": {
      "Pasajeros": "6",
      "Envergadura": "22,5 m",
      "Longitud": "16,4 m",
      "Altura": "3,9 m",
      "Motores": "2 × Junkers Jumo 211F-2",
      "Armamento": "ninguno"
    },
    "sources": [
      "https://wp.archivoaereo.com/casa-2-111/",
      "https://en.wikipedia.org/wiki/CASA_2.111"
    ],
    "image": "img/casa2111.webp"
  },
  {
    "id": "casa2111e",
    "name": "CASA 2.111E (T.8)",
    "role": "Entrenador de doble mando (motor Jumo)",
    "type": "entrenamiento",
    "badge": "historic",
    "status": "Histórico",
    "service": "1952-años 50",
    "serviceShort": "1952-años 50",
    "fleet": 0,
    "onOrder": 0,
    "description": "Entrenador de doble mando derivado del CASA 2.111, en servicio desde marzo de 1952 y designado también T.8, como el transporte. En julio de 1951 uno de ellos sirvió para probar la instalación de un motor Rolls-Royce Merlin 500-29, origen de la posterior remotorización de toda la flota.",
    "specsNote": "Misma célula que el resto de CASA 2.111 (He 111H-16); las fuentes no dan prestaciones propias de esta subvariante.",
    "specs": {
      "Envergadura": "22,5 m",
      "Longitud": "16,4 m",
      "Altura": "3,9 m",
      "Motores": "2 × Junkers Jumo 211F-2"
    },
    "discrepancies": [
      "Las fuentes no coinciden en las letras: archivoaereo llama 2.111E al entrenador de doble mando y 2.111F a una conversión SAR (T.8D); Wikipedia llama 2.111E al transporte y 2.111F al entrenador de doble mando. Se sigue archivoaereo, que da las designaciones españolas."
    ],
    "sources": [
      "https://wp.archivoaereo.com/casa-2-111/",
      "https://en.wikipedia.org/wiki/CASA_2.111"
    ],
    "image": "img/casa2111.webp"
  },
  {
    "id": "casa2111t8b",
    "name": "CASA 2.111 (T.8B)",
    "role": "Transporte y entrenamiento (motor Merlin)",
    "type": "transporte",
    "badge": "historic",
    "status": "Histórico",
    "service": "1956-1974",
    "serviceShort": "1956-1974",
    "fleet": 0,
    "onOrder": 0,
    "description": "Transportes y entrenadores CASA 2.111 modernizados con motores Rolls-Royce Merlin entre 1956 y 1959: nueve entrenadores y nueve transportes, con la designación T.8B. El último vuelo del CASA 2.111 en el Ejército del Aire, el 27 de febrero de 1974, lo hizo un T.8B (el T.8B-97).",
    "specsNote": "Misma célula que el resto de CASA 2.111; motores Merlin como el 2.111B. Las fuentes no dan prestaciones propias del T.8B.",
    "specs": {
      "Envergadura": "22,5 m",
      "Longitud": "16,4 m",
      "Altura": "3,9 m",
      "Motores": "2 × Rolls-Royce Merlin 500-29"
    },
    "discrepancies": [
      "Wikipedia cita un 2.111T8 de nueve pasajeros con motores Merlin sin dar la designación T.8B; archivoaereo da 9 entrenadores y 9 transportes modernizados en 1956-1959."
    ],
    "sources": [
      "https://wp.archivoaereo.com/casa-2-111/",
      "https://en.wikipedia.org/wiki/CASA_2.111"
    ],
    "image": "img/casa2111.webp"
  },
  {
    "id": "casa2111d",
    "name": "CASA 2.111D (cartográfico)",
    "role": "Fotografía aérea y cartografía (motor Merlin)",
    "type": "reconocimiento",
    "badge": "historic",
    "status": "Histórico",
    "service": "1955-1975",
    "serviceShort": "1955-1975",
    "fleet": 0,
    "onOrder": 0,
    "description": "Versión desarmada del CASA 2.111 para fotografía aérea y cartografía, en servicio desde 1955. Un ejemplar cartográfico con motores Merlin, matriculado B.2I-27, fue el último CASA 2.111 en volar en Canarias, hasta el 21 de enero de 1975.",
    "specsNote": "Misma célula que el resto de CASA 2.111; las fuentes no dan prestaciones propias de esta subvariante.",
    "specs": {
      "Envergadura": "22,5 m",
      "Longitud": "16,4 m",
      "Altura": "3,9 m",
      "Motores": "2 × Rolls-Royce Merlin 500-29",
      "Armamento": "ninguno"
    },
    "discrepancies": [
      "Los aviones cartográficos llevaban matrícula B.2I aunque no eran bombarderos; no consta una designación propia."
    ],
    "sources": [
      "https://wp.archivoaereo.com/casa-2-111/",
      "https://en.wikipedia.org/wiki/CASA_2.111"
    ],
    "image": "img/casa2111.webp"
  },
  {
    "id": "casa2111d1",
    "name": "CASA 2.111D-1 (BR.2I)",
    "role": "Explorador-bombardero (motor Merlin)",
    "type": "reconocimiento",
    "badge": "historic",
    "status": "Histórico",
    "service": "1957-años 60",
    "serviceShort": "1957-años 60",
    "fleet": 0,
    "onOrder": 0,
    "unit": "Grupo 29 (Gando)",
    "description": "Explorador-bombardero con motores Merlin y la designación BR.2I. Llevaba equipo fotográfico en lugar de la casete izquierda de bombas y un cañón MG FF de 20 mm en la torreta del morro, que montaron 14 aviones de serie. Combatió en la guerra de Ifni-Sáhara desde Gando: en mayo de 1957 llegaron seis, un mes después otros seis, y el Grupo 29 llegó a reunir 24.",
    "specsNote": "Misma célula que el resto de CASA 2.111; motores Merlin como el 2.111B. Las fuentes no dan prestaciones propias del BR.2I.",
    "specs": {
      "Tripulación": "5",
      "Envergadura": "22,5 m",
      "Longitud": "16,4 m",
      "Altura": "3,9 m",
      "Motores": "2 × Rolls-Royce Merlin 500-29",
      "Armamento": "1 × cañón MG FF de 20 mm en el morro; carga de bombas reducida"
    },
    "discrepancies": [
      "archivoaereo escribe BR.21, igual que B.21 por B.2I: se sigue BR.2I, como en la ficha del 2.111B.",
      "Los 24 del Grupo 29 en Gando pueden incluir bombarderos B.2I además de BR.2I; la fuente no lo separa."
    ],
    "sources": [
      "https://wp.archivoaereo.com/casa-2-111/",
      "https://en.wikipedia.org/wiki/CASA_2.111"
    ],
    "image": "img/casa2111.webp"
  },
  {
    "id": "casa2111f",
    "name": "CASA 2.111F (T.8D)",
    "role": "Búsqueda y salvamento (SAR)",
    "type": "patrulla",
    "badge": "historic",
    "status": "Histórico",
    "service": "1960",
    "serviceShort": "1960",
    "fleet": 0,
    "onOrder": 0,
    "description": "Conversión de un bombardero CASA 2.111 para búsqueda y salvamento (SAR), hecha en 1960 con la designación T.8D. Fue un ejemplar único.",
    "specsNote": "Misma célula que el resto de CASA 2.111; las fuentes no dan prestaciones propias de esta conversión.",
    "specs": {
      "Envergadura": "22,5 m",
      "Longitud": "16,4 m",
      "Altura": "3,9 m"
    },
    "discrepancies": [
      "Wikipedia llama 2.111F al entrenador de doble mando; archivoaereo, a esta conversión SAR (T.8D). Se sigue archivoaereo."
    ],
    "sources": [
      "https://wp.archivoaereo.com/casa-2-111/",
      "https://en.wikipedia.org/wiki/CASA_2.111"
    ],
    "image": "img/casa2111.webp"
  },
  {
    id: "sm79",
    name: "Savoia-Marchetti SM.79 (B.3)",
    role: "Bombardero medio trimotor",
    type: "bombardero",
    fleet: 0,
    onOrder: 0,
    service: "1937–años 50",
    unit: "Aviación Legionaria (Baleares); después Ejército del Aire",
    status: "Retirado en los años cincuenta",
    badge: "historic",
    image: "img/sm79.webp",
    imageCredit: "Osprey Publishing Ltd",
    description: "Trimotor italiano rápido, uno de los mejores bombarderos medios de su generación. Operó desde Mallorca con la Aviación Legionaria durante la Guerra Civil y los ejemplares supervivientes pasaron al Ejército del Aire tras 1939.",
    specsNote: "Datos aproximados del SM.79 de serie.",
    specs: {
      "Envergadura": "21,20 m",
      "Longitud": "16,20 m",
      "Motores": "3 × Alfa Romeo 126 (780 CV cada uno)",
      "Velocidad máxima": "≈ 430 km/h",
      "Carga de bombas": "Hasta 1.250 kg",
      "Tripulación": "5"
    }
  },

  // ===================== CAZA Y ATAQUE =====================
  {
    "type": "caza",
    "badge": "historic",
    "id": "ha1109j1l",
    "name": "Hispano Aviación HA-1109-J1L",
    "role": "Caza (preserie)",
    "status": "Convertido a HA-1112-K1L",
    "service": "1945–1951",
    "unit": "Hispano Aviación (Sevilla)",
    "totalReceived": 25,
    "description": "Primera versión española del Messerschmitt Bf 109G-2: 25 células de producción alemana a las que se montó el motor Hispano-Suiza 12Z-89 en lugar del Daimler-Benz DB 605A, con hélices VDM o Escher-Wyss. El primero voló el 2 de marzo de 1945. No llegó a usarse operativamente; desde 1951 las 25 células se convirtieron en HA-1112-K1L «Tripala».",
    "specsNote": "Datos del HA-1109-J1L con motor Hispano-Suiza 12Z-89.",
    "specs": {
      "Tripulación": "1",
      "Motor": "Hispano-Suiza 12Z-89",
      "Hélice": "VDM o Escher-Wyss"
    },
    "sources": [
      "https://es.wikipedia.org/wiki/Hispano_Aviaci%C3%B3n_HA-1112",
      "https://en.wikipedia.org/wiki/Hispano_Aviaci%C3%B3n_HA-1112",
      "https://aama.es/wp-content/uploads/2026/03/h3-11-buchon-y-tripala-comp.pdf",
      "https://ejercitodelaireydelespacio.defensa.gob.es/EA/museodelaire/actividades/pieza/2T2020.pdf"
    ],
    "onOrder": 0,
    "fleet": 0,
    "image": "img/ha1109j1l.webp"
  },
  {
    "type": "caza",
    "badge": "historic",
    "id": "ha1112k1l",
    "name": "Hispano Aviación HA-1112-K1L «Tripala» (C.4J)",
    "role": "Caza",
    "status": "Retirado",
    "service": "1951–1965",
    "unit": "Ejército del Aire",
    "totalReceived": 65,
    "description": "Versión armada con el motor Hispano-Suiza 12Z-17 y una hélice tripala de Havilland Hydromatic, que le dio el apodo de «Tripala». Apareció en mayo de 1951. De una serie prevista de 200 solo se fabricaron 40 nuevos, a los que se sumaron los 25 HA-1109-J1L convertidos: 65 en total, con la designación militar C.4J. Como el timón no se cambió y el motor giraba al revés que el alemán, el despegue tendía a irse a la derecha. El Museo de Aeronáutica y Astronáutica conserva un ejemplar.",
    "specsNote": "Datos del HA-1112-K1L.",
    "specs": {
      "Tripulación": "1",
      "Longitud": "8,49 m",
      "Motor": "Hispano-Suiza 12Z-17 (≈ 1.300 CV)",
      "Hélice": "de Havilland Hydromatic tripala",
      "Armamento": "2 cañones Hispano HS-404 de 20 mm y cohetes de 80 mm"
    },
    "sources": [
      "https://es.wikipedia.org/wiki/Hispano_Aviaci%C3%B3n_HA-1112",
      "https://en.wikipedia.org/wiki/Hispano_Aviaci%C3%B3n_HA-1112",
      "https://aama.es/wp-content/uploads/2026/03/h3-11-buchon-y-tripala-comp.pdf",
      "https://ejercitodelaireydelespacio.defensa.gob.es/EA/museodelaire/actividades/pieza/2T2020.pdf",
      "http://fdra-aereo.blogspot.com/2024/03/caza-hispano-aviacion-ha-1109-y-ha-1112.html"
    ],
    "onOrder": 0,
    "fleet": 0,
    "image": "img/ha1112k1l.webp"
  },
  {
    "type": "caza",
    "badge": "historic",
    "id": "buchon",
    "name": "Hispano Aviación HA-1112-M1L «Buchón» (C.4K)",
    "role": "Caza y ataque al suelo",
    "status": "Retirado el 27 de diciembre de 1965",
    "service": "1957–1965",
    "unit": "71 Escuadrón Táctico y 471 Escuadrón",
    "totalReceived": 172,
    "description": "Versión final, con célula del Bf 109G y motor Rolls-Royce Merlin 500-45, el último caza de pistón fabricado en serie en Europa. El abultado carenado inferior del motor le valió el apodo de «Buchón». Se fabricaron 172 entre 1954 y 1958, algunos remotorizando «Tripalas». Entró en servicio en 1957 en el 71 Escuadrón Táctico, combatió como avión de ataque al suelo en la guerra de Ifni (1957-1958) y voló hasta 1965. Muchos aparecieron después en la película «La batalla de Inglaterra».",
    "specsNote": "Datos del HA-1112-M1L.",
    "specs": {
      "Tripulación": "1",
      "Longitud": "9,00 m",
      "Envergadura": "9,90 m",
      "Motor": "Rolls-Royce Merlin 500-45 (1.600 CV)",
      "Velocidad máxima": "≈ 670 km/h",
      "Armamento": "2 cañones Hispano HS-404/408 de 20 mm y cohetes de 80 mm"
    },
    "sources": [
      "https://es.wikipedia.org/wiki/Hispano_Aviaci%C3%B3n_HA-1112",
      "https://en.wikipedia.org/wiki/Hispano_Aviaci%C3%B3n_HA-1112",
      "https://aama.es/wp-content/uploads/2026/03/h3-11-buchon-y-tripala-comp.pdf",
      "https://ejercitodelaireydelespacio.defensa.gob.es/EA/museodelaire/actividades/pieza/2T2020.pdf",
      "https://www.defensa.com/espana/museo-aire-madrid-acoge-presentacion-asociacion-cultural-buchon"
    ],
    "onOrder": 0,
    "fleet": 0,
    "image": "img/buchon.webp"
  },
  {
    "type": "caza",
    "badge": "historic",
    "id": "ha1110k1l",
    "name": "Hispano Aviación HA-1110-K1L",
    "role": "Entrenador biplaza",
    "status": "Convertido después a HA-1112-M4L",
    "service": "años 50",
    "unit": "Ejército del Aire",
    "description": "Versión biplaza de entrenamiento con la cabina alargada para dos tripulantes en tándem y el motor Hispano-Suiza del «Tripala». Según la mayoría de las fuentes se construyó uno, que se usó operativamente; otras hablan de dos prototipos. Después se remotorizó con un Merlin y pasó a ser un HA-1112-M4L.",
    "specsNote": "Datos del HA-1110-K1L con motor Hispano-Suiza.",
    "specs": {
      "Tripulación": "2 (en tándem)",
      "Motor": "Hispano-Suiza 12Z"
    },
    "sources": [
      "https://es.wikipedia.org/wiki/Hispano_Aviaci%C3%B3n_HA-1112",
      "https://en.wikipedia.org/wiki/Hispano_Aviaci%C3%B3n_HA-1112",
      "https://aama.es/wp-content/uploads/2026/03/h3-11-buchon-y-tripala-comp.pdf",
      "https://ejercitodelaireydelespacio.defensa.gob.es/EA/museodelaire/actividades/pieza/2T2020.pdf",
      "https://www.secretprojects.co.uk/goto/post?id=530430"
    ],
    "onOrder": 0,
    "fleet": 0,
    "image": "img/ha1110k1l.webp"
  },
  {
    "type": "caza",
    "badge": "historic",
    "id": "ha1112m4l",
    "name": "Hispano Aviación HA-1112-M4L",
    "role": "Entrenador biplaza",
    "status": "Retirado",
    "service": "años 50–1965",
    "unit": "471 Escuadrón",
    "description": "Entrenador biplaza con motor Rolls-Royce Merlin, el equivalente de dos plazas del «Buchón». Se construyó uno y se convirtió otro a partir del HA-1110-K1L. Se usaron en la instrucción de los pilotos del Buchón en el 471 Escuadrón.",
    "specsNote": "Datos del HA-1112-M4L con motor Merlin.",
    "specs": {
      "Tripulación": "2 (en tándem)",
      "Motor": "Rolls-Royce Merlin 500-45 (1.600 CV)"
    },
    "sources": [
      "https://es.wikipedia.org/wiki/Hispano_Aviaci%C3%B3n_HA-1112",
      "https://en.wikipedia.org/wiki/Hispano_Aviaci%C3%B3n_HA-1112",
      "https://aama.es/wp-content/uploads/2026/03/h3-11-buchon-y-tripala-comp.pdf",
      "https://ejercitodelaireydelespacio.defensa.gob.es/EA/museodelaire/actividades/pieza/2T2020.pdf",
      "https://warmachinesdrawn.blogspot.com/2018/09/hispano-aviacion-ha-1110-ha-1111.html"
    ],
    "onOrder": 0,
    "fleet": 0,
    "image": "img/ha1112m4l.webp"
  },
  {
    id: "superSaeta",
    name: "Hispano HA-220 Super Saeta (A.10)",
    role: "Ataque ligero",
    type: "ataque",
    fleet: 0,
    onOrder: 0,
    service: "1970–1981",
    unit: "Ala 214 (Gando) y destacamentos en el Sáhara",
    status: "Retirado en 1981",
    badge: "historic",
    image: "img/supersaeta.webp",
    description: "Versión monoplaza de ataque del HA-200 Saeta, el primer reactor diseñado y construido en España por el equipo de Willy Messerschmitt en Hispano Aviación. Operó en Canarias y el Sáhara en apoyo cercano.",
    specsNote: "Datos aproximados del HA-220.",
    specs: {
      "Envergadura": "10,42 m",
      "Longitud": "8,97 m",
      "Motores": "2 × Turbomeca Marboré VI",
      "Velocidad máxima": "≈ 690 km/h",
      "Armamento": "2 cañones de 20 mm, cohetes y bombas",
      "Tripulación": "1"
    }
  },
  {
    id: "f4c",
    name: "McDonnell Douglas F-4C Phantom II (C.12)",
    role: "Caza pesado biplaza",
    type: "caza",
    fleet: 0,
    onOrder: 0,
    service: "1971–1989",
    unit: "Ala 12 (Torrejón)",
    status: "Retirado en 1989",
    badge: "historic",
    image: "img/f4c.webp",
    description: "Llegaron 36 F-4C procedentes de la USAF a partir de 1971. Fue el avión de combate más potente de España en los años setenta y el primero capaz de repostar en vuelo de forma operativa. Lo sustituyó el EF-18 Hornet.",
    specsNote: "Datos aproximados del F-4C.",
    specs: {
      "Envergadura": "11,70 m",
      "Longitud": "17,76 m",
      "Motores": "2 × General Electric J79-GE-15",
      "Velocidad máxima": "Mach 2,2",
      "Armamento": "AIM-7 Sparrow, AIM-9 Sidewinder, bombas y cañón en contenedor",
      "Tripulación": "2"
    }
  },
  {
    "type": "caza",
    "badge": "historic",
    "id": "miragef1ce",
    "name": "Dassault Mirage F1CE (C.14A)",
    "role": "Interceptor monoplaza",
    "status": "Modernizado a F1M",
    "service": "1975–años 90",
    "unit": "Ala 14 (Albacete)",
    "totalReceived": 45,
    "description": "Versión de exportación para España del Mirage F1C, el interceptor francés que sucedió al Mirage III. Los primeros 15 llegaron a la Base Aérea de Los Llanos (Albacete) el 18 de junio de 1975, procedentes de Mont de Marsan, y con ellos se formó el Ala 14. Se recibieron 45 en total. Llevaban el radar Cyrano IV y 4.300 litros de combustible interno. La mayoría pasaron después al estándar F1M.",
    "specsNote": "Datos del F1CE (configuración F1C).",
    "specs": {
      "Tripulación": "1",
      "Longitud": "15,30 m",
      "Envergadura": "8,40 m",
      "Altura": "4,50 m",
      "Motor": "SNECMA Atar 9K-50 (70,2 kN con poscombustión)",
      "Velocidad máxima": "Mach 2,2",
      "Techo de servicio": "20.000 m",
      "Peso vacío": "7.400 kg",
      "Peso máx. despegue": "16.200 kg",
      "Combustible interno": "4.300 l",
      "Armamento": "2 cañones DEFA 553 de 30 mm; misiles Matra Super 530 y AIM-9 Sidewinder"
    },
    "sources": [
      "https://www.defensa.com/ayer-noticia/los-mirage-f1-de-los-llanos",
      "https://www.defensa.com/reportajes/llanos-casa-ultimos-mirage-espanoles",
      "https://aama.es/wp-content/uploads/2026/09/pc05-f-1.pdf",
      "https://es.wikipedia.org/wiki/Dassault_Mirage_F1",
      "https://www.targeta.co.uk/albacete.htm",
      "https://ejercitodelaireydelespacio.defensa.gob.es/EA/ejercitodelaire/es/Actualidad/Noticias/Noticia/89eb371d-4c30-11f0-9e08-005056a2cb59/"
    ],
    "onOrder": 0,
    "fleet": 0,
    "image": "img/miragef1ce.webp"
  },
  {
    "type": "caza",
    "badge": "historic",
    "id": "miragef1be",
    "name": "Dassault Mirage F1BE (CE.14A)",
    "role": "Biplaza de entrenamiento",
    "status": "Modernizado parcialmente (F1BM)",
    "service": "1980–años 90",
    "unit": "Ala 14 (Albacete)",
    "totalReceived": 6,
    "description": "Versión biplaza de entrenamiento del F1 para España. Los seis F1BE (CE.14-26 a CE.14-31) se entregaron entre noviembre de 1980 y noviembre de 1981, con el tercer lote. La segunda cabina alarga el avión unos 30 cm respecto al F1CE y le resta 450 litros de combustible. Más tarde recibieron una modernización parcial.",
    "specsNote": "Datos del F1BE: célula del F1C alargada unos 30 cm por la segunda cabina.",
    "specs": {
      "Tripulación": "2 (alumno e instructor)",
      "Longitud": "≈ 15,60 m (unos 30 cm más que el F1CE)",
      "Envergadura": "8,40 m",
      "Altura": "4,50 m",
      "Motor": "SNECMA Atar 9K-50 (70,2 kN con poscombustión)",
      "Velocidad máxima": "Mach 2,2",
      "Techo de servicio": "20.000 m",
      "Combustible interno": "≈ 3.850 l (450 l menos que el F1CE)"
    },
    "sources": [
      "https://www.defensa.com/ayer-noticia/los-mirage-f1-de-los-llanos",
      "https://www.defensa.com/reportajes/llanos-casa-ultimos-mirage-espanoles",
      "https://aama.es/wp-content/uploads/2026/09/pc05-f-1.pdf",
      "https://es.wikipedia.org/wiki/Dassault_Mirage_F1",
      "https://www.targeta.co.uk/albacete.htm",
      "https://www.taringa.net/+militares_en_t/los-mirage-f1-espanoles-hasta-el-f-1m-actual_16gl5c"
    ],
    "onOrder": 0,
    "fleet": 0,
    "image": "img/miragef1be.webp"
  },
  {
    "type": "caza",
    "badge": "historic",
    "id": "miragef1ee",
    "name": "Dassault Mirage F1EE (C.14B)",
    "role": "Caza polivalente monoplaza",
    "status": "Modernizado a F1M",
    "service": "1982–años 90",
    "unit": "462 Escuadrón, Ala 46 (Gando)",
    "totalReceived": 22,
    "description": "Versión más avanzada del F1 para España, de la familia F1E. Los 22 F1EE (C.14B-52 a C.14B-73) se entregaron entre febrero de 1982 y abril de 1983 y se destinaron al 462 Escuadrón de Gando. Llegaron con plataforma inercial SAGEM-Kearfott, HUD, radar Cyrano IV digital y pértiga fija de reabastecimiento en vuelo. Por el espacio del inercial llevaban 200 litros menos de combustible que el F1CE. Después se modernizaron a F1M.",
    "specsNote": "Datos del F1EE.",
    "specs": {
      "Tripulación": "1",
      "Longitud": "15,30 m",
      "Envergadura": "8,40 m",
      "Altura": "4,50 m",
      "Motor": "SNECMA Atar 9K-50 (70,2 kN con poscombustión)",
      "Velocidad máxima": "Mach 2,2",
      "Techo de servicio": "20.000 m",
      "Combustible interno": "4.100 l",
      "Equipo": "Inercial SAGEM-Kearfott, HUD, pértiga fija de reabastecimiento",
      "Armamento": "2 cañones DEFA 553 de 30 mm; misiles aire-aire"
    },
    "sources": [
      "https://www.defensa.com/ayer-noticia/los-mirage-f1-de-los-llanos",
      "https://www.defensa.com/reportajes/llanos-casa-ultimos-mirage-espanoles",
      "https://aama.es/wp-content/uploads/2026/09/pc05-f-1.pdf",
      "https://es.wikipedia.org/wiki/Dassault_Mirage_F1",
      "https://www.targeta.co.uk/albacete.htm",
      "https://gacetaeronautica.com/gaceta/wp-101/?p=5852",
      "https://maquetas.mforos.com/2065625/13019553-sobre-los-mirage-f-1-espanoles/"
    ],
    "onOrder": 0,
    "fleet": 0,
    "image": "img/miragef1ee.webp"
  },
  {
    "type": "caza",
    "badge": "historic",
    "id": "miragef1eda",
    "name": "Dassault Mirage F1EDA ex-Catar (C.14C)",
    "role": "Caza polivalente monoplaza",
    "status": "Retirado en 2002 (no modernizado)",
    "service": "1994–2002",
    "unit": "Ala 11 (Manises) · después Ala 14 (Albacete)",
    "totalReceived": 11,
    "description": "Monoplazas F1EDA comprados de segunda mano a la Fuerza Aérea de Catar (C.14-74 a C.14-84) para suplir las pérdidas de la flota y sustituir a los Mirage III del Ala 11 en Manises. Volaron en el Ala 11 hasta el cierre de la base de Manises y después en Los Llanos. Como su modernización resultaba demasiado cara, no pasaron al estándar F1M: se retiraron en 2002 y algunos se canibalizaron para repuestos.",
    "specsNote": "Datos del F1EDA (familia F1E de exportación).",
    "specs": {
      "Tripulación": "1",
      "Longitud": "15,30 m",
      "Envergadura": "8,40 m",
      "Altura": "4,50 m",
      "Motor": "SNECMA Atar 9K-50 (70,2 kN con poscombustión)",
      "Velocidad máxima": "Mach 2,2",
      "Techo de servicio": "20.000 m",
      "Armamento": "2 cañones DEFA 553 de 30 mm; misiles aire-aire"
    },
    "sources": [
      "https://www.defensa.com/ayer-noticia/los-mirage-f1-de-los-llanos",
      "https://www.defensa.com/reportajes/llanos-casa-ultimos-mirage-espanoles",
      "https://aama.es/wp-content/uploads/2026/09/pc05-f-1.pdf",
      "https://es.wikipedia.org/wiki/Dassault_Mirage_F1",
      "https://www.targeta.co.uk/albacete.htm"
    ],
    "onOrder": 0,
    "fleet": 0,
    "image": "img/miragef1eda.webp"
  },
  {
    "type": "caza",
    "badge": "historic",
    "id": "miragef1dda",
    "name": "Dassault Mirage F1DDA ex-Catar (CE.14C)",
    "role": "Biplaza de entrenamiento",
    "status": "Retirado en 2002 (no modernizado)",
    "service": "1994–2002",
    "unit": "Ala 11 (Manises) · después Ala 14 (Albacete)",
    "totalReceived": 2,
    "description": "Los dos biplazas (CE.14-85 y CE.14-86) que llegaron con los F1EDA de Catar. Sirvieron para la instrucción en el Ala 11 y siguieron la misma suerte que los monoplazas cataríes: no se modernizaron y se retiraron en 2002.",
    "specsNote": "Datos del F1DDA, biplaza de exportación para Catar.",
    "specs": {
      "Tripulación": "2 (alumno e instructor)",
      "Envergadura": "8,40 m",
      "Altura": "4,50 m",
      "Motor": "SNECMA Atar 9K-50 (70,2 kN con poscombustión)",
      "Velocidad máxima": "Mach 2,2",
      "Techo de servicio": "20.000 m"
    },
    "sources": [
      "https://www.defensa.com/ayer-noticia/los-mirage-f1-de-los-llanos",
      "https://www.defensa.com/reportajes/llanos-casa-ultimos-mirage-espanoles",
      "https://aama.es/wp-content/uploads/2026/09/pc05-f-1.pdf",
      "https://es.wikipedia.org/wiki/Dassault_Mirage_F1",
      "https://www.targeta.co.uk/albacete.htm"
    ],
    "onOrder": 0,
    "fleet": 0,
    "image": "img/miragef1dda.webp"
  },
  {
    "type": "caza",
    "badge": "historic",
    "id": "miragef1c",
    "name": "Dassault Mirage F1C ex-Armée de l'Air (C.14A)",
    "role": "Interceptor monoplaza",
    "status": "Modernizado a F1M",
    "service": "1994–años 2000",
    "unit": "Ala 14 (Albacete)",
    "totalReceived": 4,
    "description": "Cuatro F1C excedentes de la Fuerza Aérea francesa (C.14-88 a C.14-91), entregados entre 1994 y 1995 para cubrir la falta de aviones. Eran los Mirage F1 más antiguos del Ejército del Aire, pero sí entraron en el programa de modernización y pasaron al estándar F1M.",
    "specsNote": "Datos del F1C francés.",
    "specs": {
      "Tripulación": "1",
      "Longitud": "15,30 m",
      "Envergadura": "8,40 m",
      "Altura": "4,50 m",
      "Motor": "SNECMA Atar 9K-50 (70,2 kN con poscombustión)",
      "Velocidad máxima": "Mach 2,2",
      "Techo de servicio": "20.000 m",
      "Armamento": "2 cañones DEFA 553 de 30 mm; misiles aire-aire"
    },
    "sources": [
      "https://www.defensa.com/ayer-noticia/los-mirage-f1-de-los-llanos",
      "https://www.defensa.com/reportajes/llanos-casa-ultimos-mirage-espanoles",
      "https://aama.es/wp-content/uploads/2026/09/pc05-f-1.pdf",
      "https://es.wikipedia.org/wiki/Dassault_Mirage_F1",
      "https://www.targeta.co.uk/albacete.htm",
      "https://es.wikipedia.org/wiki/Ej%C3%A9rcito_del_Aire_y_del_Espacio_(Espa%C3%B1a)"
    ],
    "onOrder": 0,
    "fleet": 0,
    "image": "img/miragef1c.webp"
  },
  {
    "type": "caza",
    "badge": "historic",
    "id": "miragef1b",
    "name": "Dassault Mirage F1B ex-Armée de l'Air (CE.14A)",
    "role": "Biplaza de entrenamiento",
    "status": "Retirado con la flota F1",
    "service": "1994–años 2000",
    "unit": "Ala 14 (Albacete)",
    "totalReceived": 1,
    "description": "Un biplaza F1B excedente de la Fuerza Aérea francesa (CE.14-87, código 14-73), entregado junto a los cuatro F1C entre 1994 y 1995.",
    "specsNote": "Datos del F1B francés.",
    "specs": {
      "Tripulación": "2 (alumno e instructor)",
      "Envergadura": "8,40 m",
      "Altura": "4,50 m",
      "Motor": "SNECMA Atar 9K-50 (70,2 kN con poscombustión)",
      "Velocidad máxima": "Mach 2,2",
      "Techo de servicio": "20.000 m"
    },
    "sources": [
      "https://www.defensa.com/ayer-noticia/los-mirage-f1-de-los-llanos",
      "https://www.defensa.com/reportajes/llanos-casa-ultimos-mirage-espanoles",
      "https://aama.es/wp-content/uploads/2026/09/pc05-f-1.pdf",
      "https://es.wikipedia.org/wiki/Dassault_Mirage_F1",
      "https://www.targeta.co.uk/albacete.htm"
    ],
    "onOrder": 0,
    "fleet": 0,
    "image": "img/miragef1b.webp"
  },
  {
    "type": "caza",
    "badge": "historic",
    "id": "miragef1m",
    "name": "Dassault Mirage F1M",
    "role": "Caza polivalente monoplaza (modernizado)",
    "status": "Retirado el 30 de diciembre de 2013",
    "service": "1996–2013",
    "unit": "Ala 14 (Albacete)",
    "description": "Modernización de los F1CE, F1EE y F1C españoles, aprobada por el Consejo de Ministros el 30 de junio de 1995 y terminada a finales de 2001. Incorporó, entre otros equipos, ordenador de misión digital, un sistema inercial láser y cámara de vídeo para el análisis de las misiones, y convirtió al interceptor en un avión multirrol. Se convirtieron 51 monoplazas. El Ala 14 voló el F1 hasta el 30 de diciembre de 2013, cuando lo relevó el Eurofighter.",
    "specsNote": "Célula y motor del F1 de origen; cambian la aviónica y el armamento.",
    "specs": {
      "Tripulación": "1",
      "Longitud": "15,30 m",
      "Envergadura": "8,40 m",
      "Altura": "4,50 m",
      "Motor": "SNECMA Atar 9K-50 (70,2 kN con poscombustión)",
      "Velocidad máxima": "Mach 2,2",
      "Techo de servicio": "20.000 m",
      "Equipo": "Ordenador de misión digital, inercial láser, cámara de vídeo",
      "Armamento": "2 cañones DEFA 553 de 30 mm; misiles aire-aire y armamento aire-suelo"
    },
    "sources": [
      "https://www.defensa.com/ayer-noticia/los-mirage-f1-de-los-llanos",
      "https://www.defensa.com/reportajes/llanos-casa-ultimos-mirage-espanoles",
      "https://aama.es/wp-content/uploads/2026/09/pc05-f-1.pdf",
      "https://es.wikipedia.org/wiki/Dassault_Mirage_F1",
      "https://www.targeta.co.uk/albacete.htm",
      "https://www.microsiervos.com/archivo/aerotrastorno/cazas-ejercito-aire-espaniol-mirage-f1.html",
      "https://www.gacetaeronautica.com/gaceta/wp-101/?p=1418"
    ],
    "onOrder": 0,
    "fleet": 0,
    "image": "img/miragef1m.webp"
  },
  {
    "type": "caza",
    "badge": "historic",
    "id": "miragef1bm",
    "name": "Dassault Mirage F1BM",
    "role": "Biplaza de entrenamiento (modernizado)",
    "status": "Retirado con la flota F1",
    "service": "años 2000–2013",
    "unit": "Ala 14 (Albacete)",
    "totalReceived": 4,
    "description": "Los biplazas españoles solo se modernizaron en parte dentro del programa F1M: cuatro pasaron por él, conservando buena parte de sus equipos originales. Sirvieron para formar a los pilotos del F1M hasta la retirada del modelo en 2013.",
    "specsNote": "Datos del biplaza F1BE de origen.",
    "specs": {
      "Tripulación": "2 (alumno e instructor)",
      "Longitud": "≈ 15,60 m",
      "Envergadura": "8,40 m",
      "Altura": "4,50 m",
      "Motor": "SNECMA Atar 9K-50 (70,2 kN con poscombustión)",
      "Velocidad máxima": "Mach 2,2",
      "Techo de servicio": "20.000 m"
    },
    "sources": [
      "https://www.defensa.com/ayer-noticia/los-mirage-f1-de-los-llanos",
      "https://www.defensa.com/reportajes/llanos-casa-ultimos-mirage-espanoles",
      "https://aama.es/wp-content/uploads/2026/09/pc05-f-1.pdf",
      "https://es.wikipedia.org/wiki/Dassault_Mirage_F1",
      "https://www.targeta.co.uk/albacete.htm"
    ],
    "onOrder": 0,
    "fleet": 0,
    "image": "img/miragef1bm.webp"
  },

  // ===================== VIGILANCIA =====================
  {
    id: "rf4c",
    name: "McDonnell Douglas RF-4C Phantom II (CR.12)",
    role: "Reconocimiento táctico",
    type: "reconocimiento",
    fleet: 0,
    onOrder: 0,
    service: "1978–2002",
    unit: "Ala 12 (Torrejón)",
    status: "Retirado en 2002",
    badge: "historic",
    image: "img/rf4c.webp",
    description: "Versión de reconocimiento fotográfico del Phantom, sin armamento y con cámaras en el morro. Siguió en servicio mucho después de la retirada de los F-4C de caza y fue el último Phantom español.",
    specsNote: "Datos aproximados del RF-4C.",
    specs: {
      "Longitud": "19,17 m",
      "Motores": "2 × General Electric J79-GE-15",
      "Velocidad máxima": "Mach 2,2",
      "Equipo": "Cámaras ópticas e infrarrojas, radar de barrido lateral",
      "Tripulación": "2"
    }
  },
  {
    "id": "p3a",
    "name": "Lockheed P-3A Orion (P.3A)",
    "role": "Patrulla marítima y lucha antisubmarina",
    "type": "patrulla",
    "badge": "historic",
    "status": "Retirado en 2017",
    "service": "1973–2017",
    "unit": "221 Escuadrón (Jerez) · después Grupo 22, Ala 11 (Morón)",
    "totalReceived": 3,
    "description": "Primera versión del Orion. España compró tres P-3A a Estados Unidos en 1973 y desde finales de 1978 alquiló otros cuatro, devueltos cuando llegaron los P-3B noruegos. En 1977 se perdió uno en un accidente en el que murieron sus 13 tripulantes. Al cerrar la base de Jerez en 1992, los Orion pasaron a Morón. El último, el P.3A-01, hizo su último vuelo el 14 de noviembre de 2017 rumbo al Museo de Aeronáutica y Astronáutica.",
    "specsNote": "Datos del P-3A.",
    "specs": {
      "Tripulación": "Hasta 11",
      "Longitud": "35,61 m",
      "Envergadura": "30,37 m",
      "Altura": "10,27 m",
      "Motores": "4 × Allison T56-A-10W",
      "Armamento": "Torpedos, cargas de profundidad y sonoboyas"
    },
    "sources": [
      "https://aeronavesmilitaresespanolas.com/p-3-orion-ejercito-del-aire/",
      "https://www.key.aero/es/article/espana-se-enfrenta-un-largo-vacio-de-capacidades-tras-la-retirada-del-p-3m-orion",
      "https://alejandro-8.blogspot.com/2023/03/analisis-de-horas-de-vuelo-de-la-flota.html",
      "https://en.wikipedia.org/wiki/List_of_Lockheed_P-3_Orion_variants",
      "https://www.aerotendencias.com/aviacion-militar-c/41801-el-ejercito-del-aire-da-de-baja-al-ultimo-p-3-orion-en-servicio-desde-1972/"
    ],
    "onOrder": 0,
    "fleet": 0,
    "image": "img/p3a.webp"
  },
  {
    "id": "p3b",
    "name": "Lockheed P-3B Orion (P.3B)",
    "role": "Patrulla marítima y lucha antisubmarina",
    "type": "patrulla",
    "badge": "historic",
    "status": "Modernizado a P-3M",
    "service": "1988–años 2000",
    "unit": "221 Escuadrón · Grupo 22, Ala 11 (Morón)",
    "totalReceived": 5,
    "description": "En noviembre de 1988 España compró cinco P-3B de segunda mano a la Real Fuerza Aérea Noruega para completar la flota de P-3A. El P-3B es la segunda versión de serie del Orion, con motores T56-A-14 más potentes y equipos de detección submarina mejorados. La mayoría se modernizaron después al estándar P-3M.",
    "specsNote": "Datos del P-3B.",
    "specs": {
      "Tripulación": "Hasta 11",
      "Longitud": "35,61 m",
      "Envergadura": "30,37 m",
      "Altura": "10,27 m",
      "Motores": "4 × Allison T56-A-14",
      "Armamento": "Torpedos, cargas de profundidad y sonoboyas"
    },
    "sources": [
      "https://aeronavesmilitaresespanolas.com/p-3-orion-ejercito-del-aire/",
      "https://www.key.aero/es/article/espana-se-enfrenta-un-largo-vacio-de-capacidades-tras-la-retirada-del-p-3m-orion",
      "https://alejandro-8.blogspot.com/2023/03/analisis-de-horas-de-vuelo-de-la-flota.html",
      "https://en.wikipedia.org/wiki/List_of_Lockheed_P-3_Orion_variants",
      "https://es.wikipedia.org/wiki/Lockheed_P-3_Orion"
    ],
    "onOrder": 0,
    "fleet": 0,
    "image": "img/p3b.webp"
  },
  {
    "id": "p3orion",
    "name": "Lockheed P-3M Orion (P.3M)",
    "role": "Patrulla marítima y lucha antisubmarina",
    "type": "patrulla",
    "badge": "historic",
    "status": "Retirado el 16 de diciembre de 2022",
    "service": "años 2000–2022",
    "unit": "221 Escuadrón · Grupo 22, Ala 11 (Morón)",
    "description": "Modernización española de los P-3B (la M es de modernizado). Durante casi dos décadas fue el avión antisubmarino del Ejército del Aire y participó en la operación Atalanta contra la piratería en el Índico. El primero se retiró el 20 de enero de 2021, el segundo el 25 de abril de 2022 y el último, el P.3M-12 (22-35), el 16 de diciembre de 2022. Su retirada dejó al Ejército del Aire sin capacidad antisubmarina hasta la llegada del C295 MPA.",
    "specsNote": "Datos del P-3M (célula P-3B modernizada).",
    "specs": {
      "Tripulación": "Hasta 11",
      "Longitud": "35,61 m",
      "Envergadura": "30,37 m",
      "Altura": "10,27 m",
      "Motores": "4 × Allison T56-A-14",
      "Peso máx. despegue": "63.000 kg",
      "Armamento": "Torpedos, cargas de profundidad y sonoboyas"
    },
    "sources": [
      "https://aeronavesmilitaresespanolas.com/p-3-orion-ejercito-del-aire/",
      "https://www.key.aero/es/article/espana-se-enfrenta-un-largo-vacio-de-capacidades-tras-la-retirada-del-p-3m-orion",
      "https://alejandro-8.blogspot.com/2023/03/analisis-de-horas-de-vuelo-de-la-flota.html",
      "https://en.wikipedia.org/wiki/List_of_Lockheed_P-3_Orion_variants"
    ],
    "onOrder": 0,
    "fleet": 0,
    "image": "img/p3orion.webp"
  },

  // ===================== TRANSPORTE =====================
  {
    "id": "c130h",
    "name": "Lockheed C-130H Hercules (T.10)",
    "role": "Transporte táctico",
    "type": "transporte",
    "badge": "historic",
    "status": "Retirado a finales de 2020",
    "service": "1973–2020",
    "unit": "301 Escuadrón · después 311 Escuadrón, Ala 31 (Zaragoza)",
    "totalReceived": 7,
    "description": "El primer C-130H, el T.10-01, llegó a la Base Aérea de Zaragoza el 18 de diciembre de 1973 para el recién creado 301 Escuadrón, origen del Ala 31. En 1976 se entregaron otros tres. Durante casi medio siglo fue el puente aéreo de las misiones españolas en el exterior. El Ala 31 lo despidió el 21 de diciembre de 2020 y voló hasta final de ese año, cuando lo sustituyó el A400M.",
    "specsNote": "Datos del C-130H.",
    "specs": {
      "Tripulación": "5 (2 pilotos, navegante, mecánico de vuelo y jefe de carga)",
      "Longitud": "29,79 m",
      "Envergadura": "40,41 m",
      "Altura": "11,66 m",
      "Motores": "4 × Allison T56-A-15 (4.591 shp cada uno)",
      "Peso máx. despegue": "70.305 kg",
      "Capacidad": "92 soldados o 64 paracaidistas; 74 camillas"
    },
    "sources": [
      "https://www.defensa.com/espana/ala-31-ejercito-aire-espacio",
      "https://www.defensa.com/espana/adios-c-130-hercules-tras-47-anos-ejercito-aire",
      "https://museoaeronautico.dgac.gob.cl/2020/12/24/73-ejercito-del-aire-de-espana-despide-a-sus-aviones-hercules-c-130/",
      "https://es.wikipedia.org/wiki/Lockheed_C-130_Hercules"
    ],
    "onOrder": 0,
    "fleet": 0,
    "image": "img/c130h.webp"
  },
  {
    "id": "kc130h",
    "name": "Lockheed KC-130H Hercules (TK.10)",
    "role": "Cisterna y transporte",
    "type": "cisterna",
    "badge": "historic",
    "status": "Retirado a finales de 2020",
    "service": "1976–2020",
    "unit": "312 Escuadrón, Ala 31 (Zaragoza)",
    "totalReceived": 5,
    "description": "Versión cisterna del Hercules, con dos góndolas de manguera y cesta bajo las alas, que también podía hacer transporte. Los tres primeros llegaron a Zaragoza en enero de 1976 y la flota llegó a cinco. Repostaron en vuelo a los Mirage F1, Phantom y Hornet españoles durante más de cuatro décadas, hasta su retirada junto al resto de Hercules a finales de 2020.",
    "specsNote": "Datos del KC-130H.",
    "specs": {
      "Tripulación": "5 o más (con operador de reabastecimiento)",
      "Longitud": "29,79 m",
      "Envergadura": "40,41 m",
      "Altura": "11,66 m",
      "Motores": "4 × Allison T56-A-15 (4.591 shp cada uno)",
      "Reabastecimiento": "2 góndolas subalares de manguera y cesta"
    },
    "sources": [
      "https://www.defensa.com/espana/ala-31-ejercito-aire-espacio",
      "https://www.defensa.com/espana/adios-c-130-hercules-tras-47-anos-ejercito-aire",
      "https://museoaeronautico.dgac.gob.cl/2020/12/24/73-ejercito-del-aire-de-espana-despide-a-sus-aviones-hercules-c-130/",
      "https://es.wikipedia.org/wiki/Lockheed_C-130_Hercules",
      "https://www.gacetaeronautica.com/gaceta/wp-101/ejercito-del-aire-bodas-de-oro-del-ala-31/"
    ],
    "onOrder": 0,
    "fleet": 0,
    "image": "img/kc130h.webp"
  },
  {
    "id": "c130h30",
    "name": "Lockheed C-130H-30 Hercules (TL.10)",
    "role": "Transporte táctico (fuselaje largo)",
    "type": "transporte",
    "badge": "historic",
    "status": "Retirado a finales de 2020",
    "service": "1988–2020",
    "unit": "311 Escuadrón, Ala 31 (Zaragoza)",
    "totalReceived": 1,
    "description": "Versión alargada del C-130H. España incorporó uno en 1988, el TL.10-01, para sustituir a un Hercules perdido en un accidente en 1980. Voló en el 311 Escuadrón junto a los C-130H hasta la retirada de la flota a finales de 2020.",
    "specsNote": "Datos del C-130H-30 (fuselaje 4,57 m más largo que el C-130H).",
    "specs": {
      "Tripulación": "5",
      "Longitud": "34,37 m",
      "Envergadura": "40,41 m",
      "Altura": "11,66 m",
      "Motores": "4 × Allison T56-A-15 (4.591 shp cada uno)",
      "Capacidad": "128 soldados o 92 paracaidistas"
    },
    "sources": [
      "https://www.defensa.com/espana/ala-31-ejercito-aire-espacio",
      "https://www.defensa.com/espana/adios-c-130-hercules-tras-47-anos-ejercito-aire",
      "https://museoaeronautico.dgac.gob.cl/2020/12/24/73-ejercito-del-aire-de-espana-despide-a-sus-aviones-hercules-c-130/",
      "https://es.wikipedia.org/wiki/Lockheed_C-130_Hercules",
  {
    "id": "cn235t19a",
    "name": "CASA CN-235-10M (T.19A)",
    "role": "Transporte de autoridades",
    "type": "transporte",
    "badge": "historic",
    "status": "Convertidos a TR.19A en 2007-2008",
    "service": "1989–2007",
    "unit": "Ala 35 (Getafe)",
    "totalReceived": 2,
    "description": "Los dos primeros CN235 del Ejército del Aire fueron de la serie 10 (CN-235-10M) y se configuraron para transporte de autoridades con la designación T.19A. El TR19A-01 se entregó al Ala 35 en 1989. Hacia 2007-2008 ambos se transformaron para fotografía aérea y pasaron a ser TR.19A.",
    "specsNote": "Datos del CN-235 serie 10.",
    "specs": {
      "Tripulación": "2 pilotos y tripulación de cabina",
      "Envergadura": "25,81 m",
      "Motores": "2 × General Electric CT7-7A"
    },
    "sources": [
      "https://aeronavesmilitaresespanolas.com/cn-235-ejercito-del-aire/",
      "https://www.wikiwand.com/es/CASA_CN-235",
      "http://www.ejercitodelaire.mde.es/EA/ejercitodelaire/es/organizacion/unidades/unidad/Centro-Cartografico-y-Fotografico-CECAF/"
    ],
    "onOrder": 0,
    "fleet": 0,
    "image": "img/cn235t19a.webp"
  },
  {
    "id": "cn235tr19a",
    "name": "CASA CN-235-10M (TR.19A)",
    "role": "Fotogrametría y cartografía",
    "type": "reconocimiento",
    "badge": "historic",
    "status": "Retirado en 2022",
    "service": "2008–2022",
    "unit": "403 Escuadrón, CECAF (Cuatro Vientos)",
    "totalReceived": 2,
    "description": "Los dos CN-235-10M VIP convertidos en aviones de aerofotografía para el Centro Cartográfico y Fotográfico (CECAF), con el indicativo del 403 Escuadrón. Hacían fotogrametría y cartografía para las Fuerzas Armadas. El TR19A-01 voló por última vez el 28 de julio de 2022.",
    "specsNote": "Célula del CN-235 serie 10 con equipo fotográfico.",
    "specs": {
      "Envergadura": "25,81 m",
      "Motores": "2 × General Electric CT7-7A",
      "Equipo": "Cámaras de fotogrametría"
    },
    "sources": [
      "https://aeronavesmilitaresespanolas.com/cn-235-ejercito-del-aire/",
      "https://www.wikiwand.com/es/CASA_CN-235",
      "http://www.ejercitodelaire.mde.es/EA/ejercitodelaire/es/organizacion/unidades/unidad/Centro-Cartografico-y-Fotografico-CECAF/"
    ],
    "onOrder": 0,
    "fleet": 0,
    "image": "img/cn235tr19a.webp"
  },
  {
    "id": "a330t24",
    "name": "Airbus A330-200 (T.24)",
    "role": "Transporte estratégico",
    "type": "transporte",
    "badge": "historic",
    "status": "Convertidos a A330 MRTT (TK.24)",
    "service": "2021–2026",
    "unit": "45 Grupo · Ala 45 (Torrejón)",
    "totalReceived": 3,
    "description": "Los tres A330-200 que Defensa compró a Iberia empezaron volando como transportes sin convertir, con la designación T.24, para recuperar cuanto antes la capacidad de transporte estratégico. El primero se recibió en noviembre de 2021 y el 16 de diciembre hizo su primer vuelo oficial. Después fueron pasando por Getafe para su conversión a cisterna; el último T.24, que había sido el primero en llegar, se entregó como TK.24-01 el 20 de octubre de 2026.",
    "specsNote": "Datos del A330-200 sin convertir.",
    "specs": {
      "Longitud": "58,82 m",
      "Envergadura": "60,30 m",
      "Altura": "17,39 m",
      "Motores": "2 × Rolls-Royce Trent 772B"
    },
    "sources": [
      "https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/defensa/Paginas/2022/250222-airbus_a330.aspx",
      "https://www.defensa.com/espana/ejercito-aire-espanol-incorporara-primer-a330-destinado-vuelo",
      "https://www.autonocion.com/a330-mrtt-getafe-avion-cisterna-ejercito-del-aire/",
      "https://scramble.nl/military-news/first-eda-airbus-a330"
    ],
    "onOrder": 0,
    "fleet": 0,
    "image": "img/a330t24.webp"
  }
],
    "onOrder": 0,
    "fleet": 0,
    "image": "img/c130h30.webp"
  }
);
