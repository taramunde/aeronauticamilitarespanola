# Alas de España — Piloto de 10 fichas (plantilla v0.1)

Objetivo: validar la plantilla del formato ampliado con 10 casos difíciles antes de escalar a las 708 filas del índice maestro. IDs del índice; datos a diciembre de 2026; huecos y discrepancias declarados, nunca inventados.

## Plantilla v0.1

**Obligatorios:** id, nombre, ejército, categoría, rol, fabricante, país de origen, modelo, subvariante, estado, condición, años de servicio en España (o «en pedido»), descripción (~100 palabras), especificaciones (~11-14 clave-valor métricas, coma decimal), fuentes. **Opcionales según consten:** designación española, apodo, subcategoría, total recibido, en servicio/en pedido (dic-2026), unidades, bases, nota de variante, imagen (URL directa y de origen, crédito, licencia, española/genérica). **Listas cerradas:** ejército {Aire, Armada, Tierra, INTA/industria}; categoría {Combate, Vigilancia e inteligencia, Transporte y apoyo, Enseñanza, Helicópteros, Drones/UAV, Globos y dirigibles}; estado {en servicio, en pedido, histórico, prototipo}; condición {serie, prototipo, capturado, alquilado/cedido, unidad extranjera, suministro extranjero, fabricación bajo licencia, modernización, en pedido} (combinable con «;»). **Separación:** bloque «Subvariante» (fabricante, especificaciones) frente a bloque «Servicio en España» (años, totales, unidades, descripción). **Esquema CSV:** una fila por ficha; especificaciones serializadas en `especificaciones_json`; imagen aplanada en columnas `imagen_*`; listas separadas por « | ». JSON: mismo contenido, objetos anidados.

## 1. Eurofighter Typhoon (C.16) — AE-519

*Caso que valida: caza actual con subvariantes.*

![Eurofighter Typhoon](https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Eurofighter_Typhoon_in_Madrid_%28Spain%29_02.jpg/960px-Eurofighter_Typhoon_in_Madrid_%28Spain%29_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail&_=20211026011547)

**DEFENSA AÉREA Y ATAQUE** · Aire · Ejército del Aire y del Espacio (Ala 11, Ala 14 y Ala 46) · Combate / caza polivalente monoplaza · Estado: en servicio · Condición: serie

### Servicio en España

- Años: 2003-actualidad (flota; monoplazas operativos en Morón desde 2004) · Total recibido: 59 · En servicio (dic-2026): 56 monoplazas (cálculo propio: 69 Eurofighter en servicio según Airbus a finales de 2026 menos 13 biplazas CE.16 supervivientes; no consta cifra oficial desagregada por plaza) · En pedido: 0
- Unidades: ['Ala 11 (111 y 113 Escuadrones)', 'Ala 14 (141 y 142 Escuadrones)', 'Ala 46 (462 Escuadrón, desde junio de 2026)'] · Bases: ['Base Aérea de Morón (Sevilla)', 'Base Aérea de Albacete / Los Llanos', 'Base Aérea de Gando (Gran Canaria)']

El C.16 es el caza polivalente monoplaza del Ejército del Aire y del Espacio y, junto al biplaza CE.16, columna vertebral de la defensa aérea española. España recibió 73 Eurofighter de las Tranches 1, 2 y 3 entre 2003 y 2020, de ellos 59 monoplazas, ensamblados y probados en Getafe. Opera desde Morón y Albacete, donde relevó al Mirage F1, y desde junio de 2026 también desde Gando, sustituyendo al F-18 en Canarias con aviones Tranche 3 ya en servicio. Participa en la policía aérea de la OTAN en el Báltico y el flanco oriental. Los 45 Halcón I/II Tranche 4 en pedido son otra subvariante.

*Nota de variante: DECISIÓN A VALIDAR: la fila AE-519 agrupa los monoplazas Tranche 1, 2 y 3 por compartir designación C.16 y misión, pese a diferencias de aviónica y capacidades (la T1, modernizada, es más limitada aire-superficie; T2/T3 incorporan de serie sistemas como PIRATE y plena capacidad Meteor). Especificaciones del monoplaza común a las tres tranches. El biplaza CE.16 (14 recibidos) y los Halcón I/II Tranche 4/4+ (45 en pedido: 37 monoplazas y 8 biplazas, primer vuelo del primer Halcón I, biplaza, el 3-12-2026 en Getafe, sin entrega constatada a 24-12-2026) quedan fuera de esta ficha.*

### Subvariante

- Fabricante: Eurofighter GmbH (consorcio Airbus, BAE Systems y Leonardo; montaje final español en Getafe) (Europa (Alemania, España, Italia y Reino Unido)) · Modelo: Eurofighter Typhoon · Subvariante: EF2000 monoplaza Tranche 1/2/3 (agrupadas en una sola fila del índice)

| Especificación | Valor |
|---|---|
| alcance | 2.900 km; traslado hasta 3.790 km con depósitos externos (ficha oficial española: 3.500 km de distancia) |
| altura | 5,28 m (ficha oficial española: 5,29 m) |
| armamento_en_espana | cañón Mauser BK-27 de 27 mm; misiles aire-aire IRIS-T, AMRAAM y Meteor; bombas guiadas y barquilla Litening según tranche y misión |
| envergadura | 10,95 m (ficha oficial española: 11,09 m) |
| longitud | 15,96 m (ficha oficial española: 15,97 m) |
| motores | 2 × Eurojet EJ200, 60 kN en seco y 90 kN con postcombustión cada uno |
| peso_máximo_al_despegue | 23.500 kg (ficha oficial española: 22.800 kg) |
| peso_vacío | 11.000 kg aprox. (ficha oficial española: 11.500 kg) |
| radar | Captor-M de barrido mecánico (el E-Scan AESA llega con Halcón Tranche 4) |
| techo | 16.764 m de servicio; 19.812 m máximo según ficha oficial española |
| tripulación | 1 piloto |
| velocidad_máxima | Mach 2,0 |

### Imagen

- URL directa: https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Eurofighter_Typhoon_in_Madrid_%28Spain%29_02.jpg/960px-Eurofighter_Typhoon_in_Madrid_%28Spain%29_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail&_=20211026011547
- Página de origen: https://commons.wikimedia.org/wiki/File:Eurofighter_Typhoon_in_Madrid_(Spain)_02.jpg
- Crédito: Luis García (Zaqarbal) · Licencia: CC BY-SA 4.0 (también GFDL) · En servicio español: sí
- Nota: Cuatro Eurofighter del Ejército del Aire sobre Madrid, 12-10-2021. URL directa verificada el 24-12-2026 (respuesta 200, sin texto extraíble por ser imagen). No se identifica la tranche de cada avión en la página de origen.

### Discrepancias y huecos

- Agrupamiento Tranche 1/2/3 en una ficha: decisión del índice pendiente de validar por Ramón; si se desagrega, harían falta tres fichas monoplaza (y valorar la del biplaza CE.16).
- En servicio dic-2026: Airbus da 69 Eurofighter totales; otras fuentes dan 70 (cifra de dic-2024, origen del total futuro de 115 frente a 114). De 73 recibidos se perdieron 3 en accidentes (1 biplaza en 2010 y 2 monoplazas en 2014 y 2017) y el IPA4 instrumentado C.16-20 lo usa la industria, lo que reconcilia 69 en servicio con las alas. El desglose monoplaza (56) es cálculo propio, no cifra oficial.
- Dimensiones y pesos: la ficha oficial del Ejército del Aire y del Espacio difiere del fabricante/Leonardo en envergadura (11,09 frente a 10,95 m), peso vacío y MTOW; se dan ambas.
- Entrada en servicio: la ficha oficial y el índice dan 2003 (primer ejemplar entregado, biplaza); los monoplazas llegaron a Morón en 2004 según fuentes secundarias.
- Halcón I: Airbus preveía entregas desde 2026; prensa especializada de nov-dic-2026 sitúa la primera entrega en 2027. A 24-12-2026 no consta entrega alguna, solo el primer vuelo del 3-12-2026.
- Hueco: reparto exacto de monoplazas por ala/escuadrón en dic-2026 y supervivientes por tranche (T1: entre 15 y 17 según fuente) sin confirmación oficial.

### Fuentes

- https://ejercitodelaireydelespacio.defensa.gob.es/EA/ejercitodelaire/es/Aeronaves/Aeronave/b4ddaeab-6442-11ee-99f6-005056bf91c5/?resourceId=b4ddaeab-6442-11ee-99f6-005056bf91c5&path=/sites/internet.es/.content/aeronave/aeronave_00001.xml
- https://www.airbus.com/es/eurofighter-en-espana-proteccion-aerea-impulso-industrial
- https://www.airbus.com/sites/default/files/2024-12/sp_press_release_halcon2_final.docx.pdf
- https://aeronautics.leonardo.com/en/products/eurofighter-typhoon-multirole-fighter-aircraft
- https://envantermedya.com/es/es-eurofighter-espana-cuantos-tiene/
- https://rumboalfa.com/es/fuerzas-armadas/espana/ejercito-del-aire-y-del-espacio/aeronaves/eurofighter-typhoon/
- https://defensayseguridad.es/el-primer-eurofighter-del-programa-halcon-i-completa-su-vuelo-inaugural/
- https://www.defensa.com/en-abierto/eurofighter-presente-continuo-futuro-perfecto
- https://commons.wikimedia.org/wiki/File:Eurofighter_Typhoon_in_Madrid_(Spain)_02.jpg

## 2. EC665 Tigre HAD-E (HA.28) — AE-683

*Caso que valida: helicóptero de Tierra.*

![EC665 Tigre HAD-E](https://ejercito.defensa.gob.es/Galerias/Imagenes/tigre1.jpg)

**ATAQUE Y RECONOCIMIENTO ARMADO** · Tierra · Ejército de Tierra, FAMET (BHELA I) · Helicópteros / ataque · Estado: en servicio · Condición: serie

### Servicio en España

- Años: 2014-actualidad · Total recibido: 18 · En servicio (dic-2026): 18 · En pedido: 0
- Unidades: ['Batallón de Helicópteros de Ataque I (BHELA I), FAMET'] · Bases: ['Base Coronel Sánchez Bilbao, Almagro (Ciudad Real)']

El Tigre HAD-E es el helicóptero de ataque del Ejército de Tierra y la variante española, más pesada y mejor armada, del EC665 europeo. España recibió 24 Tigre: seis HAP-E de transición, ya retirados y empleados en Afganistán en 2013, y 18 HAD-E montados en Albacete y entregados entre diciembre de 2014 y enero de 2020 al BHELA I de Almagro. Con cañón de 30 mm, misiles Spike-ER y Mistral y cohetes, aporta reconocimiento armado, escolta y apoyo de fuego. Los 18 se modernizarán al estándar MkIII junto a Francia, con entregas españolas previstas desde 2030.

*Nota de variante: HAD-E frente a HAP-E (fila distinta): motores MTR390-E con un 14 % más de potencia, MTOW de 6.600 kg (500 kg más), protección balística adicional, visor mejorado, segunda radio y misil contracarro Spike-ER (Francia usa Hellfire en su HAD). Dentro del HAD-E hubo Bloque I (primeros, desde dic-2014) y Bloque II definitivo (desde dic-2016), sin cambio de designación HA.28. El MkIII es modernización de estos 18 cascos, no aparatos nuevos: contrato OCCAR de mar-2022, primer vuelo del prototipo (configuración francesa) el 3-12-2026, entregas españolas desde 2030 según plan inicial, con retrasos ya comunicados.*

### Subvariante

- Fabricante: Eurocopter / Airbus Helicopters (montaje de los HAD-E en Albacete) (Francia/Alemania/España) · Modelo: EC665 Tigre · Subvariante: HAD-E (Helicóptero de Apoyo y Destrucción, variante española; Bloques I y II)

| Especificación | Valor |
|---|---|
| alcance | 740 km armado con combustible estándar; 1.130 km de traslado sin armar y con depósitos externos |
| altura | 4,50 m según ficha oficial del Ejército de Tierra |
| armamento_en_espana | cañón de 30 mm en torreta (450 disparos); hasta 8 misiles Spike-ER; 4 misiles aire-aire Mistral; cohetes de 68/70 mm |
| autonomía | 2 h 30 min de misión estándar; hasta 5 h con depósitos externos (ficha oficial española: 3 h) |
| diámetro_rotor_principal | 13,00 m |
| longitud | 14,08 m de fuselaje; 16 m según ficha oficial del Ejército de Tierra (con rotores) |
| motores | 2 × MTR390-E de 1.092 kW (1.464 shp) cada uno |
| peso_máximo_al_despegue | 6.600 kg |
| peso_vacío | 3.060 kg aprox. (ficha oficial española: 4.250 kg, probablemente equipado) |
| techo_de_servicio | 4.000 m (ficha oficial española: 11.000 pies) |
| tripulación | 2 (piloto y tirador/copiloto, en tándem) |
| velocidad | 271 km/h de crucero rápido a MTOW; 290 km/h máxima |

### Imagen

- URL directa: https://ejercito.defensa.gob.es/Galerias/Imagenes/tigre1.jpg
- Página de origen: https://ejercito.defensa.gob.es/materiales/helicopteros/TIGRE.html
- Crédito: Ejército de Tierra / Ministerio de Defensa (autor no identificado en la página) · Licencia: oficial Defensa; licencia libre no consta en la página (confirmar reutilización antes de publicar) · En servicio español: sí
- Nota: Imagen oficial del HA.28 Tigre en la ficha de materiales del Ejército de Tierra; la página no identifica si el ejemplar es HAP-E o HAD-E. URL directa verificada el 24-12-2026 (respuesta 200, sin texto extraíble por ser imagen).

### Discrepancias y huecos

- Primer HAD-E: el historial oficial del BHELA I da la llegada a la base el 18-12-2014; prensa y OCCAR citan la entrega de los dos/tres primeros en dic-2014 y otras fuentes la recepción en ene-2015. Se toma 2014 como inicio, declarado.
- La ficha oficial HA-28 del Ejército de Tierra parece desactualizada y propia del HAP: MTOW 6.100 kg, alcance 850 km, armamento sin Spike-ER. Para el HAD-E se siguen Airbus y las notas oficiales de presentación del HAD (6.600 kg).
- Peso vacío: 3.060 kg en referencias del fabricante frente a 4.250 kg en la ficha oficial española; probablemente definiciones distintas (vacío frente a equipado). Hueco sin resolver.
- En servicio dic-2026: 18 HAD-E en dotación; al menos un casco español participa como prototipo MkIII según prensa especializada (FlightGlobal citado), sin que conste baja de dotación.
- Hueco: disponibilidad real (aparatos operativos día a día) no publicada; calendario MkIII español actualizado tras el retraso de unos 18 meses comunicado en 2026, sin nuevas fechas oficiales de entrega.

### Fuentes

- https://ejercito.defensa.gob.es/materiales/helicopteros/TIGRE.html
- https://ejercito.defensa.gob.es/unidades/Madrid/famet/Helicopteros/index.html
- https://ejercito.defensa.gob.es/noticias/2015/01/3946_El_primer_Tigre_HAD.html
- https://Ejercito.defensa.gob.es/Galerias/Descarga_pdf/Unidades/Madrid/famet/ucos_h/BHELA_I_HISTORIA.pdf
- https://mediaassets.airbus.com/pm_38_379_379510-6dwkt12akx.pdf
- https://www.defensa.com/espana/ultimo-tigre-entregado-ejercito-tierra-abre-puerta-futuro-mk-iii
- https://defensayseguridad.es/el-tigre-mkiii-ya-vuela-que-obtiene-espana-por-mas-de-1-000-millones-de-euros/
- https://envantermedya.com/es/es-helicoptero-tigre-espana-had-mkiii/

## 3. SH-60B Seahawk (HS.23) — AE-636

*Caso que valida: helicóptero de Armada.*

![SH-60B Seahawk](https://d1ldvf68ux039x.cloudfront.net/thumbs/photos/2107/6738469/1000w_q95.jpg)

**GUERRA ANTISUBMARINA Y ANTISUPERFICIE DESDE FRAGATAS** · Armada · Armada, Flotilla de Aeronaves (FLOAN), 10ª Escuadrilla · Helicópteros / ASW/ASuW embarcado · Estado: en servicio (cascos modernizados; la configuración Block 0 original ya no existe) · Condición: serie

### Servicio en España

- Años: 1988-actualidad (cascos; como Block 0 sin modernizar, 1988-2002 aprox.) · Total recibido: 6 · En servicio (dic-2026): — · En pedido: 0
- Unidades: ['10ª Escuadrilla de Aeronaves (FLOAN)'] · Bases: ['Base Naval de Rota (Cádiz); embarcado en fragatas clase Santa María y Álvaro de Bazán']
- Apodo en España: Bravo

Los seis primeros SH-60B Block 0 llegaron a Rota el 22 de diciembre de 1988 para crear la 10ª Escuadrilla y dar a las fragatas Santa María su helicóptero LAMPS III de guerra antisubmarina y antisuperficie, integrado por enlace de datos con el centro de combate del buque. En 2002 llegaron otros seis Block I y los Block 0 se modernizaron al estándar homogéneo Block I Core B, con FLIR, autoprotección y misiles Penguin y Hellfire. La flota SH-60B, única usuaria mundial del modelo, se agota a la espera de los ocho MH-60R de relevo.

*Nota de variante: Esta fila es solo la primera tanda Block 0 (HS.23-01 a 06). Desde oct-2002 los seis cascos se modernizaron a SH-60B Block I Core B para homogeneizarlos con la segunda tanda Block I (otros 6, fila distinta): por tanto, en dic-2026 ningún helicóptero español vuela ya en configuración Block 0 original. FLIR, kit de autoprotección y capacidad Penguin/Hellfire son de la modernización, no del Block 0 de 1988. El relevo MH-60R (8 encargados) es otra subvariante: a 23-12-2026 el primero aún no había llegado a Rota tras fallar las fechas de oct y 18-dic-2026.*

### Subvariante

- Fabricante: Sikorsky (hoy Lockheed Martin); sistema de misión LAMPS III de IBM Federal Systems (Estados Unidos) · Modelo: SH-60 Seahawk · Subvariante: SH-60B Block 0 LAMPS III (primera tanda; modernizados después a Block I Core B)

| Especificación | Valor |
|---|---|
| alcance | 834 km (450 millas náuticas) en perfil de referencia; otras fuentes dan 555-704 km según misión |
| altura | 5,18-5,23 m (la Armada da 5,8 m) |
| armamento | torpedos Mk-46 y ametralladora de 12,7 mm; misiles Penguin AGM-119 y Hellfire AGM-114 tras la modernización Block I |
| autonomía | 4 h según la Armada |
| diámetro_rotor_principal | 16,36 m |
| longitud | 19,76 m con rotores girando; 15,26 m de fuselaje |
| motores | 2 × General Electric T700-GE-401C de 1.890 shp (1.410 kW) cada uno en datos SH-60B de referencia |
| peso_máximo_al_despegue | 9.927 kg (la Armada da 21.700/21.884 lb) |
| peso_vacío | 6.190 kg aprox. |
| sensores_lamps_iii | radar de superficie AN/APS-124, MAD AN/ASQ-81, ESM, lanzador de 25 sonoboyas, enlace de datos con el buque; FLIR solo tras la modernización Block I |
| techo | 13.000 pies (3.962 m) según la Armada |
| tripulación | 3 (piloto, copiloto y operador de sensores); hasta 5 según la Armada en Block I |
| velocidad | 270 km/h máxima (146 nudos); 130 nudos de crucero según la Armada; 180 nudos es velocidad a no exceder, no máxima operativa |

### Imagen

- URL directa: https://d1ldvf68ux039x.cloudfront.net/thumbs/photos/2107/6738469/1000w_q95.jpg
- Página de origen: https://www.dvidshub.net/image/6738469/210713-n-lk647-2099
- Crédito: U.S. Navy, Mass Communication Specialist 3rd Class Malachi Lakey, vía DVIDS · Licencia: dominio público (DVIDS, con las restricciones de dvidshub.net/about/copyright) · En servicio español: sí
- Nota: SH-60B de la Armada preparándose para posarse en el USS Hershel Woody Williams, Atlántico, 13-7-2021. Se ve el numeral 05, compatible con el casco HS.23-05 de la tanda Block 0 ya modernizado, pero el pie oficial no da la matrícula. URL directa verificada el 24-12-2026 (respuesta 200, sin texto extraíble por ser imagen).

### Discrepancias y huecos

- Total de la fila (6) frente a flota SH-60B completa (12: 6 Block 0 de 1988 + 6 Block I de 2002). No sumar esta ficha con la del Block I sin declarar la modernización de los cascos.
- En servicio dic-2026 sin cifra oficial: la web de la Armada sigue hablando de 12 helicópteros homogéneos; prensa especializada dic-2026 da 6 SH-60B operativos y defensa.com un inventario operacional de solo 3, con aparatos inmovilizados/preservados ante la llegada del MH-60R. El desglose por tanda (cuántos de los 6 Block 0 siguen operativos) no consta: campo en null.
- Velocidad: la Armada publica 180 nudos máxima, que en datos de referencia del SH-60B es la velocidad a no exceder (VNE); la máxima operativa es 146 nudos.
- Altura y alcance difieren entre la Armada y las referencias Sikorsky/S-70B; se dan ambas variantes.
- Hueco: fecha exacta de fin de la modernización Block I Core B de cada casco Block 0 y motor exacto de la entrega de 1988 (T700-GE-401 frente a -401C de referencia) sin confirmar en fuente oficial española.

### Fuentes

- https://armada.defensa.gob.es/ArmadaPortal/page/Portal/ArmadaEspannola/buquesaeronaves/prefLang-es/02flotilla-aeronaves-helicopteros
- https://armada.defensa.gob.es/ArmadaPortal/page/Portal/ArmadaEspannola/buquesaeronaves/prefLang-es/001historiaaviacion
- https://www.defensa.com/espana/inminente-llegada-espana-primer-mh-60r-avion-c-17-claves-buen
- https://www.autonocion.com/helicoptero-mh-60r-armada-no-llega-rota-dos-fechas-falladas-c-17-estados-unidos/
- https://rumboalfa.com/es/fuerzas-armadas/espana/armada/aeronaves/sh-60-seahawk/
- https://www.naval-technology.com/projects/s70b-seahawk/
- https://migflug.com/aircraft/sh-60-seahawk/
- https://www.dvidshub.net/image/6738469/210713-n-lk647-2099

## 4. MQ-9A Predator B (NR.05) — AE-558

*Caso que valida: dron.*

![MQ-9A Predator B](https://www.ga.com/images/BlogFeaturedImages/50412686827_a36be382de_k.jpg)

**INTELIGENCIA, VIGILANCIA Y RECONOCIMIENTO (ISR)** · Aire · Ejército del Aire y del Espacio, Ala 23 (233 Escuadrón) · Drones/UAV / MALE ISR · Estado: en servicio · Condición: serie

### Servicio en España

- Años: 2019-actualidad (entregas dic-2019 a nov-2020; sistema entregado por la DGAM en feb-2021) · Total recibido: 4 · En servicio (dic-2026): 4 · En pedido: 0
- Unidades: ['233 Escuadrón, Ala 23'] · Bases: ['Base Aérea de Talavera la Real (Badajoz); despliegues a Lanzarote y otros aeródromos']

El NR.05 Predator B es el sistema aéreo pilotado a distancia de mayor tamaño en servicio en España: cuatro MQ-9A Block 5 y tres estaciones de control en tierra, entregados entre diciembre de 2019 y noviembre de 2020 al 233 Escuadrón del Ala 23, en Talavera la Real. España fue el primer cliente internacional del Block 5. Se compró para inteligencia, vigilancia y reconocimiento, con sensor electroóptico MTS-B y radar Lynx, y ya ha volado misiones de presencia y vigilancia en el Mediterráneo y ejercicios SAR. En 2026 estrenó el pod SIGINT SOAR; el armamento Hellfire sigue en integración.

*Nota de variante: Block 5: arquitectura eléctrica y de vuelo actualizada frente a bloques anteriores del MQ-9A, sin el kit de ala grande ER (no consta en España). En España se denomina Predator B, no Reaper. Se adquirió desarmado para ISR: el Consejo de Ministros autorizó en nov-2023 adquirir e integrar el misil Hellfire y la Revista de Aeronáutica y Astronáutica de nov-2026 habla de integración inminente, pero a dic-2026 no consta confirmación oficial de capacidad de ataque operativa. El Eurodrone en pedido es otro sistema, fuera de esta ficha.*

### Subvariante

- Fabricante: General Atomics Aeronautical Systems (GA-ASI) (Estados Unidos) · Modelo: MQ-9 Reaper / Predator B · Subvariante: MQ-9A Block 5

| Especificación | Valor |
|---|---|
| altura | 3,6 m |
| armamento_en_espana | sin capacidad de ataque confirmada oficialmente a dic-2026; integración Hellfire autorizada en 2023 y descrita como inminente en nov-2026 |
| autonomía | 26 h según GA-ASI Block 5; ficha oficial española: 27 h y 1.850 km de distancia |
| carga_útil | 386 kg interna; externa 1.701 kg según GA-ASI Block 5 (otras referencias: 1.361 kg) |
| combustible | 1.724 kg según GA-ASI Block 5 |
| envergadura | 20 m |
| longitud | 11 m |
| motor | 1 × turbohélice Honeywell TPE331-10 (ficha oficial española: Garrett TPE331-10T) |
| peso_máximo_al_despegue | 4.763 kg (ficha oficial española: 4.780 kg) |
| peso_vacío | 2.223 kg según ficha oficial española |
| sensores_en_espana | MTS-B electroóptico/infrarrojo, radar Lynx AN/APY-8 de apertura sintética, enlace SATCOM y pod SOAR de inteligencia de señales desde 2026 |
| techo | 13.716 m (45.000 pies) según GA-ASI Block 5; ficha oficial española: 15.000 m |
| tripulación | 0 a bordo; piloto y operador de sensores en estación de control en tierra |
| velocidad_máxima | 240 KTAS (444 km/h; ficha oficial española: 450 km/h, crucero 276-313 km/h) |

### Imagen

- URL directa: https://www.ga.com/images/BlogFeaturedImages/50412686827_a36be382de_k.jpg
- Página de origen: https://www.ga.com/ga-asi-delivers-final-mq-9a-block-5-rpa-to-spain
- Crédito: Foto cortesía del Ejército del Aire, vía General Atomics (GA-ASI) · Licencia: oficial/fabricante; licencia libre no consta en la página (confirmar reutilización antes de publicar) · En servicio español: sí
- Nota: MQ-9A Block 5 español en la nota de entrega final de GA-ASI de 30-11-2020. URL directa verificada el 24-12-2026 (respuesta 200, sin texto extraíble por ser imagen).

### Discrepancias y huecos

- La ficha oficial del Ejército del Aire y del Espacio trae fechas imposibles (primer vuelo y entrada en servicio 01/01/1970, error de la web) y cifras redondeadas que difieren de GA-ASI en techo (15.000 frente a 13.716 m), autonomía (27 frente a 26 h) y MTOW; se dan ambas y se prefiere GA-ASI para el Block 5.
- Carga externa: GA-ASI Block 5 da 1.701 kg; referencias NAVAIR/GA-ASI anteriores dan 1.361 kg. Sin resolver qué cifra aplica a la configuración española.
- Armamento: alguna web secundaria afirma integración Hellfire completada a finales de 2025/principios de 2026; la Revista de Aeronáutica y Astronáutica oficial de nov-2026 la describe aún como inminente y la prensa especializada de 2026 lo sigue describiendo sin armas. Se sigue la fuente oficial: no confirmado operativo.
- En servicio desde: entregas 2019-2020, primer vuelo en España 30-1-2020, entrega del sistema por la DGAM 17-2-2021; algunas fuentes resumen en servicio desde 2021. El índice da 2019 y se mantiene declarado.
- Hueco: horas de vuelo acumuladas y disponibilidad en dic-2026 no publicadas en las fuentes consultadas; variante exacta de Hellfire a integrar sin divulgar.

### Fuentes

- https://ejercitodelaireydelespacio.defensa.gob.es/EA/ejercitodelaire/es/Aeronaves/Aeronave/1fc64643-9f28-11ee-b1b1-005056bf91c5/
- https://ejercitodelaireydelespacio.defensa.gob.es/EA/ejercitodelaire/es/Unidades/Unidad/f46ed122-9f2a-11ee-b1b1-005056bf91c5/#gsc.tab=0
- https://ejercitodelaireydelespacio.defensa.gob.es/EA/eae/files/raa-noviembre-26.pdf
- https://www.ga.com/ga-asi-delivers-final-mq-9a-block-5-rpa-to-spain
- https://www.ga-asi.com/images/products/aircraft_systems/pdf/2509_MQ-9A-BLK-5_E.pdf
- https://emad.defensa.gob.es/en/operaciones/operaciones-nacionales/70-OP-PRESENCIA-VIGILANCIA-DISUASION/noticias/listado/250718-ni-predator-moa.html
- https://envantermedya.com/es/es-mq-9-predator-b-espana-ejercito-del-aire/
- https://rumboalfa.com/es/fuerzas-armadas/espana/ejercito-del-aire-y-del-espacio/aeronaves/mq-9-predator-b/

## 5. CASA 2.111B (B.2I) — AE-393

*Caso que valida: histórico de posguerra.*

![CASA 2.111B](https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/He111_axb01.jpg/120px-He111_axb01.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail&_=20071120164108)

**BOMBARDEO** · Aire · Ejército del Aire · Combate / bombardero · Estado: histórico · Condición: serie

### Servicio en España

- Años: ~1956-1974 · Total recibido: Sin total cerrado para el 2.111B: unas 70 células con Merlin según varias fuentes, frente a 135 CASA 2.111 de todas las variantes remotorizados con Merlin; total CASA 2.111 todas variantes: 236 · En servicio (dic-2026): 0 · En pedido: 0
- Unidades: ['Alas de Bombardeo Ligero 25, 26, 27 y 28', 'Grupo 29 / Escuadrón 462 (Gando)'] · Bases: ['Tablada (Sevilla)', 'Morón / Málaga-El Rompedizo (Ala 27)', 'Gando (Gran Canaria)', 'destacamentos en Sidi Ifni y El Aaiún']
- Apodo en España: Pedro

Bombardero medio español derivado del Heinkel He 111H-16 y construido bajo licencia por CASA. La subvariante 2.111B se distingue por sustituir los Junkers Jumo por dos Rolls-Royce Merlin 500-29, ante la falta de motores y repuestos alemanes tras la Segunda Guerra Mundial. En España fue el bombardero principal del Ejército del Aire durante los años cincuenta y sesenta, encuadrado en las alas de bombardeo ligero. Combatió en Ifni-Sáhara en 1957-1958 desde Gando, con misiones de reconocimiento, bombardeo, ataque al suelo y apoyo a guarniciones y paracaidistas. Su retirada como bombardero se sitúa hacia 1974.

*Nota de variante: SUBVARIANTE: 2.111B = bombardero con Merlin 500-29 (B.2I); no confundir con 2.111A (Jumo, B.2H), 2.111D (reconocimiento-bombardeo Merlin, BR.2I), 2.111E/T.8B (transporte/entrenamiento Merlin) ni 2.111F. SERVICIO EN ESPAÑA: ver anos_servicio_espana, unidades y bases; el último vuelo citado del modelo en el Ejército del Aire (27-2-1974) corresponde a un ejemplar T.8B-97, no necesariamente a un B.2I bombardero.*

### Subvariante

- Fabricante: CASA (licencia Heinkel) (España) · Modelo: CASA 2.111 · Subvariante: 2.111B (bombardero, motor Merlin)

| Especificación | Valor |
|---|---|
| alcance | 1.950 km |
| altura | 3,9 m |
| armamento_defensivo | 1 × Breda-SAFAT de 12,7 mm en el morro y 2 × MG 15 de 7,92 mm |
| carga_de_bombas | hasta 2.000 kg (p. ej. 8 × 250 kg) |
| envergadura | 22,5 m |
| longitud | 16,4 m |
| motor | 2 × Rolls-Royce Merlin 500-29 V-12 refrigerados por líquido |
| peso_máximo_al_despegue | 14.000 kg |
| potencia_por_motor | 1.577 hp (1.176 kW); otras fuentes redondean a 1.600 CV |
| superficie_alar | 86,5 m² |
| techo_de_servicio | 7.800 m |
| tripulación | 5 |
| velocidad_máxima | 440 km/h |

### Imagen

- URL directa: https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/He111_axb01.jpg/120px-He111_axb01.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail&_=20071120164108
- Página de origen: https://commons.wikimedia.org/wiki/File:He111_axb01.jpg
- Crédito: Alexander Buschorn (Axb) · Licencia: CC BY-SA 3.0 Unported / GNU-FDL · En servicio español: sí
- Nota: He 111/CASA 2.111 de las Fuerzas Aéreas españolas con camuflaje original oliváceo/azul en Colonia-Bonn, 1975; la ficha de Commons no confirma que sea específicamente un 2.111B frente a otra subvariante Merlin. Resolución baja (529 × 464); buscar sustituta apaisada de mayor resolución antes de publicar.

### Discrepancias y huecos

- Total 2.111B sin cerrar: 70 células Merlin / 70 restantes tras 130 Jumo en unas fuentes; 135 aparatos de todas las variantes recibieron Merlin en otras; 173 motores Merlin comprados en 1956. No sumar ni equiparar estas cifras.
- Designación escrita B.21 en algunas fuentes por transcripción de B.2I; se sigue B.2I del índice.
- Fin de servicio: bombarderos hasta 1974 y último vuelo del modelo 27-2-1974, pero un ejemplar Merlin de otra subvariante (B.2I-27, cartográfico) voló hasta el 21-1-1975; no extender la fecha del bombardero B sin matiz.
- Potencia Merlin citada como 1.400, 1.577/1.600 o 1.635 CV según versión/condición; se da la de la tabla 2.111B.
- No se localizó ficha oficial accesible del Museo de Aeronáutica y Astronáutica específica del 2.111B; se usó la guía AAMA del Museo para el Merlin 500-29 y contraste especializado.

### Fuentes

- https://aama.es/guia/hangar-2/h2-013-qr-rr-merlin.pdf
- https://wp.archivoaereo.com/casa-2-111/
- https://www.defensa.com/espana/estadounidense-ezell-aviation-pondra-vuelo-casa-2-111-version-he
- https://www.defensa.com/espana/dos-mas-emblematicos-aviones-museo-aire-he-111-c2111-cambian/print/
- https://www.outono.net/elentir/2024/08/02/casa-2111-pedro-la-historia-del-ultimo-bombardeo-de-la-aviacion-militar-espanola/
- https://en.wikipedia.org/wiki/CASA_2.111
- https://commons.wikimedia.org/wiki/File:He111_axb01.jpg

## 6. Polikarpov I-16 tipo 10 «Mosca» (CM) — AE-182

*Caso que valida: Guerra Civil republicano.*

![Polikarpov I-16 tipo 10 «Mosca»](https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Polikarpov_I-16-Spain_%28clipped%29.jpg/330px-Polikarpov_I-16-Spain_%28clipped%29.jpg)

**CAZA** · Aire · República (FARE) · Combate / Caza monoplano · Estado: histórico · Condición: suministro soviético

### Servicio en España

- Años: 1938-1939 (FARE) · Total recibido: Rango discutido: ~121-150 tipo 10 (31 + 90 = 121 según unas fuentes; 124, 136 según ADAR, o 150 según otras) · En servicio (dic-2026): 0 · En pedido: 0
- Unidades: ['Grupo 21 de Caza, escuadrillas 1.ª a 7.ª (según disponibilidad)'] · Bases: ['Vilajuïga (Girona), febrero de 1939 (ejemplo documentado)']
- Apodo en España: Supermosca / Súper Mosca (Mosca en el bando republicano; Rata en el nacional)

Caza monoplano soviético de ala baja y tren retráctil, llegado a la República como evolución de los I-16 tipos 5 y 6. El tipo 10, llamado Supermosca en España, incorporó cabina abierta, visor reflector y cuatro ametralladoras de 7,62 mm, dos sincronizadas sobre el motor. Sirvió en el Grupo 21 de las Fuerzas Aéreas de la República Española durante 1938 y 1939, en Levante, el Ebro y Cataluña, pilotado primero en parte por aviadores soviéticos y después por españoles. Algunos ejemplares de la 4.ª Escuadrilla recibieron motores Wright Cyclone de altura para combatir a los Bf 109.

*Nota de variante: SUBVARIANTE: tipo 10 = cuatro ametralladoras, cabina abierta y motor M-25V de unos 750 CV; se separa de tipos 5/6 (dos ametralladoras) y del biplaza UTI-4. SERVICIO EN ESPAÑA: suministro soviético a la FARE, código CM; los supervivientes y montajes de posguerra en el Ejército del Aire (hasta 1952/1953 según fuente) son otra etapa y no se mezclan con el total republicano.*

### Subvariante

- Fabricante: Polikarpov (URSS) · Modelo: I-16 · Subvariante: tipo 10

| Especificación | Valor |
|---|---|
| alcance | 795 km |
| armamento | 4 × ametralladoras de 7,62 mm (2 en alas y 2 sincronizadas sobre el motor) |
| envergadura | 9,0 m |
| longitud | 6,0 m (ADAR, redondeado; otras tablas 6,07-6,13 m) |
| motor | 1 × Shvetsov M-25V radial |
| peso_total | 1.710 kg |
| potencia | 750 CV |
| subida_a_5.000_m | 6,5 min |
| techo | 6.000 m (ADAR; otras tablas dan cifras superiores) |
| tripulación | 1 |
| velocidad_de_crucero | 300 km/h |
| velocidad_máxima | 464 km/h |

### Imagen

- URL directa: https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Polikarpov_I-16-Spain_%28clipped%29.jpg/330px-Polikarpov_I-16-Spain_%28clipped%29.jpg
- Página de origen: https://es.wikipedia.org/wiki/Polikarpov_I-16
- Crédito: Álvaro, de Getafe, España (recorte de File:Polikarpov I-16-Spain.jpg) · Licencia: CC BY 2.0 · En servicio español: sí
- Nota: I-16 de la Fundación Infante de Orleans con colores republicanos de la Guerra Civil, volando en julio de 2008; es un ejemplar histórico/restaurado actual, no una foto de época 1938-1939, y la fuente no confirma que la célula sea un tipo 10 original.

### Discrepancias y huecos

- Total tipo 10 como rango 121-150: 31 en marzo/abril de 1938 + 90 en verano = 121; ADAR da 136; otra fuente 124; otra 150, más biplazas y montajes en Alicante/Jerez que no deben sumarse sin criterio.
- Llegada: ADAR dice desde verano de 1937, pero la mayoría de fuentes consultadas sitúa el primer lote tipo 10 en marzo de 1938; se sigue 1938-1939 del índice.
- Techo y dimensiones varían según tabla (ADAR frente a tablas generales del I-16); se priorizan los datos tipo 10 de ADAR y se declara la variante.
- Lista completa de bases/aeródromos del Grupo 21 no cerrada en las fuentes consultadas; solo se cita Vilajuïga como ejemplo documentado.
- El Museo de Aeronáutica y Astronáutica conserva réplica/reconstrucción de I-16; la cifra oficial de exposición de unos 400 Moscas en el bando gubernamental no se usa como total tipo 10.

### Fuentes

- https://ejercitodelaire.defensa.gob.es/EA/museodelaire/files/qr.pdf
- https://www.adar.es/aviones-republica-2/polikarpov-i-16-mosca/
- https://es.wikipedia.org/wiki/Polikarpov_I-16
- http://WWW.ECURED.CU/index.php?title=Polikarpov_I-16_Tipo_10&oldid=2597095

## 7. Messerschmitt Bf 109E-1 (6) — AE-175

*Caso que valida: Guerra Civil nacional/unidad extranjera.*

![Messerschmitt Bf 109E-1](https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Bf_109_44217251.jpg/960px-Bf_109_44217251.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail&_=20251111170344)

**CAZA** · Aire · Nacional (Legión Cóndor) · Combate / Caza monoplano · Estado: histórico · Condición: unidad extranjera; cedido progresivamente a Aviación Nacional

### Servicio en España

- Años: 1938-1939 (Legión Cóndor; cedidos en 1939) · Total recibido: — · En servicio (dic-2026): 0 · En pedido: 0
- Unidades: ['Jagdgruppe 88 (J/88) de la Legión Cóndor, 1.ª, 2.ª y 3.ª Staffel'] · Bases: ['La Sénia (Tarragona)', 'León']
- Apodo en España: Emil; tripala

Caza alemán de la serie Emil, con motor Daimler-Benz DB 601A y hélice tripala, enviado a España en la fase final de la Guerra Civil. No fue inicialmente un avión español de serie, sino material de una unidad extranjera, el Jagdgruppe 88 de la Legión Cóndor, que lo probó en combate desde La Sénia y León a finales de 1938 y en 1939. A medida que llegaban los tripalas, los bipalas anteriores pasaban a unidades nacionales, y al terminar la guerra los Bf 109E supervivientes fueron transferidos al recién creado Ejército del Aire.

*Nota de variante: SUBVARIANTE: E-1 = DB 601A y, en su configuración inicial, cuatro MG 17 de 7,92 mm; no confundir con E-3 (cañones MG FF de 20 mm en alas), con el que comparte en España la denominación genérica tripala y la serie de códigos 6-87 a 6-131. SERVICIO EN ESPAÑA: condición exacta unidad extranjera (Legión Cóndor), cedido progresivamente a Aviación Nacional y transferido en 1939; el servicio posterior en el Ejército del Aire es etapa separada.*

### Subvariante

- Fabricante: Messerschmitt (Alemania) · Modelo: Bf 109 · Subvariante: E-1

| Especificación | Valor |
|---|---|
| alcance | 660 km (combustible interno, serie E) |
| altura | 2,28 m |
| armamento | 4 × MG 17 de 7,92 mm (2 sobre el motor y 2 en las alas) |
| envergadura | 9,87 m |
| longitud | 8,64 m |
| motor | 1 × Daimler-Benz DB 601A V-12 invertido refrigerado por líquido |
| peso_máximo | 2.505 kg |
| peso_vacío | 1.900 kg |
| potencia | 1.100 hp al despegue |
| techo_de_servicio | 10.500-11.000 m |
| tripulación | 1 |
| velocidad_máxima | 560-570 km/h |

### Imagen

- URL directa: https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Bf_109_44217251.jpg/960px-Bf_109_44217251.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail&_=20251111170344
- Página de origen: https://commons.wikimedia.org/wiki/File:Bf_109_44217251.jpg
- Crédito: Ray Wagner Collection / Peter Bowers collection, San Diego Air and Space Museum (vía Flickr Commons) · Licencia: Sin restricciones de copyright conocidas (Flickr Commons / no known copyright restrictions) · En servicio español: sí
- Nota: Descrito en Commons como «Messerschmitt Me 109E-1 in Spain»; no consta en la ficha el código 6-xx ni la fecha exacta de la foto.

### Discrepancias y huecos

- Total E-1 en España: hueco declarado, sin desglose cerrado en las fuentes consultadas. Contexto: 134 Bf 109 de todas las variantes (90 bipalas y el resto tripalas E-1/E-3) según defensa.com, frente a 45 tripalas con códigos 6-87 a 6-131 en lámina histórica de defensa.com.
- Otras cifras no equiparables: 20 Bf 109E montados al terminar la guerra / 20 E-1 enviados según una fuente secundaria, y 136 Bf 109 totales en otras; no se adoptan como total E-1.
- Llegada: primeros E a finales de 1938 frente a envío/conversión del J/88 en febrero de 1939; se mantiene 1938-1939 del índice con ese matiz.
- Armamento: algunas fuentes atribuyen cañones MG FF al E-1 por confusión con E-3 o modificaciones posteriores; se da la configuración inicial de cuatro MG 17.
- No se localizó ficha oficial accesible del Museo/Ejército del Aire específica del E-1; contraste con defensa.com y referencia especializada.

### Fuentes

- https://www.defensa.com/espana/centro-aviacion-historica-senia-recupera-messerschmitt-bf-109
- https://www.defensa.com/laminas-historicas/messerschmitt-me-109e-emil
- https://en.wikipedia.org/wiki/Jagdgruppe_88
- https://commons.wikimedia.org/wiki/File:Bf_109_44217251.jpg

## 8. Hispano HA-200R Saeta (prototipos XE.14-1/XE.14-2) (XE.14) — AE-454

*Caso que valida: prototipo español.*

![Hispano HA-200R Saeta (prototipos XE.14-1/XE.14-2)](https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/HA-200_Saeta.jpg/960px-HA-200_Saeta.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail&_=20071001024511)

**ENSEÑANZA A REACCIÓN (PROTOTIPO)** · Aire · Ejército del Aire · Enseñanza / entrenador a reacción · Estado: prototipo · Condición: prototipo

### Servicio en España

- Años: 1955-1964 (prototipos; XE.14-2 causó baja el 30-10-1964) · Total recibido: 2 · En servicio (dic-2026): 0 · En pedido: 0
- Unidades: ['Hispano Aviación (ensayos)', 'Grupo de Experimentación en Vuelo (XE.14-2, 1962-1964)'] · Bases: ['San Pablo (Sevilla)', 'Museo de Aeronáutica y Astronáutica, Cuatro Vientos (XE.14-2 preservado desde 1969)']
- Apodo en España: Saeta

Primer avión a reacción desarrollado y construido en España, diseñado en Hispano Aviación con Willy Messerschmitt y Rafael Rubio Elola entre otros. El primer prototipo voló en San Pablo el 12 de agosto de 1955 con Fernando de Juan Valiente; en 1956, como XE.14-1/EC-AMM, hizo una gira comercial europea sin ventas y exhibiciones en Le Bourget. El XE.14-2 voló el 11 de enero de 1957 ya armado, fue homologado por el INTA y sirvió en el Grupo de Experimentación en Vuelo hasta su baja en 1964. Su éxito llevó a la preserie HA-200R1 y a las series posteriores del Saeta.

*Nota de variante: Subvariante: dos prototipos HA-200R, XE.14-1 sin armamento inicial y XE.14-2 con dos ametralladoras Breda-SAFAT de 7,7 mm en el morro; no confundir con la preserie HA-200R1 de 10 ejemplares ni con HA-200A/D/E o HA-220 de serie. Servicio en España: ensayos y experimentación, sin servicio operativo de escuela como tal; la entrada en servicio del modelo fue con versiones posteriores.*

### Subvariante

- Fabricante: Hispano Aviación (España) · Modelo: Hispano HA-200 Saeta · Subvariante: HA-200R prototipos (XE.14-1/XE.14-2)

| Especificación | Valor |
|---|---|
| Tripulación | 2 |
| Longitud | 8,80 m |
| Envergadura | 10,95 m |
| Altura | 3,26 m |
| Peso máximo al despegue | 3.350 kg |
| Motores | 2 × Turbomeca Marboré II |
| Empuje unitario | 400 kg |
| Velocidad máxima | 647 km/h |
| Autonomía/alcance | 1.700 km |
| Techo de servicio | 12.000 m |
| Armamento (XE.14-2) | 2 × ametralladoras Breda-SAFAT de 7,7 mm |

### Imagen

- URL directa: https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/HA-200_Saeta.jpg/960px-HA-200_Saeta.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail&_=20071001024511
- Página de origen: https://commons.wikimedia.org/wiki/File:HA-200_Saeta.jpg
- Crédito: César Astudillo · Licencia: CC BY (versión no visible en la ficha consultada; verificar en Commons antes de publicar) · En servicio español: genérica
- Nota: HA-200 de la Fundación Infante de Orleans en Cuatro Vientos (2004); no consta que sea XE.14-1 ni XE.14-2, por lo que ilustra el modelo, no el prototipo concreto.

### Discrepancias y huecos

- Dimensiones: Gaceta Aeronáutica da para el HA-200 8,80/10,95/3,26 m; otras fuentes dan 8,97/10,93/2,85 m, probablemente de versiones de serie. Se siguen las primeras y se declara la variante.
- Homologación INTA del XE.14-2: una fuente dice 1958 y otra 1962.
- Destino final y baja del XE.14-1: no consta en las fuentes consultadas.
- Índice: años 1955-~1960; se amplía a 1964 por la baja documentada del XE.14-2.
- Sin foto libre verificada del XE.14-2 concreto; la imagen es genérica del modelo en España.

### Fuentes

- https://www.gacetaeronautica.com/gaceta/wp-101/el-saeta-un-clsico-espaol/
- https://es.wikipedia.org/wiki/Hispano_Aviaci%C3%B3n_HA-200_Saeta
- https://www.juancarlosdiazlorenzo.com/tres-hitos-del-avion-ha-200-saeta/
- https://www.a3h.es/aeronaves/hispano-aviacion-ha-220-super-saeta
- https://commons.wikimedia.org/wiki/File:HA-200_Saeta.jpg

## 9. Dirigible Astra «España» (—) — AE-651

*Caso que valida: orígenes/dirigible.*

*[Sin imagen utilizable localizada: ver nota de imagen.]*

**OBSERVACIÓN / OPERACIONES EN MARRUECOS (PREVISTO)** · Tierra · Servicio Militar de Aerostación (Ingenieros) · Globos y dirigibles / dirigible flexible · Estado: histórico · Condición: serie

### Servicio en España

- Años: 1910-1913 · Total recibido: 1 · En servicio (dic-2026): 0 · En pedido: 0
- Unidades: ['Servicio Militar de Aerostación (Ingenieros)', 'Parque de Aerostación de Guadalajara'] · Bases: ['Parque de Aerostación de Guadalajara', 'Cuatro Vientos (vuelos ocasionales)']
- Apodo en España: España

Dirigible flexible francés comprado para las operaciones de Marruecos tras el desencuentro con Leonardo Torres Quevedo. La publicación de la Biblioteca Virtual de Defensa lo define expresamente como «un Astra genuino, no un Astra-Torres», sin la envuelta trilobulada de Torres Quevedo. Probado en Francia entre octubre de 1909 y febrero de 1910 con averías, llegó a Guadalajara en abril y el 5 de mayo de 1910 voló a Madrid y regresó completando la prueba de seis horas. Nunca desplegó en Marruecos: hizo vuelos limitados, entre ellos con Alfonso XIII en febrero de 1913, y causó baja ese año.

*Nota de variante: Subvariante: Astra genuino de tipo flexible/flácido, a veces descrito como tipo Clément-Bayard; no es un Astra-Torres (patente Torres Quevedo cedida a Astra en febrero de 1910, fabricados después), pese a que algunas fuentes lo llaman así por error. Servicio en España: un solo ejemplar en Guadalajara, 1910-1913, sin despliegue en Marruecos.*

### Subvariante

- Fabricante: Société Astra des Constructions Aéronautiques (Francia) · Modelo: Dirigible Astra · Subvariante: «España» (Astra genuino, no Astra-Torres)

| Especificación | Valor |
|---|---|
| Tipo | Dirigible flexible (flácido), no rígido |
| Volumen de la envuelta | 4.400 m³ |
| Longitud | 66 m |
| Diámetro máximo | 12,66 m |
| Gas sustentador | Hidrógeno |
| Motor | 1 × Panhard-Levassor de 4 cilindros en línea |
| Potencia | 120 CV |
| Hélice | Tractora |
| Velocidad máxima teórica | 50 km/h |
| Altura máxima teórica | 1.500 m |
| Tripulación | 7 |
| Autonomía | 10 h (fuente secundaria única) |

### Imagen

- URL directa: —
- Página de origen: https://bibliotecavirtual.defensa.gob.es/BVMDefensa/es/catalogo_imagenes/grupo.do?path=310008
- Crédito: — · Licencia: — · En servicio español: sí
- Nota: Existen fotos históricas del «España» en Guadalajara/Madrid reproducidas en publicaciones de Defensa (p. ej. Nuevo Mundo, 12-05-1910; foto Branger, fondo SHYCEA), pero no se localizó URL directa libre verificada en Commons/archivos; no usar fotos de Astra-Torres como si fueran este dirigible.

### Discrepancias y huecos

- Verificación Astra genuino: confirmada en Biblioteca Virtual de Defensa («era un Astra genuino, no un Astra-Torres»); algunas fuentes lo llaman Astra-Torres por error.
- Volumen: 4.400 m³ (mvfly) frente a 4.000 m³ (presentación del Ejército); longitud 66 m frente a 62 m en un blog; diámetro 12,66 m frente a 12 m; tripulación 7 frente a capacidad de 8. Se sigue mvfly y se declara la variante.
- Potencia: 120 CV frente a 110/140 CV en fuente secundaria; precio 400.000 pesetas (orden de compra) frente a 300.000 en otras fuentes.
- Fecha exacta de baja en 1913 y destino del material: no consta con precisión en las fuentes consultadas; un blog cita un desfile en 1925, sin corroborar, y no se acepta.
- Imagen: hueco de URL directa libre; pendiente localizar foto histórica en archivo con licencia clara.

### Fuentes

- https://bibliotecavirtual.defensa.gob.es/BVMDefensa/es/catalogo_imagenes/grupo.do?path=310008
- https://bibliotecavirtual.defensa.gob.es/BVMDefensa/en/catalogo_imagenes/grupo.do?path=307193
- https://www.mvfly.net/Aviacion/cronicas/m1.html
- https://ejercito.defensa.gob.es/Galerias/Imagenes/unidades/Madrid/ihycm/Noticias/2026/20260127-curso-patrimonio-madrid/6-1.pdf
- https://fundacionenaire.es/conocimiento/centenario-dirigible-torres-quevedo-guadalajara/
- http://www.torresquevedo.org/LTQ10/images/LTQ-Vives_1908-1914.pdf

## 10. TAI Hürjet configuración española «Saeta II» (AE.10 (no confirmada)) — AE-544

*Caso que valida: en pedido sin volar en España.*

![TAI Hürjet configuración española «Saeta II»](https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/TAI_H%C3%BCrjet_Teknofest_2023.jpg/330px-TAI_H%C3%BCrjet_Teknofest_2023.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail)

**ENSEÑANZA AVANZADA DE CAZA / ATAQUE LIGERO** · Aire · Ejército del Aire y del Espacio — Ala 23 (previsto) · Enseñanza / enseñanza avanzada caza supersónico · Estado: en pedido · Condición: serie

### Servicio en España

- Años: — · Total recibido: 0 · En servicio (dic-2026): 0 · En pedido: 30
- Unidades: ['Escuela Militar de Caza y Ataque — Ala 23 (previsto)'] · Bases: ['Talavera la Real (Badajoz) (prevista)', 'Centro de conversión en Albacete (previsto); dos primeros ejemplares en Getafe']
- Apodo en España: Saeta II

Entrenador avanzado supersónico turco elegido para sustituir al F-5M del Ala 23 dentro del Sistema Integrado de Entrenamiento de Combate (ITS-C). Tras la evaluación del prototipo en Torrejón en 2024 y el memorando hispano-turco de diciembre de ese año, en diciembre de 2025 se adjudicó a la UTE Airbus-TAI un contrato de 2.600 millones de euros por 30 aviones con simuladores, infraestructura y apoyo, con un 60 % de participación industrial española. Las entregas iniciales están previstas desde 2028 y la configuración española definitiva, Saeta II, entre 2031 y 2035. A diciembre de 2026 aún no ha volado en servicio español.

*Nota de variante: Subvariante: Hürjet de serie adaptado con aviónica y sistemas españoles (navegación GENESIS y ordenador ETMC de GMV entre otros), denominado Saeta II en España en homenaje al HA-200. Servicio en España: ninguno todavía; contratado pero sin entregar. La designación AE.10 solo consta vista en la maqueta AE.10-01/231-01 de FEINDEF 2025 según fuente secundaria, sin confirmación oficial localizada.*

### Subvariante

- Fabricante: Turkish Aerospace (TAI/TUSAŞ) / Airbus Defence and Space (contratista principal en España) (Turquía/España) · Modelo: Hürjet · Subvariante: Hürjet configuración española Saeta II

| Especificación | Valor |
|---|---|
| Tripulación | 2 en tándem |
| Longitud | 13,6 m |
| Envergadura | 9,5 m |
| Altura | 4,1 m |
| Superficie alar | 25 m² |
| Motor | 1 × General Electric F404-GE-104 con poscombustión |
| Empuje | 53,07 kN en seco; 78,7 kN con poscombustión |
| Velocidad máxima | Mach 1,4 |
| Alcance | 1.960 km |
| Techo de servicio | 14.000 m |
| Carga útil | 3.402 kg en 7 estaciones |
| Límites g | +8 / −3 g |

### Imagen

- URL directa: https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/TAI_H%C3%BCrjet_Teknofest_2023.jpg/330px-TAI_H%C3%BCrjet_Teknofest_2023.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail
- Página de origen: https://en.wikipedia.org/wiki/TAI_H%C3%BCrjet
- Crédito: tolgaozbekcom · Licencia: CC BY 3.0 (según ficha del archivo citada por fuente secundaria; verificar en Commons antes de publicar) · En servicio español: genérica
- Nota: Prototipo turco en Teknofest 2023, no un Saeta II español; no existe aún avión español entregado que fotografiar en servicio.

### Discrepancias y huecos

- Designación AE.10: no confirmada oficialmente en las fuentes consultadas; solo consta en maqueta FEINDEF 2025 (AE.10-01) según fuente secundaria. Nombre Saeta II sí consta en prensa especializada y Revista Española de Defensa citada por ella.
- Cantidades: contratados 30 (diciembre de 2025); autorización hasta 45 y declaraciones de octubre de 2026 sobre 15 adicionales sin contrato formalizado a diciembre de 2026. No contar 45 como pedido.
- Calendario: entregas iniciales desde 2028 (lote de 21 + 9), sistema en tierra curso 2029-2030 y configuración española 2031-2035; fechas previstas, no hechos.
- Especificaciones del fabricante para el Hürjet base; las del Saeta II definitivo (pesos, aviónica final) no constan publicadas. Peso vacío/MTOW no oficiales.
- Importe 2.600 millones de euros es del programa ITS-C completo, no precio unitario del avión.

### Fuentes

- https://cdn.defensa.com/espana/gmv-culmina-revision-requisitos-dos-sistemas-criticos-saeta-ii
- https://www.flightglobal.com/fixed-wing/2025/12/spain-signs-for-30-tai-hurjet-trainers-with-deliveries-to-begin-in-2028/
- https://rumboalfa.com/es/fuerzas-armadas/espana/ejercito-del-aire-y-del-espacio/aeronaves/avion-entrenador-hurjet/
- https://envantermedya.com/es/es-hurjet-espana-precio-armamento-contrato/
- https://www.trtespanol.com/article/daf1c30f86af
- https://en.wikipedia.org/wiki/TAI_H%C3%BCrjet
