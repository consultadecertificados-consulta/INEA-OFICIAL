// folios.js - Base de datos completa de certificados INEA (60 Registros)
const baseDatos = {


    "a1b2c3d4-e5f6-47a8-b9c0-012e3f4a5b6ll779": { nombre:"YECENIA MARTINEZ CRUZ ", nivel: "SECUNDARIA", promedio: "8.6", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "SAN LUIS POTOSI", id: "7278262471" },
    "b2c3d4e5-f6a7-48b9-c0d1-023f4a5b6c727779": { nombre: "ANA ROSALBA BRISEÑO CARRANCO", nivel: "SECUNDARIA", promedio: "8.7", conclusion: "2016-08-15", emision: "2016-08-20", lugar:"GUADALAJARA, JALISCO ", id: "7379262582" },
    "c3d4e5f6-a7b8-49c0-d1e2-034a5b6c7d0077553": { nombre: "ELIZABETH COYOTE CASTAÑEDA", nivel: "SECUNDARIA", promedio: "8.6", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "TOLUCA,EDO MEX", id: "7480262693" },
    "d4e5f6a7-b8c9-40d1-e2f3-045b6c7d8e9477117": { nombre: "KARLA IRIS PEREZ MORALES", nivel: "SECUNDARIA", promedio: "8.7", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "GUSTAVO A. MADERO, CIUDAD DE MÉXICO", id: "7581262804" },
    "e5f6a7b8-c9d0-41e2-f3a4-050006c7d8e9f0578": { nombre: "CRUZ ALBERTO LEON MORALES", nivel: "SECUNDARIA", promedio: "7.3", conclusion: "2001-10-19", emision: "2001-10-20", lugar: "CHILPANCINGO DE LOS BRAVO,  GUERRERO", id: "7682262915" },
    "f6a7b8c9-d0e1-42f3-a4b5-067000d8e9f0a1670": { nombre: "SOLEDAD CRUZ MENDEZ ", nivel: "SECUNDARIA", promedio: "8.6", conclusion: "2025-07-15", emision: "2025-07-25", lugar: "VERACRUZ,VER", id: "7783263026" },
    "a7b8c9d0-e1f2-43a4-b5c6-070008e9f0a1b2777": { nombre: "CHRISTIAN EDUARDO VILLANUEVA AVIÑA", nivel: "SECUNDARIA", promedio: "8.6", conclusion: "2026-11-15", emision: "2026-11-20", lugar:"TIJUANA,BC", id: "7884263137" },
    "b8c9d0e1-f2a3-44b5-c6d7-080009f0a1b2c4556": { nombre: "MARIO ALBERTO GARCIA HERNANDEZ", nivel: "SECUNDARIA", promedio: "8.6", conclusion: "2016-07-15", emision: "2016-07-20", lugar: "ESTADO DE NUEVO LEON", id: "7985263248" },
    "c9d0e1f2-a3b4-45c6-d7e8-09f0a1000b2c3d4977": { nombre: "JONATHAN LORENZO CARDENAS ", nivel: "PRIMARIA", promedio: "8.6", conclusion: "2015-07-15", emision: "20-07-2015", lugar: "ESTADO DE MICHOACAN", id: "8086263359" },
    "d0e1f2a3-b4c5-46d7-e8f9-101b0002c3d40e5077": { nombre: "EDGAR RAUL ESPINOZA GARCIA", nivel: "SECUNDARIA", promedio: "8.8", conclusion: "2026-07-15", emision: "2026-07-20", lugar: "SALTILLO, COAHUILA", id: "8187263470" },
    "e1f2a3b4-c5d6-47e8-f90a-112c3d98798967776": { nombre: "JULIO ALBERTO GOMEZ ALEMAN", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2015-07-15", emision: "2015-07-20", lugar: "REYNOSA, TAMAULIPAS", id: "8288263581" },
    "f2a3b4c5-d6e7-48f9-0a1b-123d4e55430002878": { nombre: "ANGELES ROSALES ROJAS ", nivel: "PRIMARIA ", promedio: "8.6", conclusion: "2015-07-15", emision: "2015-07-20", lugar: "PUEBLA, PUEBLA", id: "8389263692" },
    "a3b4c5d6-e7f8-490a-1b2c-134e5f6000a7b8777": { nombre: "VICTORIA GUADALUPE IBARRA GARCIA ", nivel: "PRIMARIA ", promedio: "8.6", conclusion: "2026-07-15", emision: "2026-07-20", lugar: "SALTILLO, COAHUILA", id: "8490263803" },
    "b4c5d6e7-f890-4a1b-2c3d-145f6a7b8000c9758": { nombre: "MAURO BARCENAS ONOFRE ", nivel: "SECUNDARIA", promedio: "8.6", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "ESTADO DE HIDALGO ", id: "8591263914" },
    "c5d6e7f8-90a1-4b2c-3d4e-156a7b8c9d0000550": { nombre: "PEDRO LUIS  OROZCO MARTINEZ ", nivel: "SECUNDARIA", promedio: "8.6", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "TLAJOMULCO DE SUÑIGA, JALISCO", id: "8692264025" },
    "d6e7f890-a1b2-4c3d-4e5f-167b8c9d0000e5559": { nombre: "MIRNA PEREZ ZUNUN ", nivel: "SECUNDARIA", promedio: "8.6", conclusion: "2015-07-15", emision: "2015-07-20", lugar: "CHIAPAS, CHIAPAS", id: "8793264136" },
    "e7f890a1-b2c3-4d4e-5f6a-178c9d0e1000f2768": { nombre: "MAIRA IVONNE CASTRO MARQUEZ", nivel: "SECUNDARIA", promedio: "8.6", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "IRAPUATO, GUANAJUATO ", id: "8894264247" },
    "f890a1b2-c3d4-4e5f-6a7b-189000d0e1f2a3658": { nombre: "ANTONIO ALEJANDRO RAMIREZ MACIAS", nivel: "SECUNDARIA", promedio: "8.6", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "ESTADO DE COAHUILA", id: "8995264358" },
    "90a1b2c3-d4e5-4f6a-7b8c-190e1f2a3b0084998": { nombre: "SAID MISAEL RIVAS CAMACHO", nivel: "SECUNDARIA", promedio: "8.6", conclusion: "2015-07-15", emision: "2015-07-20", lugar: "MEXICALI, BAJA CALIFORNIA", id: "9096264469" },
    "0a1b2c3d-4e5f-46a7-b8c9-20e0001f2a3b4c069": { nombre: "JESUS MORALES OLEA", nivel: "SECUNDARIA", promedio: "8.6", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "ACAPULCO DE JUAREZ, GUERRERO", id: "9197264570" },
    "1b2c3d4e-5f6a-47b8-c9d0-21001f2a3b4c5d179": { nombre: "KARLA PAOLA GOMEZ MELENDEZ", nivel: "SECUNDARIA", promedio: "8.6", conclusion: "2021-07-15", emision: "2021-07-20", lugar: "BENITO JUAREZ, QUINTANA ROO", id: "9298264681" },
    "2c3d4e5f-6a7b-48c9-d0e1-22097a3b4c5d6e758": { nombre: "MARIA DEL ROSARIO MUÑOZ ISLAS", nivel: "PRIMARIA", promedio: "8.5", conclusion: "2010-02-17", emision: "2010-02-20", lugar: "TUXPAN DE RODRIGUEZ CANO, VER", id: "9399264792" },
    "3d4e5f6a-7b8c-49d0-e1f2-23b4c0065d6e7f578": { nombre: "MARIA DEL ROSARIO MUÑOZ ISLAS", nivel: "SECUNDARIA", promedio: "8.9", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "TUXPAN DE RODRIGUEZ CANO, VER", id: "9410264903" },
    "4e5f6a7b-8c9d-40e1-f2a3-24000c5d6e7f89459": { nombre: "OMAR ROMERO FLORES", nivel: "SECUNDARIA", promedio: "8.9", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "TOLUCA,  EDO MEX", id: "9511265014" },
    "5f6a7b8c-9d0e-41f2-a3b4-25d6e7f888890a558": { nombre: "CIRILO SANTIAGO HERNANDEZ", nivel: "SECUNDARIA", promedio: "8.9", conclusion: "2010-07-15", emision: "2010-07-20", lugar: "HUEYAPAN DE OCAMPO, VERACRUZ", id: "9612265125" },
    "6a7b8c9d-0e1f-42a3-b4c5-26e7f000890a1b65": { nombre: "ANGEL OSWALDO MATEO SUAREZ", nivel: "SECUNDARIA", promedio: "8.9", conclusion: "2026-10-15", emision: "2026-10-20", lugar: "CALKINI, CAMPECHE", id: "9713265236" },
    "7b8c9d0e-1f2a-43b4-c5d6-27f890a1b2c700075": { nombre: "ADOLFO CADENA DE LA CRUZ", nivel: "SECUNDARIA", promedio: "8.7", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "REYNOSA, TAMAULIPAS", id: "9814265347" },
    "8c9d0e1f-2a3b-44c5-d6e7-2890a0001b2c3d87-": { nombre: "FELIX ALFREDO HERNANDEZ SALINAS", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "TIJUANA, BC", id: "9915265458" },
    "9d0e1f2a-3b4c-45d6-e7f8-29a1b2c0003d4e577": { nombre: "PATRIK DANIEL HERNANDEZ TORRES", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "CHILPANCINGO, GUERRERO", id: "1016265569" },
    "0e1f2a3b-4c5d-46e7-f890-30b2c3d0004e5f045": { nombre: "DOROTEO PEREZ CRUZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "OCOSINGO, CHIAPAS", id: "1117265670" },
    "1f2a3b4c-5d6e-47f8-90a1-31c3d4e5000f65577": { nombre: "REBECA  MAYELI PEREZ SIMON", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2014-07-15", emision: "2014-07-20", lugar: "PAJAPAN, VERACRUZ", id: "1218265781" },
    "2a3b4c5d-6e7f-4809-a1b2-32d4e5f6099a7b444": { nombre: "AMALIA GUADALUPE PIÑON CARMONA", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "JESUS MARIA, AGUASCALIENTES", id: "1319265892" },
    "3b4c5d6e-7f89-490a-1b2c-334e5f6a7330b835": { nombre: "JOVANNY DAVID FLORES LOPEZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "IZTAPALAPA, CDMX", id: "1420266003" },
    "4c5d6e7f-890a-4a1b-2c3d-345f6a0097b8c9455": { nombre: "OMAR EDUARDO MONDRAGON RAMIREZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2023-07-15", emision: "2023-07-20", lugar: "URUAPAN,  MICHOACAN", id: "1521266114" },
    "5d6e7f89-0a1b-4b2c-3d4e-356a7b8c9d0000577": { nombre: "RODRIGO GOMEZ BUSTOS", nivel: "PRIMARIA", promedio: "8.5", conclusion: "2025-06-15", emision: "2025-06-20", lugar: "CHIHUAHUA,   CHIHUAHUA ", id: "1622266225" },
    "6d7e8f90-a1b2-4c3d-4e5f-367b8c9d0e10006": { nombre: "EMILIANO GUADALUPE RODRIGUEZ TREVIÑO", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2026-08-15", emision: "2026-08-20", lugar: "RAMOS ARIZPE,  COAHUILA", id: "1723266336" },
    "7e8f90a1-b2c3-4d4e-5f6a-378c9d0e1f0062445": { nombre: "KARLA JAQUELINE LOPEZ MIRELES", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-03-17", emision: "2025-07-20", lugar: "REYNOSA,TAMAULIPAS", id: "1824266447" },
    "8f90a1b2-c3d4-4e5f-6a7b-389d0e1f2a0038574": { nombre: "MIGUEL ANGEL CISNEROS ALVARADO", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "REYNOSA , TAMAULIPAS", id: "1925266558" },
    "90a1b2c3-d4e5-4f6a-7b8c-390e1f2a3b4987677": { nombre: "BRANDON KREING LOPEZ LUNA", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "PUEBLA ,PUEBLA", id: "2026266669" },
    "b2c3d4e5-5f6a-47b8-c9d0-40f2a3b0004c5d555": { nombre: "JOSE MANUEL VERA MOLINA", nivel: "SECUNDARIA", promedio: "8.7", conclusion: "2025-05-25", emision: "2025-05-26", lugar: " NOGALES,   SONORA", id: "2127266770" },
    "b2c3d4e5-5f6a-47b8-c9d0-41f2a3b000400c5d5": { nombre: "FERNANDO ANWAR GUARDADO FIGAROLA", nivel: "PRIMARIA", promedio: "8.5", conclusion: "2023-04-17", emision: "2023-04-20", lugar: "CHIAPAS,  CHIAPAS", id: "2228266881" },
    "c3d4e5f6-6a7b-48c9-d0e1-42a3000b4c5d6e666": { nombre: "MARCO ARTURO LOPEZ CASTILLO", nivel: "SECUNDARIA", promedio: "8.7", conclusion: "2015-08-15", emision: "2015-08-20", lugar: "COLIMA, COLIMA", id: "2329266992" },
    "d4e5f6a7-7b8c-49d0-e1f2-43b4c5d6e7f440004": { nombre: "GUSTAVO ESPINDOLA VIOLANTE", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-03-17", emision: "2025-03-20", lugar: "CUAUTLA, MORELOS", id: "2430267103" },
    "e5f6a7b8-8c9d-40e1-f2a3-44c5d6e7f80009466": { nombre: "JOSE LUIS VICTORIANO REGALADO", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-03-17", emision: "2025-03-20", lugar: "ACUÑA,   COAHUILA ", id: "2531267214" },
    "f6a7b8c9-9d0e-41f2-a3b4-45d6000e7f890a566": { nombre: "DANIEL MORENO NAJERA", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "TIJUANA,  BC", id: "2632267325" },
    "6a7b8c9d-1e1f-42a3-b4c5-46e7000f890a1b675": { nombre: "LEONARDO GALLEGOS ROJAS", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2018-07-15", emision: "2018-07-20", lugar: "SAN MIGUEL DE ALLENDE,    GUANAJUATO ", id: "2733267436" },
    "7b8c9d0e-2f2a-43b4-c5d6-47f890a1b0002c765": { nombre: "JAZIBED MENDOZA PIÑA", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "TOLUCA,  EDO MEX", id: "2834267547" },
    "8c9d0e1f-3a3b-44c5-d6e7-4890a1b2c3000d886": { nombre: "ANGELICA DANIELA DAMIAN CRUZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "CANCUN,   QUINTANARO", id: "2935267658" },
    "9d0e1f2a-4b4c-45d6-e7f8-49a1b2c3d0004e966": { nombre: "SARA VERONICA NAJERA MOGOLLAN", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2015-07-15", emision: "2015-07-20", lugar: "AZCAPOTZALCO,  CDMX", id: "3036267769" },
    "0e1f2a3b-5c5d-46e7-f890-50b2c3d0004e5f056": { nombre: "JOSE JULIAN  CHAGALA RAMIREZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "MUNICIPIO DE MEDELLIN DE BRAVO,  VERACRUZ ", id: "3137267870" },
     // --- SEGUNDA TANDA DE REGISTROS SIMULADOS (50 ADICIONALES) ---
    "f7a1b2c3-d4e5-4a6b-c7d8-51f0a1b2c0003d169": { nombre: "FRANCISCA OLVERA MARTINEZ", nivel: "SECUNDARIA", promedio: "8.7", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "MONTERREY, NUEVO LEON", id: "3238267981" },
    "e6b2c3d4-f5a6-4b7c-d8e9-52a1b0002c3d4e255": { nombre: "ERIKA HERNANDEZ PEREZ", nivel: "SECUNDARIA", promedio: "8.7", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "ESTADO DE SAN LUIS POTOSI", id: "3339268092" }, 
    "d5c3d4e5-a6f7-4c8d-e9f0-53b2c3d4e5f36-": { nombre: "ESPERANZA GONZALEZ REYES", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "HIDALGO,   TAMAULIPAS", id: "3440268203" },
    "c4d4e5f6-b7a8-4d9e-f0a1-54c3d4e5f6a477": { nombre: "MARIO EFRAIN RODRIGUEZ MARTINEZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "LEÓN DE LOS ALDAMA,  GTO", id: "3541268314" },
    "b3e5f6a7-c8b9-4e0f-a1b2-55d4e5f6a7b577": { nombre: "OMAR SANTIAGO MARTINEZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "NICOLÁS ROMERO,   EDO MEX", id: "3642268425" },
    "a2f6a7b8-d9c0-4f1a-b2c3-56e5f6a7b8c657": { nombre: "JOSE LEONARDO MARTINEZ NIEVES", nivel: "PRIMARIA", promedio: "8.5", conclusion: "2026-07-15", emision: "2026-07-20", lugar: "GUADALAJARA,  JALISCO", id: "3743268536" },
    "91a7b8c9-e0d1-4a2b-c3d4-57f6a7b8c9d777": { nombre: "MARISOL PEREZ SANDOVAL", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2026-01-15", emision: "2026-01-20", lugar: "AZCAPOTZALCO,  CDMX", id: "3844268647" },
    "80b8c9d0-f1e2-4b3c-d4e5-58a7b8c9d0e877": { nombre: "JESSICA GABRIELA CRUZ SALDAÑA", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2021-07-15", emision: "2021-07-20", lugar: "NEZAHUALCÓYOTL,   EDO MEX", id: "3945268758" },
    "79c9d0e1-a2f3-4c4d-e5f6-59b8c9d0e1f9758": { nombre: "JESUS IVAN LOPEZ LUGO", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2026-08-17", emision: "2026-08-23", lugar: "MONTERREY,  NUEVO LEON ", id: "4046268869" },
    "68d0e1f2-b3a4-4d5e-f6a7-60c9d0e1f2a077": { nombre: "JUAN FRANCISCO FLORES GARCIA", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2019-07-15", emision: "2019-07-20", lugar: "VERACRUZ, VER", id: "4147268970" },
    "57e1f2a3-c4b5-4e6f-a7b8-61d0e1f2a3b178": { nombre: "ROBERTO LOPEZ HERNANDEZ", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "1990-07-15", emision: "1990-07-20", lugar: "LAS CHOAPAS, VERACRUZ", id: "4248269081" },
    "46f2a3b4-d5c6-4f7a-b8c9-62e1f2a3b4c258": { nombre: "JULIO DAVID HERNANDEZ DE LEON", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2017-07-15", emision: "2017-07-20", lugar: "TAPACHULA, CHIAPAS", id: "4349269192" },
    "35a3b4c5-e6d7-4a8b-c9d0-63f2a3b4c5d357": { nombre: "MARIA GUADALUPE ANGELES RENDON", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "NAUCALPAN, EDO MEX", id: "4450269303" },
    "24b4c5d6-f7e8-4b9c-d0e1-64a3b4c5d6e457": { nombre: "ALDAIR JUAREZ MONTERO", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "TLAHUAC, CDMX", id: "4551269414" },
    "13c5d6e7-a8f9-4c0a-1b2c-654e5f6a7b8575": { nombre: "ANA PATRICIA LAGUNA PALOMARES", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2026-07-15", emision: "2026-07-20", lugar: "TORREON , COAHUILA", id: "4652269525" },
    "02d6e7f8-b9a0-4d1b-2c3d-665f6a7b8c9677": { nombre: "MARIA GABRIELA PUAP VALDEZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "NOGALES , SONORA", id: "4753269636" },
    "91e7f890-c0b1-4e2c-3d4e-676a7b8c9d0757": { nombre: "JOSE FRANCISCO GAETA SALGADO", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2023-11-15", emision: "2023-11-20", lugar: "NAUCALPAN DE JUAREZ,EDO MEX", id: "4854269747" },
    "80f890a1-d1c2-4f3d-4e5f-687b8c9d0e1877": { nombre: "CESAR DANILO LIÑAN ORNELAS", nivel: "SECUNDARIA", promedio: "8.6", conclusion: "2026-04-20", emision: "2026-04-27", lugar: "SAN NICOLAS DE LA GARZA, NUEVO LEON", id: "4955269858" },
    "79a90a1b-e2d3-4a4e-5f6a-698c9d0e1f2977": { nombre: "MARIA SELENE TREJO RANGEL", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "REYNOSA, TAMAULIPAS", id: "5056269969" },
    "68b0b1c2-f3e4-4b5f-6a7b-709d0e1f2a3077": { nombre: "JOSE LUIS HERNANDEZ GOMEZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2020-11-15", emision: "2020-11-20", lugar: "NEZAHUALCÓYOTL, EDO MEX", id: "5157270070" },
    "57c1c2d3-a4f5-4c6a-7b8c-710e1f2a3b4177": { nombre: "JOSE JOAQUIN VILLALOBOS MORENO", nivel: "SECUNDARIA", promedio: "6.8", conclusion: "14-06-2022", emision: "2022-06-14", lugar: "ECATEPEC, EDO MEX", id: "5258270181" },
    "46d2d3e4-b5a6-4d7b-8c9d-721f2a3b4c5277": { nombre: "RENE SANTOS ARIAS", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2020-11-15", emision: "2020-11-20", lugar: "SOTEAPAN, VERACRUZ", id: "5359270292" },
    "35e3e4f5-c6b7-4e8c-9d0e-732a3b4c5d6377": { nombre: "JAIR ANUAR ESQUIVEL AMBRIZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2024-11-15", emision: "2024-11-20", lugar: "TLALNEPANTLA,EDO MEX", id: "5460270403" },
    "24f4f5a6-d7c8-4f9d-0e1f-743b4c5d6e7477": { nombre: "FRANSISCANO MARTINEZ CRISANTO", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2015-11-15", emision: "2015-11-20", lugar: "TEZONAPA, VERACRUZ", id: "5561270514" },
    "13a5a6b7-e8d9-4a0e-1f2a-754c5d6e7f8577": { nombre: "OSCAR CORREA MIMILA", nivel: "SECUNDARIA", promedio: "8.2", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "ECATEPEC, EDO MEX", id: "5662270625" },
    "02b6b7c8-f9a0-4b1f-2a3b-765d6e7f890677": { nombre: "ANA MARIA SAMANIEGO CHAVEZ", nivel: "SECUNDARIA", promedio: "8.2", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "GUADALUPE, NL", id: "5763270736" },
    "91c7c8d9-a0b1-4c2a-3b4c-776e7f890a1777": { nombre: "MARCOS ELOY RAMOS HERNANDEZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2015-11-15", emision: "2015-11-20", lugar: "APODACA, NUEVO LEÓN", id: "5864270847" },
    "0d8d9e0-b1c2-4d3b-4c5d-780f890a1b28757": { nombre: "GIOVANNI DAVID TOVAR SERVIN", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-05-25", emision: "2025-05-30", lugar: "TOLUCA, EDO,MEX", id: "5965270958" },
    "79e9e0f1-c2d3-4e4c-5d6e-79890a1b2c3977": { nombre: "MARCO ANTONIO CRUZ RECILLAS", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2017-11-15", emision: "2017-11-15", lugar: "TOLUCA, EDO MEX", id: "6066271069" },
    "68f0f1a2-d3e4-4f5d-6e7f-800a1b2c3d4055": { nombre: "MARELI ALEJANDRO ALOR", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "JALTIPAN , VERACRUZ ", id: "6167271170" },
    "57a1a2b3-e4d5-4a6e-7f89-811b2c3d4e5177": { nombre: "RODOLFO LEDEZMA HERNANDEZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2015-11-15", emision: "2015-11-20", lugar: "NEZAHUALCÓYOTL, EDO MEX", id: "6268271281" },
    "46b2b3c4-f5a6-4b7f-890a-822c3d4e5f6555": { nombre: "PABLO SILVA FUENTES", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "TOLUCA, ESTADO DE MÉXICO", id: "6369271392" },
    "35c3c4d5-a6b7-4c80-a1b2-83d4e5f6a7b377": { nombre: "JOSE RUBEN DENIS PEÑA", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2022-11-15", emision: "2022-11-20", lugar: "TONALA, JALISCO", id: "6470271503" },
    "24d4d4e6-b7c8-4d91-b2c3-84e5f6a7b8c477": { nombre: "BEATRIZ JOSEFINA GONZALEZ SANCHEZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2024-11-15", emision: "2024-11-20", lugar: "TULTITLAN, EDO MEX", id: "6571271614" },
    "13e5e5f7-c8d9-4e02-c3d4-85f6a7b8c9d777": { nombre: "LUIS ARTURO RAZO SALAZAR", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2021-11-15", emision: "2021-11-20", lugar: "SAN LUIS POTOSI", id: "6672271725" },
    "02f6f6a8-d9e0-4f13-d4e5-86a7b8c9d0e677": { nombre: "SALVADOR DE JESUS FLORES CASTOR", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "MONTERREY, NL", id: "6773271836" },
    "91a7a7b9-e0f1-4a24-e5f6-87b8c9d0e1f777": { nombre: "MARIA DE LOURDES ESTRADA ROSAS", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2015-11-15", emision: "2015-11-20", lugar: "TLALNEPANTLA DE BAZ, EDO MEX", id: "6874271947" },
    "80b8b8c0-f1a2-4b35-f6a7-88c9d0e1f2a877": { nombre: "VICTORIA CELINA BARAJAS BENUTO", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-07-17", emision: "2025-07-25", lugar: "COLIMA, COLIMA", id: "6975272058" },
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    "a1b2c3d4-e5f6-47a8-b9c0-1d2e3f4a5b6ll7777": { nombre: "GIOVANNI CORTES GUERRA", nivel: "PRIMARIA", promedio: "8.3", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "VILLAMAR,  MICHOACAN", id: "7278262471" },
    "b2c3d4e5-f6a7-48b9-c0d1-2e3f4a5b6c7277": { nombre: "MANUEL ALEJANDRO JUAREZ GONZALEZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "MONTERREY, NUEVO LEON", id: "7379262582" },
    "c3d4e5f6-a7b8-49c0-d1e2-3f4a5b6c7d0077553": { nombre: "NOEL AVILA RAMIREZ", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "ESTADO DE CHIHUAHUA", id: "7480262693" },
    "d4e5f6a7-b8c9-40d1-e2f3-4a5b6c7d8e9477117": { nombre: "FLOR DEL ROSARIO CACERES CARAVANTES", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2015-07-15", emision: "2015-07-20", lugar: "IXTAPALUCA,  ESTADO DE MÉXICO", id: "7581262804" },
    "e5f6a7b8-c9d0-41e2-f3a4-5b0006c7d8e9f0577": { nombre: "NOEL AVILA RAMIREZ", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "ESTADO DE CHIHUAHUA", id: "7682262915" },
    "f6a7b8c9-d0e1-42f3-a4b5-6c7000d8e9f0a1670": { nombre: "MARIBEL GARCIA ORTIZ", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2010-07-15", emision: "2010-07-25", lugar: "CD JUAREZ, CHIHUAHUA", id: "7783263026" },
    "a7b8c9d0-e1f2-43a4-b5c6-7d0008e9f0a1b2777": { nombre: "DIEGO ARMANDO GAEL OLMOS CARRILLO", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "TONALA, JALISCO", id: "7884263137" },
    "b8c9d0e1-f2a3-44b5-c6d7-8e0009f0a1b2c4556": { nombre: "ERNESTO PEREZ MONTOYA", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "MONTERREY, NUEVO LEON", id: "7985263248" },
    "c9d0e1f2-a3b4-45c6-d7e8-9f0a1000b2c3d4977": { nombre: "GEIDY MARIELA  PEREZ  VASQUEZ", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2016-07-15", emision: "2016-07-20", lugar: "JOLALPAN, PUEBLA", id: "8086263359" },
    "d0e1f2a3-b4c5-46d7-e8f9-0a1b0002c3d40e500": { nombre: "VICTORIA CALIXTO HERNANDEZ", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "1992-07-15", emision: "1992-07-20", lugar: "LAS CHOAPAS, VERACRUZ", id: "8187263470" },
    "e1f2a3b4-c5d6-47e8-f90a-1b2c3d98798967776": { nombre: "JULIO ALBERTO GOMEZ ALEMAN", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2015-07-15", emision: "2015-07-20", lugar: "REYNOSA, TAMAULIPAS", id: "8288263581" },
    "f2a3b4c5-d6e7-48f9-0a1b-2c3d4e5543000287-": { nombre: "JOSE ISRAEL ALCANTARA PICHARDO", nivel: "SECUNDARIA", promedio: "8.7", conclusion: "2005-07-15", emision: "2005-07-20", lugar: "SAN FRANCISCO SOYANIQUILPAN,EDO MEX", id: "8389263692" },
    "a3b4c5d6-e7f8-490a-1b2c-3d4e5f6000a7b877-": { nombre: "VICTORIA JANETH CADENA HERNANDEZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2024-07-15", emision: "2024-07-20", lugar: "CULIACÁN, SINALOA", id: "8490263803" },
    "b4c5d6e7-f890-4a1b-2c3d-4e5f6a7b8000c9750": { nombre: "ANA KAREN DE ITA CRUZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "AMOZOC, PUEBLA", id: "8591263914" },
    "c5d6e7f8-90a1-4b2c-3d4e-5f6a7b8c9d0000557": { nombre: "JOSE EDUARDO ALCARAZ GONZALEZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "TIJUANA, BC", id: "8692264025" },
    "d6e7f890-a1b2-4c3d-4e5f-6a7b8c9d0000e5557": { nombre: "ANA ROSA GARCIA TORRES", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2019-07-15", emision: "2019-07-20", lugar: "ECATEPEC, EDO MEX", id: "8793264136" },
    "e7f890a1-b2c3-4d4e-5f6a-7b8c9d0e1000f2766": { nombre: "SERGIO HAUMADA ESCATEL", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "MEXICALI, BC", id: "8894264247" },
    "f890a1b2-c3d4-4e5f-6a7b-8c9000d0e1f2a3655": { nombre: "MAURICIO ALEJANDRO HERNANDEZ SALINAS", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2026-06-15", emision: "2026-06-20", lugar: "MEXICALI, BC", id: "8995264358" },
    "90a1b2c3-d4e5-4f6a-7b8c-9d0e1f2a3b0084996": { nombre: "MELISSA MONTELONGO RAMIREZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2002-07-15", emision: "2002-07-20", lugar: "JIMENEZ, COAHUILA", id: "9096264469" },
    "0a1b2c3d-4e5f-46a7-b8c9-d0e0001f2a3b4c066": { nombre: "HECTOR DAMIAN ALVAREZ RAMOS", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2015-07-15", emision: "2025-07-20", lugar: "GUADALAJARA, JALISCO", id: "9197264570" },
    "1b2c3d4e-5f6a-47b8-c9d0-e0001f2a3b4c5d178": { nombre: "ERASMO VERDUGO VAZQUEZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "TAPACHULA, CHIAPAS", id: "9298264681" },
    "2c3d4e5f-6a7b-48c9-d0e1-f2097a3b4c5d6e757": { nombre: "RODRIGO SAAVEDRA ARCEGA", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "MEXICALI, BC", id: "9399264792" },
    "3d4e5f6a-7b8c-49d0-e1f2-a3b4c0065d6e7f575": { nombre: "JOSE ALEJANDRO ORNELAS SANCHEZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "SALTILLO, COAHUILA", id: "9410264903" },
    "4e5f6a7b-8c9d-40e1-f2a3-b4000c5d6e7f89457": { nombre: "EVELIN JEZABEL  LEON CERVANTES", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "AGUASCALIENTES", id: "9511265014" },
    "5f6a7b8c-9d0e-41f2-a3b4-c5d6e7f888890a557": { nombre: "MARIA DE LOS ANGELES DE LA VEGA MORENO", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2013-07-15", emision: "2013-07-20", lugar: "AZCAPOTZALCO,CDMX", id: "9612265125" },
    "6a7b8c9d-0e1f-42a3-b4c5-d6e7f000890a1b657": { nombre: "FELICIA DEL CARMEN SALINAS ALVARADO", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "TIJUANA, BC", id: "9713265236" },
    "7b8c9d0e-1f2a-43b4-c5d6-e7f890a1b2c700077": { nombre: "MARIA CONCEPCION GASPAR DEL CARMEN", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2011-07-15", emision: "2011-07-20", lugar: "FORTIN, VER", id: "9814265347" },
    "8c9d0e1f-2a3b-44c5-d6e7-f890a0001b2c3d877": { nombre: "FELIX ALFREDO HERNANDEZ SALINAS", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "TIJUANA, BC", id: "9915265458" },
    "9d0e1f2a-3b4c-45d6-e7f8-90a1b2c0003d4e577": { nombre: "PATRIK DANIEL HERNANDEZ TORRES", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "CHILPANCINGO, GUERRERO", id: "1016265569" },
    "0e1f2a3b-4c5d-46e7-f890-a1b2c3d0004e5f045": { nombre: "DOROTEO PEREZ CRUZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "OCOSINGO, CHIAPAS", id: "1117265670" },
    "1f2a3b4c-5d6e-47f8-90a1-b2c3d4e5000f65577": { nombre: "REBECA  MAYELI PEREZ SIMON", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2014-07-15", emision: "2014-07-20", lugar: "PAJAPAN, VERACRUZ", id: "1218265781" },
    "2a3b4c5d-6e7f-4809-a1b2-c3d4e5f6099a7b444": { nombre: "AMALIA GUADALUPE PIÑON CARMONA", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "JESUS MARIA, AGUASCALIENTES", id: "1319265892" },
    "3b4c5d6e-7f89-490a-1b2c-3d4e5f6a7330b835": { nombre: "JOVANNY DAVID FLORES LOPEZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "IZTAPALAPA, CDMX", id: "1420266003" },
    "4c5d6e7f-890a-4a1b-2c3d-4e5f6a0097b8c9455": { nombre: "OMAR EDUARDO MONDRAGON RAMIREZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2023-07-15", emision: "2023-07-20", lugar: "URUAPAN,  MICHOACAN", id: "1521266114" },
    "5d6e7f89-0a1b-4b2c-3d4e-5f6a7b8c9d0000577": { nombre: "RODRIGO GOMEZ BUSTOS", nivel: "PRIMARIA", promedio: "8.5", conclusion: "2025-06-15", emision: "2025-06-20", lugar: "CHIHUAHUA,   CHIHUAHUA ", id: "1622266225" },
    "6d7e8f90-a1b2-4c3d-4e5f-6a7b8c9d0e10006": { nombre: "EMILIANO GUADALUPE RODRIGUEZ TREVIÑO", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2026-08-15", emision: "2026-08-20", lugar: "RAMOS ARIZPE,  COAHUILA", id: "1723266336" },
    "7e8f90a1-b2c3-4d4e-5f6a-7b8c9d0e1f0062445": { nombre: "KARLA JAQUELINE LOPEZ MIRELES", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-03-17", emision: "2025-07-20", lugar: "REYNOSA,TAMAULIPAS", id: "1824266447" },
    "8f90a1b2-c3d4-4e5f-6a7b-8c9d0e1f2a0038574": { nombre: "MIGUEL ANGEL CISNEROS ALVARADO", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "REYNOSA , TAMAULIPAS", id: "1925266558" },
    "90a1b2c3-d4e5-4f6a-7b8c-9d0e1f2a3b4987677": { nombre: "BRANDON KREING LOPEZ LUNA", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "PUEBLA ,PUEBLA", id: "2026266669" },
    "b2c3d4e5-5f6a-47b8-c9d0-e1f2a3b0004c5d555": { nombre: "JOSE MANUEL VERA MOLINA", nivel: "SECUNDARIA", promedio: "8.7", conclusion: "2025-05-25", emision: "2025-05-26", lugar: " NOGALES,   SONORA", id: "2127266770" },
    "b2c3d4e5-5f6a-47b8-c9d0-e1f2a3b000400c5d5": { nombre: "FERNANDO ANWAR GUARDADO FIGAROLA", nivel: "PRIMARIA", promedio: "8.5", conclusion: "2023-04-17", emision: "2023-04-20", lugar: "CHIAPAS,  CHIAPAS", id: "2228266881" },
    "c3d4e5f6-6a7b-48c9-d0e1-f2a3000b4c5d6e666": { nombre: "MARCO ARTURO LOPEZ CASTILLO", nivel: "SECUNDARIA", promedio: "8.7", conclusion: "2015-08-15", emision: "2015-08-20", lugar: "COLIMA, COLIMA", id: "2329266992" },
    "d4e5f6a7-7b8c-49d0-e1f2-a3b4c5d6e7f440004": { nombre: "GUSTAVO ESPINDOLA VIOLANTE", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-03-17", emision: "2025-03-20", lugar: "CUAUTLA, MORELOS", id: "2430267103" },
    "e5f6a7b8-8c9d-40e1-f2a3-b4c5d6e7f80009466": { nombre: "JOSE LUIS VICTORIANO REGALADO", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-03-17", emision: "2025-03-20", lugar: "ACUÑA,   COAHUILA ", id: "2531267214" },
    "f6a7b8c9-9d0e-41f2-a3b4-c5d6000e7f890a566": { nombre: "DANIEL MORENO NAJERA", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "TIJUANA,  BC", id: "2632267325" },
    "6a7b8c9d-1e1f-42a3-b4c5-d6e7000f890a1b675": { nombre: "LEONARDO GALLEGOS ROJAS", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2018-07-15", emision: "2018-07-20", lugar: "SAN MIGUEL DE ALLENDE,    GUANAJUATO ", id: "2733267436" },
    "7b8c9d0e-2f2a-43b4-c5d6-e7f890a1b0002c765": { nombre: "JAZIBED MENDOZA PIÑA", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "TOLUCA,  EDO MEX", id: "2834267547" },
    "8c9d0e1f-3a3b-44c5-d6e7-f890a1b2c3000d886": { nombre: "ANGELICA DANIELA DAMIAN CRUZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "CANCUN,   QUINTANARO", id: "2935267658" },
    "9d0e1f2a-4b4c-45d6-e7f8-90a1b2c3d0004e966": { nombre: "SARA VERONICA NAJERA MOGOLLAN", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2015-07-15", emision: "2015-07-20", lugar: "AZCAPOTZALCO,  CDMX", id: "3036267769" },
    "0e1f2a3b-5c5d-46e7-f890-a1b2c3d0004e5f056": { nombre: "JOSE JULIAN  CHAGALA RAMIREZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "MUNICIPIO DE MEDELLIN DE BRAVO,  VERACRUZ ", id: "3137267870" },
     // --- SEGUNDA TANDA DE REGISTROS SIMULADOS (50 ADICIONALES) ---
    "f7a1b2c3-d4e5-4a6b-c7d8-e9f0a1b2c0003d166": { nombre: "BRIAN ALEXIS AGUILAR BAUTISTA", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2026-07-15", emision: "2026-07-20", lugar: "EL MARQUÉS,  QUERÉTARO", id: "3238267981" },
    "e6b2c3d4-f5a6-4b7c-d8e9-f0a1b0002c3d4e255": { nombre: "ISAIAS ANGEL RESENDIS", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2015-07-15", emision: "2015-07-20", lugar: "CD JUAREZ , CHIHUAHUA", id: "3339268092" }, 
        
    "d5c3d4e5-a6f7-4c8d-e9f0-a1b2c3d4e5f366": { nombre: "ESPERANZA GONZALEZ REYES", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "HIDALGO,   TAMAULIPAS", id: "3440268203" },
    "c4d4e5f6-b7a8-4d9e-f0a1-b2c3d4e5f6a477": { nombre: "MARIO EFRAIN RODRIGUEZ MARTINEZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "LEÓN DE LOS ALDAMA,  GTO", id: "3541268314" },
    "b3e5f6a7-c8b9-4e0f-a1b2-c3d4e5f6a7b577": { nombre: "OMAR SANTIAGO MARTINEZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "NICOLÁS ROMERO,   EDO MEX", id: "3642268425" },
    "a2f6a7b8-d9c0-4f1a-b2c3-d4e5f6a7b8c657": { nombre: "JOSE LEONARDO MARTINEZ NIEVES", nivel: "PRIMARIA", promedio: "8.5", conclusion: "2026-07-15", emision: "2026-07-20", lugar: "GUADALAJARA,  JALISCO", id: "3743268536" },
    "91a7b8c9-e0d1-4a2b-c3d4-e5f6a7b8c9d777": { nombre: "MARISOL PEREZ SANDOVAL", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2026-01-15", emision: "2026-01-20", lugar: "AZCAPOTZALCO,  CDMX", id: "3844268647" },
    "80b8c9d0-f1e2-4b3c-d4e5-f6a7b8c9d0e877": { nombre: "JESSICA GABRIELA CRUZ SALDAÑA", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2021-07-15", emision: "2021-07-20", lugar: "NEZAHUALCÓYOTL,   EDO MEX", id: "3945268758" },
    "79c9d0e1-a2f3-4c4d-e5f6-a7b8c9d0e1f9758": { nombre: "JESUS IVAN LOPEZ LUGO", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2026-08-17", emision: "2026-08-23", lugar: "MONTERREY,  NUEVO LEON ", id: "4046268869" },
    "68d0e1f2-b3a4-4d5e-f6a7-b8c9d0e1f2a077": { nombre: "JUAN FRANCISCO FLORES GARCIA", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2019-07-15", emision: "2019-07-20", lugar: "VERACRUZ, VER", id: "4147268970" },
    "57e1f2a3-c4b5-4e6f-a7b8-c9d0e1f2a3b178": { nombre: "ROBERTO LOPEZ HERNANDEZ", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "1990-07-15", emision: "1990-07-20", lugar: "LAS CHOAPAS, VERACRUZ", id: "4248269081" },
    "46f2a3b4-d5c6-4f7a-b8c9-d0e1f2a3b4c258": { nombre: "JULIO DAVID HERNANDEZ DE LEON", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2017-07-15", emision: "2017-07-20", lugar: "TAPACHULA, CHIAPAS", id: "4349269192" },
    "35a3b4c5-e6d7-4a8b-c9d0-e1f2a3b4c5d357": { nombre: "MARIA GUADALUPE ANGELES RENDON", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "NAUCALPAN, EDO MEX", id: "4450269303" },
    "24b4c5d6-f7e8-4b9c-d0e1-f2a3b4c5d6e457": { nombre: "ALDAIR JUAREZ MONTERO", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "TLAHUAC, CDMX", id: "4551269414" },
    "13c5d6e7-a8f9-4c0a-1b2c-3d4e5f6a7b8575": { nombre: "ANA PATRICIA LAGUNA PALOMARES", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2026-07-15", emision: "2026-07-20", lugar: "TORREON , COAHUILA", id: "4652269525" },
    "02d6e7f8-b9a0-4d1b-2c3d-4e5f6a7b8c9677": { nombre: "MARIA GABRIELA PUAP VALDEZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "NOGALES , SONORA", id: "4753269636" },
    "91e7f890-c0b1-4e2c-3d4e-5f6a7b8c9d0757": { nombre: "JOSE FRANCISCO GAETA SALGADO", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2023-11-15", emision: "2023-11-20", lugar: "NAUCALPAN DE JUAREZ,EDO MEX", id: "4854269747" },
    "80f890a1-d1c2-4f3d-4e5f-6a7b8c9d0e1877": { nombre: "CESAR DANILO LIÑAN ORNELAS", nivel: "SECUNDARIA", promedio: "8.6", conclusion: "2026-04-20", emision: "2026-04-27", lugar: "SAN NICOLAS DE LA GARZA, NUEVO LEON", id: "4955269858" },
    "79a90a1b-e2d3-4a4e-5f6a-7b8c9d0e1f2977": { nombre: "MARIA SELENE TREJO RANGEL", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "REYNOSA, TAMAULIPAS", id: "5056269969" },
    "68b0b1c2-f3e4-4b5f-6a7b-8c9d0e1f2a3077": { nombre: "JOSE LUIS HERNANDEZ GOMEZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2020-11-15", emision: "2020-11-20", lugar: "NEZAHUALCÓYOTL, EDO MEX", id: "5157270070" },
    "57c1c2d3-a4f5-4c6a-7b8c-9d0e1f2a3b4177": { nombre: "JOSE JOAQUIN VILLALOBOS MORENO", nivel: "SECUNDARIA", promedio: "6.8", conclusion: "14-06-2022", emision: "2022-06-14", lugar: "ECATEPEC, EDO MEX", id: "5258270181" },
    "46d2d3e4-b5a6-4d7b-8c9d-0e1f2a3b4c5277": { nombre: "RENE SANTOS ARIAS", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2020-11-15", emision: "2020-11-20", lugar: "SOTEAPAN, VERACRUZ", id: "5359270292" },
    "35e3e4f5-c6b7-4e8c-9d0e-1f2a3b4c5d6377": { nombre: "JAIR ANUAR ESQUIVEL AMBRIZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2024-11-15", emision: "2024-11-20", lugar: "TLALNEPANTLA,EDO MEX", id: "5460270403" },
    "24f4f5a6-d7c8-4f9d-0e1f-2a3b4c5d6e7477": { nombre: "FRANSISCANO MARTINEZ CRISANTO", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2015-11-15", emision: "2015-11-20", lugar: "TEZONAPA, VERACRUZ", id: "5561270514" },
    "13a5a6b7-e8d9-4a0e-1f2a-3b4c5d6e7f8577": { nombre: "OSCAR CORREA MIMILA", nivel: "SECUNDARIA", promedio: "8.2", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "ECATEPEC, EDO MEX", id: "5662270625" },
    "02b6b7c8-f9a0-4b1f-2a3b-4c5d6e7f890677": { nombre: "ANA MARIA SAMANIEGO CHAVEZ", nivel: "SECUNDARIA", promedio: "8.2", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "GUADALUPE, NL", id: "5763270736" },
    "91c7c8d9-a0b1-4c2a-3b4c-5d6e7f890a1777": { nombre: "MARCOS ELOY RAMOS HERNANDEZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2015-11-15", emision: "2015-11-20", lugar: "APODACA, NUEVO LEÓN", id: "5864270847" },
    "0d8d9e0-b1c2-4d3b-4c5d-6e7f890a1b28757": { nombre: "GIOVANNI DAVID TOVAR SERVIN", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-05-25", emision: "2025-05-30", lugar: "TOLUCA, EDO,MEX", id: "5965270958" },
    "79e9e0f1-c2d3-4e4c-5d6e-7f890a1b2c3977": { nombre: "MARCO ANTONIO CRUZ RECILLAS", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2017-11-15", emision: "2017-11-15", lugar: "TOLUCA, EDO MEX", id: "6066271069" },
    "68f0f1a2-d3e4-4f5d-6e7f-890a1b2c3d4055": { nombre: "MARELI ALEJANDRO ALOR", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "JALTIPAN , VERACRUZ ", id: "6167271170" },
    "57a1a2b3-e4d5-4a6e-7f89-0a1b2c3d4e5177": { nombre: "RODOLFO LEDEZMA HERNANDEZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2015-11-15", emision: "2015-11-20", lugar: "NEZAHUALCÓYOTL, EDO MEX", id: "6268271281" },
    "46b2b3c4-f5a6-4b7f-890a-1b2c3d4e5f6555": { nombre: "PABLO SILVA FUENTES", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "TOLUCA, ESTADO DE MÉXICO", id: "6369271392" },
    "35c3c4d5-a6b7-4c80-a1b2-c3d4e5f6a7b377": { nombre: "JOSE RUBEN DENIS PEÑA", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2022-11-15", emision: "2022-11-20", lugar: "TONALA, JALISCO", id: "6470271503" },
    "24d4d4e6-b7c8-4d91-b2c3-d4e5f6a7b8c477": { nombre: "BEATRIZ JOSEFINA GONZALEZ SANCHEZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2024-11-15", emision: "2024-11-20", lugar: "TULTITLAN, EDO MEX", id: "6571271614" },
    "13e5e5f7-c8d9-4e02-c3d4-e5f6a7b8c9d777": { nombre: "LUIS ARTURO RAZO SALAZAR", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2021-11-15", emision: "2021-11-20", lugar: "SAN LUIS POTOSI", id: "6672271725" },
    "02f6f6a8-d9e0-4f13-d4e5-f6a7b8c9d0e677": { nombre: "SALVADOR DE JESUS FLORES CASTOR", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "MONTERREY, NL", id: "6773271836" },
    "91a7a7b9-e0f1-4a24-e5f6-a7b8c9d0e1f777": { nombre: "MARIA DE LOURDES ESTRADA ROSAS", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2015-11-15", emision: "2015-11-20", lugar: "TLALNEPANTLA DE BAZ, EDO MEX", id: "6874271947" },
    "80b8b8c0-f1a2-4b35-f6a7-b8c9d0e1f2a877": { nombre: "VICTORIA CELINA BARAJAS BENUTO", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-07-17", emision: "2025-07-25", lugar: "COLIMA, COLIMA", id: "6975272058" },
    "79c9c9d1-a2b3-4c46-a7b8-c9d0e1f2a3b977": { nombre: "MODESTO FAZ GONZALEZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2020-11-15", emision: "2020-11-20", lugar: "MATEHUALA, SLP", id: "7076272169" },
    "68d0d0e2-b3c4-4d57-b8c9-d0e1f2a3b4c757": { nombre: "VIVIANA HERRERA MARTINEZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2023-11-15", emision: "2023-11-20", lugar: "SOLEDAD DE GRACIANO SANCHEZ, SLP", id: "7177272270" },
    "57e1e1f3-c4d5-4e68-c9d0-e1f2a3b4c5d177": { nombre: "OSCAR URIEL ORTIZ FERNANDEZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2024-11-15", emision: "2024-11-20", lugar: "GUADALAJARA, JALISCO", id: "7278272381" },
    "46f2f2a4-d5e6-4f79-d0e1-f2a3b4c5d6e277": { nombre: "JORGE VIDAL CHAVEZ GOMEZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2015-11-15", emision: "2015-11-20", lugar: "TLAJOMULCO DE ZUÑIGA, JALISCO", id: "7379272492" },
    "35a3a3b5-e6f7-4a80-e1f2-a3b4c5d6e7f377": { nombre: "JOSE ANTONIO DE LA ROSA CANO", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2015-11-15", emision: "2015-11-20", lugar: "SANTA MARÍA DEL RIO, SLP", id: "7480272603" },
    "24b4b4c6-f7a8-4b91-f2a3-b4c5d6e7f89455": { nombre: "UBALDA GONZALEZ ESCOBAR", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2022-07-15", emision: "2022-07-20", lugar: "TOLUCA, EDO MEX", id: "7581272714" },
    "13c5c5d7-a8b9-4c02-a3b4-c5d6e7f890a575": { nombre: "MA. GUADALUPE ALMAGUER TORRES", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2016-11-15", emision: "2016-11-20", lugar: "LEÓN, GUANAJUATO", id: "7682272825" },
    "02d6d6e8-b9c0-4d13-b4c5-d6e7f890a1b675": { nombre: "JULIETA ROSILLO MENDOZA", nivel: "SECUNDARIA", promedio: "9.0", conclusion: "2015-07-15", emision: "2015-07-15", lugar: "AZCAPOTZALCO, CDMX", id: "7783272936" },
    "91e7e7f9-c0d1-4e24-c5d6-e7f890a1b2c775": { nombre: "JOSE ALEJANDRO HERNANDEZ RODRIGUEZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2020-11-15", emision: "2020-11-20", lugar: "SAN LUIS POTOSI", id: "7884273047" },
    "80f8f8a0-d1e2-4f35-d6e7-f890a1b2c3d877": { nombre: "MARIA YOLANDA TRUJILLO ARREOLA", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "MANZANILLO, COLIMA", id: "7985273158" },
    "79a9a9b1-e2f3-4a46-e7f8-90a1b2c3d4e977": { nombre: "GEORGINA GARCIA DORANTES", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "TEMIXCO,  MORELOS", id: "8086273269" },
    "68b0b0c2-f3a4-4b57-f890-a1b2c3d4e5f077": { nombre:  "GIOVANNI DYLENY LOPEZ DOMINGUEZ", nivel: "SECUNDARIA", promedio: "9.0", conclusion: "2025-05-30", emision: "2025-05-30", lugar: "CIUDAD DE MEXICO", id: "8187273370" },
     "3da9226f-6e07-41cc-8155-2343cb903e659318": { nombre: "ERIKA AGLAE APREZA SANTANA", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "TOLUCA,  ESTADO DE MÉXICO ", id: "6167261360" },
    "3da9226f-6e07-41cc-8155-23cb900000001144": { nombre: "OMAR RODRIGUEZ RAYOS ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "CD JUAREZ, CHIHUAHUA", id: "6268261471" },
    "3da9226f-6e07-41cc-8155-23cb900087651155": { nombre: "MARIA DE LA LUZ ZUÑIGA PEREZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2026-08-15", emision: "2026-08-20", lugar: "AGUASCALIENTES, AGUASCALIENTES", id: "6369261582" },
    "3da9226f-6e07-41cc-8155-23cb9000888811": { nombre: "JORGE OSVALDO LOPEZ MELGOZA", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2015-07-15", emision: "2015-07-20", lugar: "GUADALAJARA, JALISCO", id: "6470261693" },
    "3da9226f-6e07-41cc-8155-23cb9000050918": { nombre: "FRANCISCO HERNANDEZ LOPEZ", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "ATIZAPAN DE ZARAGOZA, EDO MEX", id: "6571261804" },
    "3da9226f-6e07-41cc-8155-23cb90000508110": { nombre: "LUIS ANGEL ESTRADA TORRES", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "SALTILLO, COAHUILA", id: "6672261915" },
    "3da9226f-6e07-41cc-8155-23cb90000505119": { nombre: "CRISTOFER GUADALUPE CANTU LEAL", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2026-08-15", emision: "2026-08-20", lugar: "MONTERREY, NUEVO LEÓN", id: "6773262026" },
    "3da9226f-6e07-41cc-8155-23cb90000501112": { nombre: "CLAUDIA ELIZABETH RUIZ CARRILLO", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "ESTADO DE AGUASCALIENTES", id: "6874262137" },
    "3da9226f-6e07-41cc-8155-23cb90000502119": { nombre: "ANAHI CAMPO MAYA", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "CHIMALHUACÁN, EDO MEX", id: "6975262248" },
    "2da9226f-6e07-41cc-81f6-23cb903e65c0119-": { nombre: "JESUS ANTONIO RUIZ HERNANDEZ", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "OAXACA DE JUÁREZ", id: "7076262359" },
    "2da9226f-6e07-41cc-81f6-23cb903e65y01154": { nombre: "ISAIAS PATIÑO PAREDES", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "ACAJETE, PUEBLA", id: "7177262470" },
   // --- NUEVOS REGISTROS SIMULADOS (50 ADICIONALES) ---
    "a1b2c3d4-e5f6-47a8-b9c0-1d2e3f4a5b6ll": { nombre: "EVERARDO RODRIGUEZ MARTINEZ", nivel: "PRIMARIA", promedio: "8.5", conclusion: "2025-04-09", emision: "2025-04-15", lugar: "LEON, GTO", id: "7278262471" },
    "b2c3d4e5-f6a7-48b9-c0d1-2e3f4a5b6c788": { nombre: "JUANA DE LA CRUZ GOMEZ", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2018-07-15", emision: "2018-07-20", lugar: "COMALCALCO , TABASCO", id: "7379262582" },
    "c3d4e5f6-a7b8-49c0-d1e2-3f4a5b6c7d0-": { nombre: "	CARLOS ALBERTO DE LA ROSA MORENO", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "ECATEPEC , EDO MEX", id: "7480262693" },
    "d4e5f6a7-b8c9-40d1-e2f3-4a5b6c7d8e9": { nombre: "MIRIAM MARIBEL REYES BOTELLO", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2010-07-15", emision: "2010-07-20", lugar: "VALLE DE CHALCO, EDO MEX", id: "7581262804" },
    "e5f6a7b8-c9d0-41e2-f3a4-5b6c7d8e9f05": { nombre: "JUAN ALBERTO SANTOS AVALOS", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "GOMES PALACIOS, DURANGO", id: "7682262915" },
    "f6a7b8c9-d0e1-42f3-a4b5-6c7d8e9f0a1": { nombre: "MARTIN PARRA IBARRA", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "VERACRUZ, VER", id: "7783263026" },
    "a7b8c9d0-e1f2-43a4-b5c6-7d8e9f0a1b4": { nombre:  "JOSE MANUEL MATIAS COBRALES", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2023-07-15", emision: "2023-07-20", lugar: "TIJUANA,  BAJA CALIFORNIA", id: "7884263137" },
    "b8c9d0e1-f2a3-44b5-c6d7-8e9f0a1b2c": { nombre:   "XIMENA GERALDINE MONZON GARCIA ", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "CELAYA, GUANAJUATO", id: "7985263248" },
    "c9d0e1f2-a3b4-45c6-d7e8-9f0a1b2c3d": { nombre: "EMILIANO GUADALUPE RODRIGUEZ TREVIÑO", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2026-08-15", emision: "2026-08-20", lugar: "RAMOS ARIZPE,  COAHUILA", id: "8086263359" },
    "d0e1f2a3-b4c5-46d7-e8f9-0a1b2c3d4e50": { nombre: "JUAN CARLOS MARTINEZ CORONADO", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "MONTERREY,  NUEVO LEON ", id: "8187263470" },
    "e1f2a3b4-c5d6-47e8-f90a-1b2c3d98767": { nombre: "LORENA GUADALUPE MARTINEZ PARRA", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "1998-07-15", emision: "1998-07-20", lugar: "SALTILLO,  COAHUILA", id: "8288263581" },
    "f2a3b4c5-d6e7-48f9-0a1b-2c3d4e554328": { nombre: "ANAI RAFAELA MURILLO MARTINEZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "GUADALAJARA, JALISCO", id: "8389263692" },
    "a3b4c5d6-e7f8-490a-1b2c-3d4e5f6a7b8": { nombre: "ANA ANGELICA RODRIGUEZ MEJIA", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "GUADALAJARA, JALISCO", id: "8490263803" },
    "b4c5d6e7-f890-4a1b-2c3d-4e5f6a7b8c9": { nombre: "LUIS FERNANDO VILLARREAL RODRIGUEZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "MONTERREY, NUEVO LEON", id: "8591263914" },
    "c5d6e7f8-90a1-4b2c-3d4e-5f6a7b8c9d05": { nombre: "JAZMIN HERNANDEZ MANCILLA", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "TOLUCA, ESTADO DE MÉXICO", id: "8692264025" },
    "d6e7f890-a1b2-4c3d-4e5f-6a7b8c9d0e": { nombre: "LUIS VAZQUEZ CHAPARRO", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2017-08-15", emision: "2017-08-20", lugar: "IZTAPALAPA, CIUDAD DE MEXICO", id: "8793264136" },
    "e7f890a1-b2c3-4d4e-5f6a-7b8c9d0e1f27": { nombre: "CAROLINA BUENROSTRO UREÑA", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "GUADALAJARA, JALISCO", id: "8894264247" },
    "f890a1b2-c3d4-4e5f-6a7b-8c9d0e1f2a3": { nombre: "JOSUANY MONTALVO SANTOS", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "BOCA DEL RIO, VERACRUZ", id: "8995264358" },
    "90a1b2c3-d4e5-4f6a-7b8c-9d0e1f2a3b499": { nombre: "PEDRO CONSTANTINO GARCIA", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "COLIMA, COLIMA", id: "9096264469" },
    "0a1b2c3d-4e5f-46a7-b8c9-d0e1f2a3b4c0": { nombre: "SERGIO MONSIVAIS VILLEGAS", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "MONTERREY, NUEVO LEON", id: "9197264570" },
    "1b2c3d4e-5f6a-47b8-c9d0-e1f2a3b4c5d1": { nombre: "LUIS FERNANDO CEDRO GARCIA", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2015-11-15", emision: "2015-11-20", lugar: "ECATEPEC DE MORELOS, ESTADO DE MÉXICO", id: "9298264681" },
    "2c3d4e5f-6a7b-48c9-d0e1-f2a3b4c5d6e": { nombre: "CONSUELO IVONNE MORENO ARGUELLO", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2021-11-15", emision: "2021-11-20", lugar: "TUZANTAN DE MORELOS ,CHIAPAS", id: "9399264792" },
    "3d4e5f6a-7b8c-49d0-e1f2-a3b4c5d6e7f": { nombre: "ANA LAURA HUERTA HUERTA", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "GUADALAJARA, JALISCO", id: "9410264903" },
    "4e5f6a7b-8c9d-40e1-f2a3-b4c5d6e7f894": { nombre: "ANSELMO SALAZAR TIRADO", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2016-11-15", emision: "2016-11-20", lugar: "MAGDALENA CONTRERAS, CIUDAD DE MÉXICO", id: "9511265014" },
    "5f6a7b8c-9d0e-41f2-a3b4-c5d6e7f890a5": { nombre: "LETICIA JUAREZ CRUZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "ECATEPEC DE MORELOS, ESTADO DE MÉXICO", id: "9612265125" },
    "6a7b8c9d-0e1f-42a3-b4c5-d6e7f890a1b6": { nombre: "EMMANUEL GONZALEZ PERALES", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "CIENEGA DE FLORES, NUEVO LEÓN", id: "9713265236" },
    "7b8c9d0e-1f2a-43b4-c5d6-e7f890a1b2c7": { nombre: "MIA ELIZABETH FIGUEROA LOZANO", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "TECATE,BC", id: "9814265347" },
    "8c9d0e1f-2a3b-44c5-d6e7-f890a1b2c3d8": { nombre: "FREDY RAFAEL DELFIN ABAD", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2023-11-15", emision: "2023-11-20", lugar: "REYNOSA ,TAMAULIPAS", id: "9915265458" },
    "9d0e1f2a-3b4c-45d6-e7f8-90a1b2c3d4e": { nombre: "MARIA ROBLES ARGUETA", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2022-11-15", emision: "2022-11-20", lugar: "GUADALAJARA, JALISCO", id: "1016265569" },
    "0e1f2a3b-4c5d-46e7-f890-a1b2c3d4e5f0": { nombre: "LUIS ANGEL GALAVIZ ARREAGA", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2022-11-15", emision: "2022-11-20", lugar: "GUADALUPE, NUEVO LEÓN", id: "1117265670" },
    "1f2a3b4c-5d6e-47f8-90a1-b2c3d4e5f6": { nombre: "CARLOS EDUARDO MENDOZA PEREZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2017-11-15", emision: "2017-11-20", lugar: "COACALCO DE BERRIOZÁBAL, ESTADO DE MÉXICO", id: "1218265781" },
    "2a3b4c5d-6e7f-4809-a1b2-c3d4e5f6a7b": { nombre: "WILFRIDO DOMINGUEZ HERNANDEZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "TORREÓN, COAHUILA", id: "1319265892" },
    "3b4c5d6e-7f89-490a-1b2c-3d4e5f6a7b83": { nombre: "ANALLELY ABARCA RAMOS", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2018-11-15", emision: "2018-11-20", lugar: "TLAJOMULCO DE ZUÑIGA, JALISCO", id: "1420266003" },
    "4c5d6e7f-890a-4a1b-2c3d-4e5f6a7b8c94": { nombre: "MARIA DE LOS ANGELES GUTIERREZ TORRES", nivel: "PRIMARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "MONTERREY, NL", id: "1521266114" },
    "5d6e7f89-0a1b-4b2c-3d4e-5f6a7b8c9d05": { nombre: "MA  ESTHER ARAIZA NUÑEZ", nivel: "PRIMARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "ELOTA, SINALOA", id: "1622266225" },
    "6d7e8f90-a1b2-4c3d-4e5f-6a7b8c9d0e16": { nombre: "GONZALO VALENCIA GUILLEN", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "COLIMA, COLIMA", id: "1723266336" },
    "7e8f90a1-b2c3-4d4e-5f6a-7b8c9d0e1f2": { nombre: "NERICK NIXUA CERVANTES MEJIA", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "GUSTAVO A MADERO, CIUDAD DE MÉXICO", id: "1824266447" },
    "8f90a1b2-c3d4-4e5f-6a7b-8c9d0e1f2a38": { nombre: "JOSE FELIPE FLORES GUILLEN", nivel: "SECUNDARIA", promedio: "8.2", conclusion: "2025-02-08", emision: "2025-03-03", lugar: "APATZINGÁN, MICHOACÁN", id: "1925266558" },
    "90a1b2c3-d4e5-4f6a-7b8c-9d0e1f2a3b49": { nombre: "JESUS PORFIRIO BARRAGAN CABRERA", nivel: "SECUNDARIA", promedio: "7.8", conclusion: "2024-08-23", emision: "2024-08-25", lugar: "COLIMA, COLIMA", id: "2026266669" },
    "a1b2c3d4-4e5f-46a7-b8c9-d0e1f2a3b4c0": { nombre: "LIDIA LOPEZ CARDENAS", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "CARDENAS ,TABASCO", id: "2127266770" },
    "b2c3d4e5-5f6a-47b8-c9d0-e1f2a3b4c5d": { nombre: "KARLA SARAY SOLIS HERNANDEZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2018-11-15", emision: "2018-11-20", lugar: "TECAMAC, ESTADO DE MEXICO", id: "2228266881" },
    "c3d4e5f6-6a7b-48c9-d0e1-f2a3b4c5d6e": { nombre: "MARCELO RUIZ RAMOS", nivel: "PRIMARIA", promedio: "8.5", conclusion: "2015-08-15", emision: "2015-08-20", lugar: "COLIMA, COLIMA", id: "2329266992" },
    "d4e5f6a7-7b8c-49d0-e1f2-a3b4c5d6e7f": { nombre: "BLANCA ESTELA MENDOZA MENDEZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "EL SALTO, JALISCO", id: "2430267103" },
    "e5f6a7b8-8c9d-40e1-f2a3-b4c5d6e7f894": { nombre: "JOSE GUILLERMO CAMPILLO LOPEZ", nivel: "SECUNDARIA", promedio: "8.2", conclusion: "2021-11-15", emision: "2021-11-20", lugar: "TULANCINGO DE BRAVO, HIDALGO", id: "2531267214" },
    "f6a7b8c9-9d0e-41f2-a3b4-c5d6e7f890a5": { nombre: "YURIANA MARISOL VILLELA ACOSTA", nivel: "PRIMARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "MONTERREY, NUEVO LEÓN", id: "2632267325" },
    "6a7b8c9d-1e1f-42a3-b4c5-d6e7f890a1b6": { nombre: "JUAN CARLOS CAVAZOS LEAL", nivel: "PRIMARIA", promedio: "8.6", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "MONTERREY, NUEVO LEÓN", id: "2733267436" },
    "7b8c9d0e-2f2a-43b4-c5d6-e7f890a1b2c7": { nombre: "VICTOR MANUEL DIAZ", nivel: "PRIMARIA", promedio: "8.2", conclusion: "2026-05-15", emision: "2026-05-25", lugar: "ENSENADA, BC", id: "2834267547" },
    "8c9d0e1f-3a3b-44c5-d6e7-f890a1b2c3d88": { nombre: "MARCO ANTONIO CASTILLO VALENCIA", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "IZTAPALAPA, CDMX", id: "2935267658" },
    "9d0e1f2a-4b4c-45d6-e7f8-90a1b2c3d4e9": { nombre: "ISMAEL OSVALDO RUIZ SALDAÑA", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2019-11-15", emision: "2019-11-20", lugar: "COATEPEC, VERACRUZ", id: "3036267769" },
    "0e1f2a3b-5c5d-46e7-f890-a1b2c3d4e5f0": { nombre: "ILIANA NAYELI VAZQUEZ SUAREZ", nivel: "SECUNDARIA", promedio: "9.0", conclusion: "2016-11-15", emision: "2016-11-20", lugar: "ZUMPANGO , ESTADO DE MÉXICO", id: "3137267870" },
     // --- SEGUNDA TANDA DE REGISTROS SIMULADOS (50 ADICIONALES) ---
    "f7a1b2c3-d4e5-4a6b-c7d8-e9f0a1b2c3d1": { nombre: "JORGE DE JESUS SANCHEZ RAMOS", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2017-11-15", emision: "2017-11-20", lugar: "PUEBLA, PUEBLA", id: "3238267981" },
    "e6b2c3d4-f5a6-4b7c-d8e9-f0a1b2c3d4e2": { nombre: "LUCERO IVETTE CANO RODRIGUEZ", nivel: "SECUNDARIA", promedio: "8.2", conclusion: "2015-11-15", emision: "2015-11-20", lugar: "CUAUTITLAN IZCALLI, ESTADO DE MEXICO", id: "3339268092" },
    "d5c3d4e5-a6f7-4c8d-e9f0-a1b2c3d4e5f3": { nombre: "MARGARITA MEDINA SANDOVAL", nivel: "SECUNDARIA", promedio: "8.2", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "ZAPOPAN, JALISCO", id: "3440268203" },
    "c4d4e5f6-b7a8-4d9e-f0a1-b2c3d4e5f6a4": { nombre: "RICARDO DANIEL FERNANDEZ MEDINA", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "ZAPOPAN, JALISCO", id: "3541268314" },
    "b3e5f6a7-c8b9-4e0f-a1b2-c3d4e5f6a7b5": { nombre: "ISABEL GUADALUPE ESPINOZA CHAPA", nivel: "SECUNDARIA", promedio: "8.2", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "SAN JOSE GARCIA, NUEVO LEÓN", id: "3642268425" },
    "a2f6a7b8-d9c0-4f1a-b2c3-d4e5f6a7b8c6": { nombre: "DIEGO VENTURA ALFARO OVIEDO", nivel: "SECUNDARIA", promedio: "8.2", conclusion: "2018-11-15", emision: "2018-11-20", lugar: "MONTERREY, NL", id: "3743268536" },
    "91a7b8c9-e0d1-4a2b-c3d4-e5f6a7b8c9d7": { nombre: "TERESA DE JESUS ESTRADA ESTRADA", nivel: "PRIMARIA", promedio: "8.2", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "JUAREZ, NUEVO LEON", id: "3844268647" },
    "80b8c9d0-f1e2-4b3c-d4e5-f6a7b8c9d0e8": { nombre: "IRVING ALEJANDRO RIVERA LUNA", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2020-11-15", emision: "2020-11-20", lugar: "VENUSTIANO CARRANZA, CDMX", id: "3945268758" },
    "79c9d0e1-a2f3-4c4d-e5f6-a7b8c9d0e1f9": { nombre: "EVELIO DOMINGUEZ OSTO", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2016-11-15", emision: "2016-11-20", lugar: "SANTIAGO TUXTLA, VERACRUZ", id: "4046268869" },
    "68d0e1f2-b3a4-4d5e-f6a7-b8c9d0e1f2a0": { nombre: "DONATO DOMINGUEZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2015-08-23", emision: "2015-08-26", lugar: "SANTIAGO TUXTLA, VERACRUZ", id: "4147268970" },
    "57e1f2a3-c4b5-4e6f-a7b8-c9d0e1f2a3b1": { nombre: "MAYRA RODRIGUEZ CARRILLO", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "ZUMPANGO, ESTADO DE MÉXICO", id: "4248269081" },
    "46f2a3b4-d5c6-4f7a-b8c9-d0e1f2a3b4c2": { nombre: "ROCIO ELIZABETH PLASCENCIA RAMIREZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2020-11-15", emision: "2020-11-20", lugar: "GUADALAJARA, JALISCO", id: "4349269192" },
    "35a3b4c5-e6d7-4a8b-c9d0-e1f2a3b4c5d3": { nombre: "BRIGIDA DELGADO RAMIREZ", nivel: "PRIMARIA", promedio: "8.2", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "GUADALUPE, NUEVO LEON", id: "4450269303" },
    "24b4c5d6-f7e8-4b9c-d0e1-f2a3b4c5d6e4": { nombre: "INGRID RUBY CONTRERAS RAMIREZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "CHAPALA, JALISCO", id: "4551269414" },
    "13c5d6e7-a8f9-4c0a-1b2c-3d4e5f6a7b85": { nombre: "JAVIER CABALLERO CARPIO", nivel: "PRIMARIA", promedio: "8.2", conclusion: "2022-11-15", emision: "2022-11-20", lugar: "TULTEPEC, ESTADO DE MÉXICO", id: "4652269525" },
    "02d6e7f8-b9a0-4d1b-2c3d-4e5f6a7b8c96": { nombre: "WILLIAM ALBEIRO LIÑAN ORNELAS", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "SAN NICOLAS DE LA GARZA, NUEVO LEON", id: "4753269636" },
    "91e7f890-c0b1-4e2c-3d4e-5f6a7b8c9d07": { nombre: "JOSE FRANCISCO GAETA SALGADO", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2023-11-15", emision: "2023-11-20", lugar: "NAUCALPAN DE JUAREZ,EDO MEX", id: "4854269747" },
    "80f890a1-d1c2-4f3d-4e5f-6a7b8c9d0e18": { nombre: "CESAR DANILO LIÑAN ORNELAS", nivel: "SECUNDARIA", promedio: "8.6", conclusion: "2026-04-20", emision: "2026-04-27", lugar: "SAN NICOLAS DE LA GARZA, NUEVO LEON", id: "4955269858" },
    "79a90a1b-e2d3-4a4e-5f6a-7b8c9d0e1f29": { nombre: "MARIA SELENE TREJO RANGEL", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "REYNOSA, TAMAULIPAS", id: "5056269969" },
    "68b0b1c2-f3e4-4b5f-6a7b-8c9d0e1f2a30": { nombre: "JOSE LUIS HERNANDEZ GOMEZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2020-11-15", emision: "2020-11-20", lugar: "NEZAHUALCÓYOTL, EDO MEX", id: "5157270070" },
    "57c1c2d3-a4f5-4c6a-7b8c-9d0e1f2a3b41": { nombre: "JOSE JOAQUIN VILLALOBOS MORENO", nivel: "SECUNDARIA", promedio: "6.8", conclusion: "14-06-2022", emision: "2022-06-14", lugar: "ECATEPEC, EDO MEX", id: "5258270181" },
    "46d2d3e4-b5a6-4d7b-8c9d-0e1f2a3b4c52": { nombre: "RENE SANTOS ARIAS", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2020-11-15", emision: "2020-11-20", lugar: "SOTEAPAN, VERACRUZ", id: "5359270292" },
    "35e3e4f5-c6b7-4e8c-9d0e-1f2a3b4c5d63": { nombre: "JAIR ANUAR ESQUIVEL AMBRIZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2024-11-15", emision: "2024-11-20", lugar: "TLALNEPANTLA,EDO MEX", id: "5460270403" },
    "24f4f5a6-d7c8-4f9d-0e1f-2a3b4c5d6e74": { nombre: "FRANSISCANO MARTINEZ CRISANTO", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2015-11-15", emision: "2015-11-20", lugar: "TEZONAPA, VERACRUZ", id: "5561270514" },
    "13a5a6b7-e8d9-4a0e-1f2a-3b4c5d6e7f85": { nombre: "OSCAR CORREA MIMILA", nivel: "SECUNDARIA", promedio: "8.2", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "ECATEPEC, EDO MEX", id: "5662270625" },
    "02b6b7c8-f9a0-4b1f-2a3b-4c5d6e7f8906": { nombre: "ANA MARIA SAMANIEGO CHAVEZ", nivel: "SECUNDARIA", promedio: "8.2", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "GUADALUPE, NL", id: "5763270736" },
    "91c7c8d9-a0b1-4c2a-3b4c-5d6e7f890a17": { nombre: "MARCOS ELOY RAMOS HERNANDEZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2015-11-15", emision: "2015-11-20", lugar: "APODACA, NUEVO LEÓN", id: "5864270847" },
    "0d8d9e0-b1c2-4d3b-4c5d-6e7f890a1b28": { nombre: "GIOVANNI DAVID TOVAR SERVIN", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "TOLUCA, EDO,MEX", id: "5965270958" },
    "79e9e0f1-c2d3-4e4c-5d6e-7f890a1b2c39": { nombre: "MARCO ANTONIO CRUZ RECILLAS", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2017-11-15", emision: "2017-11-15", lugar: "TOLUCA, EDO MEX", id: "6066271069" },
    "68f0f1a2-d3e4-4f5d-6e7f-890a1b2c3d40": { nombre: "MARELI ALEJANDRO ALOR", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "JALTIPAN , VERACRUZ ", id: "6167271170" },
    "57a1a2b3-e4d5-4a6e-7f89-0a1b2c3d4e51": { nombre: "RODOLFO LEDEZMA HERNANDEZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2015-11-15", emision: "2015-11-20", lugar: "NEZAHUALCÓYOTL, EDO MEX", id: "6268271281" },
    "46b2b3c4-f5a6-4b7f-890a-1b2c3d4e5f6-": { nombre: "FRANCISCO REYES ONOFRE", nivel: "PRIMARIA", promedio: "8.3", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "SANTIAGO ZACATEPEC,  OAXACA DE JUÁREZ ", id: "6369271392" },
    "35c3c4d5-a6b7-4c80-a1b2-c3d4e5f6a7b3": { nombre: "JOSE RUBEN DENIS PEÑA", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2022-11-15", emision: "2022-11-20", lugar: "TONALA, JALISCO", id: "6470271503" },
    "24d4d4e6-b7c8-4d91-b2c3-d4e5f6a7b8c4": { nombre: "BEATRIZ JOSEFINA GONZALEZ SANCHEZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2024-11-15", emision: "2024-11-20", lugar: "TULTITLAN, EDO MEX", id: "6571271614" },
    "13e5e5f7-c8d9-4e02-c3d4-e5f6a7b8c9d2": { nombre: "ANGEL ALBERTO LOZANO SALDIVAR", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2023-07-15", emision: "2023-07-20", lugar: "IZTAPALAPA, CDMX", id: "6672271725" },
    "02f6f6a8-d9e0-4f13-d4e5-f6a7b8c9d0e6": { nombre: "...", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "MONTERREY, NL", id: "6773271836" },
    "91a7a7b9-e0f1-4a24-e5f6-a7b8c9d0e1f7": { nombre: "MARIA DE LOURDES ESTRADA ROSAS", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2015-11-15", emision: "2015-11-20", lugar: "TLALNEPANTLA DE BAZ, EDO MEX", id: "6874271947" },
    "80b8b8c0-f1a2-4b35-f6a7-b8c9d0e1f2a8": { nombre: "VICTORIA CELINA BARAJAS BENUTO", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-07-17", emision: "2025-07-25", lugar: "COLIMA, COLIMA", id: "6975272058" },
    "79c9c9d1-a2b3-4c46-a7b8-c9d0e1f2a3b9": { nombre: "MODESTO FAZ GONZALEZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2020-11-15", emision: "2020-11-20", lugar: "MATEHUALA, SLP", id: "7076272169" },
    "68d0d0e2-b3c4-4d57-b8c9-d0e1f2a3b4c-": { nombre: "VIVIANA HERRERA MARTINEZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2023-11-15", emision: "2023-11-20", lugar: "SOLEDAD DE GRACIANO SANCHEZ, SLP", id: "7177272270" },
    "57e1e1f3-c4d5-4e68-c9d0-e1f2a3b4c5d1": { nombre: "OSCAR URIEL ORTIZ FERNANDEZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2024-11-15", emision: "2024-11-20", lugar: "GUADALAJARA, JALISCO", id: "7278272381" },
    "46f2f2a4-d5e6-4f79-d0e1-f2a3b4c5d6e2": { nombre: "JORGE VIDAL CHAVEZ GOMEZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2015-11-15", emision: "2015-11-20", lugar: "TLAJOMULCO DE ZUÑIGA, JALISCO", id: "7379272492" },
    "35a3a3b5-e6f7-4a80-e1f2-a3b4c5d6e7f3": { nombre: "JOSE ANTONIO DE LA ROSA CANO", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2015-11-15", emision: "2015-11-20", lugar: "SANTA MARÍA DEL RIO, SLP", id: "7480272603" },
    "24b4b4c6-f7a8-4b91-f2a3-b4c5d6e7f894": { nombre: "UBALDA GONZALEZ ESCOBAR", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2022-07-15", emision: "2022-07-20", lugar: "TOLUCA, EDO MEX", id: "7581272714" },
    "13c5c5d7-a8b9-4c02-a3b4-c5d6e7f890a5": { nombre: "MA. GUADALUPE ALMAGUER TORRES", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2016-11-15", emision: "2016-11-20", lugar: "LEÓN, GUANAJUATO", id: "7682272825" },
    "02d6d6e8-b9c0-4d13-b4c5-d6e7f890a1b6": { nombre: "JULIETA ROSILLO MENDOZA", nivel: "SECUNDARIA", promedio: "9.0", conclusion: "2015-07-15", emision: "2015-07-15", lugar: "AZCAPOTZALCO, CDMX", id: "7783272936" },
    "91e7e7f9-c0d1-4e24-c5d6-e7f890a1b2c7": { nombre: "JOSE ALEJANDRO HERNANDEZ RODRIGUEZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2020-11-15", emision: "2020-11-20", lugar: "SAN LUIS POTOSI", id: "7884273047" },
    "80f8f8a0-d1e2-4f35-d6e7-f890a1b2c3d8": { nombre: "GEORGINA COTO NATO", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "SANTIAGO TUXTLA, VER", id: "7985273158" },
    "79a9a9b1-e2f3-4a46-e7f8-90a1b2c3d4e9": { nombre: "CARLOS AZAEL GONZALEZ REYES", nivel: "PRIMARIA", promedio: "8.5", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "ZAMORA , MICHOACÁN", id: "8086273269" },
    "68b0b0c2-f3a4-4b57-f890-a1b2c3d4e5f0": { nombre: "MELANIE JAZMIN ESCOBEDO PUENTE", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2024-07-15", emision: "2024-07-20", lugar: "PESQUERIA, NUEVO LEÓN", id: "8187273370" },
    // --- TERCERA TANDA DE REGISTROS SIMULADOS (50 ADICIONALES) ---
    "a1c1b2c3-d4e5-4a6b-c7d8-e9f0a1b2c3d1": { nombre: "ANA DAMARIZ RAMIREZ MEJIA", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2016-11-15", emision: "2016-11-20", lugar: "NEZAHUALCÓYOTL, EDO MEX", id: "8289273481" },
    "b2d2c3d4-f5a6-4b7c-d8e9-f0a1b2c3d4e2": { nombre: "ROBERTO RAUL RUIZ ROCHA", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-07-15", emision: "2025-10-20", lugar: "CIUDAD JUÁREZ, CHIHUAHUA", id: "8390273592" },
    "c3e3d4e5-a6f7-4c8d-e9f0-a1b2c3d4e5f-": { nombre: "MARIA DE LOS ANGELES GUTIERREZ SANTOS", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2020-q07-15", emision: "2020-07-20", lugar: "SAN MARTIN TEXMELUCAN, PUEBLA", id: "8491273703" },
    "d4f4e5f6-b7a8-4d9e-f0a1-b2c3d4e5f6a4": { nombre: "SILVERIO HERNANDEZ ZENDEJAS", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2015-07-15", emision: "2015-07-20", lugar: "TULTITLÁN, EDO MEX", id: "8592273814" },
    "e5a5f6a7-c8b9-4e0f-a1b2-c3d4e5f6a7b50": { nombre: "ARMANDO MARTINEZ MORALES", nivel: "SECUNDARIA", promedio: "7.6", conclusion: "2015-07-15", emision: "2015-07-20", lugar: "MONTERREY,  NL", id: "8693273925" },
    "f6b6a7b8-d9c0-4f1a-b2c3-d4e5f6a7b8c6": { nombre: "GERARDO SALAZAR HERNANDEZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "PACHUCA,   HIDALGO ", id: "8794274036" },
    "a7c7b8c9-e0d1-4a2b-c3d4-e5f6a7b8c9d7": { nombre: "SALVADOR LEON CEBALLOS", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2016-07-17", emision: "2016-07-25", lugar: "COLIMA, COLIMA", id: "8895274147" },
    "b8d8c9d0-f1e2-4b3c-d4e5-f6a7b8c9d0e8": { nombre: "BERNABE SALVADOR HERNANDEZ", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2025-07-15", emision: "2025-07-25", lugar: "CANCUN, QUINTANA ROO", id: "8996274258" },
    "c9e9d0e1-a2f3-4c4d-e5f6-a7b8c9d0e1f-": { nombre: "SAUL ERNESTO GONZALEZ MORENO", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "TONALA, JALISCO", id: "9097274369" },
    "d0f0e1f2-b3a4-4d5e-f6a7-b8c9d0e1f2a0": { nombre: "ITAYETZY MONSERRAT GUTIERREZ SANDOVAL", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "JEREZ DE GARCIA SALINAS,  ZACATECAS", id: "9198274480" },
    "e1a1f2a3-c4b5-4e6f-a7b8-c9d0e1f2a3b1": { nombre: "ANGEL GABRIEL RIOS VARGAS", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "TEPOZTLÁN,  EDO MEX", id: "9299274591" },
    "f2b2a3b4-d5c6-4f7a-b8c9-d0e1f2a3b4c-": { nombre: "RICARDO TOGA COSME", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2026-07-15", emision: "2026-07-20", lugar: "APODACA, NUEVO LEÓN", id: "9310274702" },
    "a3c3b4c5-e6d7-4a8b-c9d0-e1f2a3b4c5d3-": { nombre: "ANTONIO CHISHNA TON", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "OCOZOCOAUTLA DE ESPINOZA, CHIAPAS", id: "9411274813" },
    "b4d4c5d6-f7e8-4b9c-d0e1-f2a3b4c5d6e4": { nombre: "FLOR IZAMAR BALCAZAR RUIZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-08-17", emision: "2025-08-22", lugar: "MONTERREY, NUEVO LEON", id: "9512274924" },
    "c5e5d6e7-a8f9-4c0a-1b2c-3d4e5f6a7b89": { nombre: "JESUS ALEXANDER RODRIGUEZ TREVIÑO", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2022-07-15", emision: "2022-07-20", lugar: "ARIZPE, COAHUILA", id: "9613275035" },
    "d6f6e7f8-b9a0-4d1b-2c3d-4e5f6a7b8c966": { nombre: "OSCAR ALONSO ARAGON HERNANDEZ", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2017-07-15", emision: "2017-07-20", lugar: "CULIACAN , SINALOA ", id: "9714275146" },
    "e7a7f890-c0b1-4e2c-3d4e-5f6a7b8c9d074": { nombre: "JESUS ZABDIEL GOMEZ ANTONIO", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "IXTEPEC,  OAXACA ", id: "9815275257" },
    "f8b890a1-d1c2-4f3d-4e5f-6a7b8c9d0e18": { nombre: "JOSE FRANCISCO CORTES CRUZ", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "ESTADO DE CHIAPAS", id: "9916275368" },
    "90c90a1b-e2d3-4a4e-5f6a-7b8c9d0e1f29": { nombre: "....", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "SLP", id: "1017275479" },
    "0a1a1b2c-f3e4-4b5f-6a7b-8c9d0e1f2a30": { nombre: "RAUL MARTINEZ", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2020-08-17", emision: "2020-08-25", lugar: "CD JUÁREZ,  CHIHUAHUA", id: "1118275580" },
    "1b2b2c3d-a4f5-4c6a-7b8c-9d0e1f2a3b41": { nombre: "ALEXANDRA MICHELLE MARTINEZ PICHARDO", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2021-07-15", emision: "2021-07-20", lugar: "TEZOYUCA, EDO MEX", id: "1219275691" },
    "2c3c3d4e-b5a6-4d7b-8c9d-0e1f2a3b4c52": { nombre: "LAURA LETICIA ANDRADE ROQUE", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "APODACA, NL", id: "1320275802" },
    "3d4d4e5f-c6b7-4e8c-9d0e-1f2a3b4c5d63": { nombre: "FERNANDO RAMIREZ GONZALEZ", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "ZACAPU, MICHOACÁN", id: "1421275913" },
    "4e5e5f6a-d7c8-4f9d-0e1f-2a3b4c5d6e74": { nombre: "ESTEBAN ISMAEL PONCE MERCADO", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "TIJUANA, BC", id: "1522276024" },
    "5f6f6a7b-e8d9-4a0e-1f2a-3b4c5d6e7f85": { nombre: "LUIS FERNANDO PIÑA CEPEDA", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2026-05-15", emision: "2026-05-20", lugar: "SALTILLO, COAHUILA", id: "1623276135" },
    "6a7a7b8c-f9a0-4b1f-2a3b-4c5d6e7f8906": { nombre: "YASHIRE NATALY DIAZ ROMAN", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2020-07-15", emision: "2020-07-20", lugar: "IGUALA, GUERRERO", id: "1724276246" },
    "7b8b8c9d-a0b1-4c2a-3b4c-5d6e7f890a17": { nombre: "ABRAHAM ALBERTO VALENCIA RUVALCABA", nivel: "PRIMARIA", promedio: "8.3", conclusion: "2015-07-15", emision: "2015-07-20", lugar: "EL SALTO, JALISCO", id: "1825276357" },
    "8c9c9d0e-b1c2-4d3b-4c5d-6e7f890a1b28": { nombre: "LEIDY JOHANA LEON RUIZ", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "PASEO EL ALTO,GTO", id: "1926276468" },
    "9d0d0e1f-c2d3-4e4c-5d6e-7f890a1b2c39": { nombre: "FABIOLA JAVIER RAMIREZ ", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2016-07-15", emision: "2016-07-20", lugar: "CUAUTITLÁN, EDO MEX", id: "2027276579" },
    "0e1e1f2a-d3e4-4f5d-6e7f-890a1b2c3d40": { nombre:  "AMANDA BARRIENTOS FELIX", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "QUERÉTARO", id: "2128276680" },
    "1f2f2a3b-e4d5-4a6e-7f89-0a1b2c3d4e51": { nombre: "IVAN ZARATE TORRES", nivel: "PRIMARIA", promedio: "8.3", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "VERACRUZ, VER", id: "2229276791" },
    "2a3a3b4c-f5a6-4b7f-890a-1b2c3d4e5f62": { nombre: "DIANA PATRICIA PEREZ MATA", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "SAN LUIS POTOSI", id: "2330276902" },
    "3b4b4c5d-a6b7-4c80-a1b2-c3d4e5f6a7b3": { nombre: "JOSE TRINIDAD PLATA HERNANDEZ", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "APODACA, NL", id: "2431277013" },
    "4c5c5d6e-b7c8-4d91-b2c3-d4e5f6a7b8c4": { nombre: "JUAN CARLOS CORONA HERNANDEZ", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "SALAMANCA, GUANAJUATO", id: "2532277124" },
    "5d6d6e7f-c8d9-4e02-c3d4-e5f6a7b8c9d5": { nombre: "MARTHA LORENA GONZALEZ MALDONADO", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "CIUDAD JUAREZ, CHIHUAHUA", id: "2633277235" },
    "6e7e7f89-d9e0-4f13-d4e5-f6a7b8c9d0e3": { nombre: "BERENICE GONZALEZ MEDINA", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "ATIZAPÁN, EDO MEX", id: "2734277346" },
    "7f8f890a-e0f1-4a24-e5f6-a7b8c9d0e1f7": { nombre: "ELIX LOPEZ LOPEZ", nivel: "SECUNDARIA", promedio: "8.7", conclusion: "2016-08-20", emision: "2016-08-25", lugar: "VILLAHERMOSA, TABASCO", id: "2835277457" },
    "8a9a90a1-f1a2-4b35-f6a7-b8c9d0e1f2a8": { nombre: "JOSE LUIS PONCE FUENTES", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2025-07-17", emision: "2025-07-25", lugar: "CD JUÁREZ, CHIHUAHUA", id: "2936277568" },
    "9b0b0b1c-a2b3-4c46-a7b8-c9d0e1f2a3b9": { nombre: "LILIANA CRUZ CRUZ", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "AGUASCALIENTES", id: "3037277679" },
    "0c1c1c2d-b3c4-4d57-b8c9-d0e1f2a3b4c0": { nombre: "CATALINA MONTOYA GONZALEZ", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2018-07-15", emision: "2018-07-25", lugar: "LERMA, EDO MEX", id: "3138277780" },
    "1d2d2d3e-c4d5-4e68-c9d0-e1f2a3b4c5d1": { nombre: "ERIKA GARCIA HERNANDEZ", nivel: "PRIMARIA", promedio: "8.3", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "JUAREZ, NUEVO LEON", id: "3239277891" },
    "2e3e3e4f-d5e6-4f79-d0e1-f2a3b4c5d6e2": { nombre: "MARCIAL GUTIERREZ ALBINO", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "CD JUÁREZ, CHIHUAHUA", id: "3340278002" },
    "3f4f4f5a-e6f7-4a80-e1f2-a3b4c5d6e7f3": { nombre: "MARTINA CASILLAS", nivel: "PRIMARIA", promedio: "8.3", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "CADEREYTA JIMENEZ, NUEVO LEON", id: "3441278113" },
    "4a5a5a6b-f7a8-4b91-f2a3-b4c5d6e7f894": { nombre: "ALEXANDRA GUADALUPE GOMEZ PEREZ", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2025-05-17", emision: "2025-05-29", lugar: "ALTOTONGA, VERACRUZ", id: "3542278224" },
    "5b6b6b7c-a8b9-4c02-a3b4-c5d6e7f890a": { nombre: "ARTURO JORDANOF ORNELAS FERNANDEZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-05-17", emision: "2025-05-29", lugar: "ALTOTONGA, VERACRUZ", id: "3643278335" },
    "6c7c7c8d-b9c0-4d13-b4c5-d6e7f890a1b6": { nombre: "ARTURO JORDANOF ORNELAS FERNANDEZ", nivel: "PRIMARIA", promedio: "8.3", conclusion: "2015-07-15", emision: "2015-07-25", lugar: "ALTOTONGA, VERACRUZ", id: "3744278446" },
    "7d8d8d9e-c0d1-4e24-c5d6-e7f890a1b2c7": { nombre: "LORENA GRISSEL GARCIA CHAVEZ", nivel: "PRIMARIA", promedio: "8.5", conclusion: "2026-07-06", emision: "2026-07-10", lugar: "ECATEPEC, EDO MEX", id: "3845278557" },
    "8e8e8ea0-d1e2-4f35-d6e7-f890a1b2c3d8": { nombre: "MARIA ANGELES GARCIA CHAVEZ", nivel: "PRIMARIA", promedio: "8.5", conclusion: "2026-07-06", emision: "2026-07-10", lugar: "ECATEPEC, EDO MEX", id: "3946278668" },
    "9f9f9fb1-e2f3-4a46-e7f8-90a1b2c3d4e9": { nombre: "JOSE GUADALUPE MERCADO CASTRO", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "ZIHUATANEJO, GUERRERO", id: "4047278779" },
    "0a0a0ac2-f3a4-4b57-f890-a1b2c3d4e5f5": { nombre: "HUGO EMILIO GONZALEZ MORALES", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "ESTADO DE SAN LUIS POTOSI", id: "4148278890" },
    // --- FOLIOS ORIGINALES (UUID) ---
    "9da9226f-6e07-41cc-81f6-23cb903e65930": { nombre: "MARIA ANGELICA ESTRADA ROSAS", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2015-07-15", emision: "2015-07-20", lugar: "TLALNEPANTLA, EDO MEX", id: "0410255274" },
    "8ea8226f-5f07-41cc-81f6-23cb903e7502": { nombre: ".,....", nivel: "PRIMARIA", promedio: "8.3", conclusion: "2016-07-15", emision: "2016-07-20", lugar: "MONTERREY, NL", id: "0511255380" },
    "8da9226f-6e07-41cc-81f6-23cb903e6591": { nombre: "LAURA ACUÑA MALDONADO", nivel: "PRIMARIA", promedio: "8.3", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "MONTERREY, NL", id: "1420256273" },
    "7da9226f-6e07-41cc-81f6-23cb903e6593": { nombre: "JORGE ALBERTO ADAME TORRES", nivel: "PRIMARIA", promedio: "8.3", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "MONTERREY, NL", id: "1319256162" },
    "2da9226f-6e07-41cc-81f6-23cb903e6333": { nombre: "JIMENA YOATZIN RAMIREZ FLORES", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2026-05-15", emision: "2026-05-26", lugar: "TLALNEPANTLA, EDO MEX", id: "1521256384" },
    "0da9226f-6e07-41cc-81f6-23cb903e6593": { nombre: "CLEMENTINA BARRON SERVIN", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "15-07-2023", emision: "20-07-2023", lugar: "QUERETARO, QUERETARO", id: "1622256495" },
    "4da9226f-6e07-41cc-81f6-23cb903e6593": { nombre: "MARIA DEL ROCIO LOPEZ PONCE", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "AGUASCALIENTES", id: "1723256506" },
    "3da9226f-6e07-41cc-81f6-23cb903e6593": { nombre: "EDGAR OMAR RODRIGUEZ CARRIZALES", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2023-07-15", emision: "2023-07-20", lugar: "SALINAS VICTORIA, NL", id: "1824256617" },
    "2da9226f-6e07-41cc-81f6-23cb903e6590": { nombre: "JOSE LUIS ARROYO CRUZ", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2018-07-15", emision: "2018-07-20", lugar: "EDO,GUERRERO", id: "1925256728" },
    "1da9226f-6e07-41cc-81f6-23cb903e65011": { nombre: "ANGEL GABRIEL HERNANDEZ CRUZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2016-07-15", emision: "2016-07-20", lugar: "CHICOLOAPAN, EDO MEX", id: "2026256839" },
    "11a9226f-6e07-41cc-81f6-23cb000e6593": { nombre: "DAVID MERCADO AYALA", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2018-07-15", emision: "2018-07-15", lugar: "CHILPANCINGO, GUERRERO", id: "2127256940" },
    "0aa9226f-6e07-41cc-81f6-23cb903e659c": { nombre: ".....", nivel: "PRIMARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-25", lugar: "TAMAULIPAS, TAMAULIPAS", id: "2228257051" },

    // --- SERIE FOLIO-INF (12 al 60) ---
     "11a9226f-6e07-41cc-81f6-23cb903e6593": { nombre: "JOSE ALBERTO HERNANDEZ HERNANDEZ", nivel: "SECUNDARIA", promedio: "8.6", conclusion: "2025-11-17", emision: "2025-11-25", lugar: "JALISCO, JALISCO", id: "2329257162" },
   "12a9226f-6e07-41cc-81f6-23cb903e659c": { nombre: "JUAN TOMAS LUNA ALBA", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "SAN LUIS POTOSI", id: "2430257273" },
    "13a9226f-6e07-41cc-81f6-23cb903e6593": { nombre: "CRISTHIAN EDUARDO PEREZ PEREZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "TONALA, JALISCO", id: "2531257384" },
    "14a9226f-6e07-41cc-81f6-23cb903e6593": { nombre: "CARLOS IVAN SOLANO RODRIGUEZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "SAN LUIS POTOSI", id: "2632257495" },
   "1qa9226f-6e07-41cc-81f6-23cb903e6593": { nombre: "ROLANDO MISSAEL PUENTE OCHOA", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "REYNOSA, TAMAULIPAS", id: "2733257606" },
     "1ta8226f-6e07-41cc-81f6-23cb9l3e6008": { nombre: "ANA LUISA MORIN DE LEON", nivel: "PRIMARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "MONTERREY, NUEVO LEON", id: "2834257717" },
    "1qa8226f-6e07-41cc-81f6-23cb903e6093": { nombre: "VICENTE ALONSO RENDON", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "GUADALAJARA, JALISCO", id: "2935257828" },
    "1qa8226f-6e07-41cc-81f6-23cb903e6091": { nombre: "OSCAR ADRIAN CASTRO HERVERT ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2015-09-24", emision: "2015-09-25", lugar: "REYNOSA, TAMAULIPAS", id: "3036257939" },
    "1na8226f-6e07-41cc-81f6-23cb903e6091": { nombre: "GIOVANNA PATRICIA CASTILLO GONZALEZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "TORREON, COAHUILA", id: "3137258050" },
    "1na8226f-6e07-41cc-81f6-23cb903e6000": { nombre: "BRENDA LIZBETH MORENO SANCHEZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2019-07-16", emision: "2019-07-20", lugar: "COATLAN DEL RIO, MORELOS", id: "3238258161" },
    "1na8226f-6e07-41cc-81f6-23cb9l3e6008": { nombre: "ANDRES LOPEZ VALENCIA", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "MINANTITLAN, VERACRUZ", id: "3339258272" },
    "1oa8226f-6e07-41cc-81f6-23cb9l3e6008": { nombre: "OSCAR MARTINEZ MARTINEZ ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "TULTEPEC, ESTADO DE MÉXICO", id: "3440258383" },
   "9da9226f-6e37-41cc-81f6-23cb903e6593": { nombre: "JESUS NIÑO HERRERA", nivel: "PRIMARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "MONTERREY, NUEVO LEON", id: "3541258494" },
    "4da9226f-6e17-41cc-81f6-23cb903e6593": { nombre: "DULCE MARIA ZUBIATE MARTINEZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "CHIHUAHUA, CHIHUAHUA", id: "3642258605" },
    "4da9226f-6e17-41cc-81g6-23cb903e6593": { nombre: "JESUS ABEL VALDEZ TORRES", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "EL FUERTE, SINALOA", id: "3743258716" },
     "4da9226f-6o17-41ec-81g6-23cb903e6593": { nombre: "MONSERRAT GUADALUPE SUSTAITA TERAN", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "PARRAS DE LA FUENTE, COAHUILA", id: "3844258827" },
    "4da9226f-6o17-41ec-81g6-11cb903e6593": { nombre: "CLEMENTE GONZALEZ DE LEON ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "REYNOSA, TAMAULIPAS", id: "3945258928" },
    "4da9226f-6o17-41ec-11g6-23cb903e6593": { nombre: "ROBERTO VELA MALDONADO", nivel: "PRIMARIA", promedio: "8.0", conclusion: "1990-11-15", emision: "1990-11-20", lugar: "MONTERREY, NUEVO LEON", id: "4046259039" },
    "4da9226f-6o13-41ec-81g6-23cb903e6593": { nombre: "IVAN DE JESUS CARRIZALES ESPINOZA ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "MONTERREY, NUEVO LEON", id: "4147259140" },
  "1889226f-6e07-41cc-81f6-23cb903e6593": { nombre: "MARIO ERICK FOGLIA HERNANDEZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "201O-11-15", emision: "2010-11-20", lugar: "REYNOSA, TAMAULIPAS", id: "4248259251" },
    "22a1226f-6o13-41ec-81g6-23cb903e6598": { nombre: "SONIA MORA RANGEL", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2010-05-15", emision: "2010-05-20", lugar: "TULTITLAN, ESTADO DE MEXICO", id: "4349259362" },
    "8ea8226f-5f07-41cc-81f6-88cb903e750f": { nombre: "ANABEL GUZMAN GARCIA", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "SAN PEDRO HUAMELULA, OAXACA", id: "4450259473" },
    "98a1226f-6o13-41ec-81g6-23cb903e6594": { nombre: "RAMIRO HERNANDEZ LARIOS", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2018-11-15", emision: "2018-11-20", lugar: "REYNOSA, TAMAULIPAS", id: "4551259584" },
   "6da9226f-6e07-77cc-81f6-23cb903e659330": { nombre: "AURORA CABRIALES INOJOSA", nivel: "PRIMARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "MONTERREY, NUEVO LEON", id: "4652259695" },
    "11a9226f-6e07-4199-81f6-23cb903e6593": { nombre: "ALBERTO JESUS OLGUIN JUAREZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2017-07-15", emision: "2017-07-20", lugar: "ECATEPEC, ESTADO DE MEXICO", id: "4753259806" },
     "0aa9226f-6e07-99cc-81f6-23cb903e6593": { nombre: "ITZEL ESMERALDA DEGOLLADO", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "MONTERREY, NUEVO LEÓN", id: "4854259917" },
   "9da9226f-6e088-41cc-81f6-23cb903e6593": { nombre: "EDUARDO MARISCAL RODRIGUEZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2023-11-15", emision: "2023-11-20", lugar: "TALA,JALISCO", id: "4955260028" },
    "9da9226f-6e888-41cc-81f6-23cb903e6593": { nombre: "KENYA MARISOL ACOSTA ALDACO", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "RAMOS ARIZPE, COAHUILA ", id: "5056260139" },
    "9da9226f-6e878-41cc-81f6-23cb999e6593": { nombre: "MARIA DE JESUS CHARLES RODRIGUEZ", nivel: "PRIMARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "MONTEREY, NUEVO LEON", id: "5157260250" },
    "9da9226f-6667-41cc-81f6-23cb903e6593": { nombre: "JUAN ANTONIO BELLI COBAXIN", nivel: "PRIMARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "MONTERREY, NUEVO LEON", id: "5258260361" },
   "9da922ff-6667-41cc-81f6-23cb903e6593": { nombre: "ANDRES SEGURA MONTER", nivel: "PRIMARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "MONTERREY, NUEVO LEON", id: "5359260472" },
    "9da922ff-6667-410c-80f6-23cb903e6592": { nombre: "OSCAR ANTONIO RODRIGUEZ DE LEON", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "MONTERREY, NUEVO LEON", id: "5460260583" },
   "9da9226f-6e07-8888-81f6-23cb903e6593": { nombre: "ANA ESTHER GUTIERREZ PRECIADO", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "TLAJOMULCO DE ZUÑIGA, JALISCO", id: "5561260694" },
    "1da9226f-6e07-41cc-81f6-888b903e6593": { nombre: "MAYELA MARGARITA CARLOS CARLOS", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "MONTERREY, NUEVO LEON ", id: "5662260805" },
     "6da9226f-6e07-41cc-81f6-23cb903e6663": { nombre: "ENRRIQUE GARCIA MORALES", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "POZA RICA, VERACRUZ", id: "5763260916" },
   "9da92666-6e07-41cc-81f6-23cb903e6593": { nombre: "JOSE GUADALUPE JUAREZ MORALES", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "SOLEDAD DE GRACIANO SANCHEZ, SLP", id: "5864261027" },
   "0888226f-6e07-41cc-81f6-23cb903e6591": { nombre: "JOSE EMMANUEL JUAREZ CONTRERAS", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "SOLEDAD DE GRACIANO SANCHEZ, SLP", id: "5965261138" },
    "9da9226f-6e07-41cc-81f6-999b903e6598": { nombre: "PATRICIA ALEJANDRA TORRES ZUÑIGA", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "GUADALAJARA, JALISCO", id: "6066261249" },
   "3da9226f-6e07-41cc-8155-23cb903e6593": { nombre: "VIRGINIA TORRES LUNA", nivel: "PRIMARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "GRAL. ESCOBEDO, NUEVO LEON", id: "6167261360" },
    "3da9226f-6e07-41cc-8155-23cb90000000": { nombre: "ANAYELI MOLINA MENDOZA", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "TEOLOYUCAN, EDO MEX", id: "6268261471" },
    "3da9226f-6e07-41cc-8155-23cb90008765": { nombre: "FEDERICO ARENAS ALDABA", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "LAGOS DE MORENO, JALISCO", id: "6369261582" },
    "3da9226f-6e07-41cc-8155-23cb90008888": { nombre: "TERESA BIANEY MOCTEZUMA CRUZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "NAUCALPAN DE JUAREZ, EDO,MEX", id: "6470261693" },
    "3da9226f-6e07-41cc-8155-23cb90000509": { nombre: "MARIA CONCEPCION LOPEZ HERNANDEZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2024-11-15", emision: "2024-11-20", lugar: "NICOLAS ROMERO, EDO MEX", id: "6571261804" },
    "3da9226f-6e07-41cc-8155-23cb90000508": { nombre: "ERIKA RAMIREZ MARTINEZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "TEMASCALCINGO, ESTADO DE MEXICO", id: "6672261915" },
    "3da9226f-6e07-41cc-8155-23cb90000505": { nombre: "....", nivel: "PRIMARIA", promedio: "8.5", conclusion: "2025-11-15", emision: "2025-11-20", lugar: "MONTERREY, NUEVO LEON", id: "6773262026" },
    "3da9226f-6e07-41cc-8155-23cb9000050-": { nombre: "RODOLFO CERVANTES CRUZ", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "EL CARMEN, NUEVO LEON", id: "6874262137" },
    "3da9226f-6e07-41cc-8155-23cb90000502": { nombre: "VICENTE SACRAMENTO JIMENEZ", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2025-07-15", emision: "2025-07-20", lugar: "VERACRUZ,   VERACRUZ", id: "6975262248" },
    "2da9226f-6e07-41cc-81f6-23cb903e65c0": { nombre: "HECTOR ALBERTO NAJERA MOGOLLAN", nivel: "SECUNDARIA", promedio: "8.3", conclusion: "2015-07-15", emision: "2015-07-20", lugar: "AZCAPOTZALCO,  CIUDAD DE MÉXICO", id: "7076262359" },
    "2da9226f-6e07-41cc-81f6-23cb903e65y0": { nombre: "FLORENCIO LOZORIA ARREOLA", nivel: "SECUNDARIA", promedio: "8.5", conclusion: "2026-07-15", emision: "2026-07-20", lugar: "ESTADO DE DURANGO", id: "7177262470" },
};
























































































































































































































    



















































































































































































































































































































































































































    

























































































































































































































































































































































































    



















































































































































































































































































































































































































    








































































































































































































