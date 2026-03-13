export interface Municipality {
  name: string
  entryId: number
  province: string
}

// Lista completa de municipios de República Dominicana
// Los EntryId son del Portal de Transparencia de la JCE
export const municipalities: Municipality[] = [
  // Provincia Azua
  { name: "AZUA", entryId: 34074, province: "Azua" },
  { name: "ESTEBANÍA", entryId: 34075, province: "Azua" },
  { name: "GUAYABAL", entryId: 34076, province: "Azua" },
  { name: "LAS CHARCAS", entryId: 34077, province: "Azua" },
  { name: "LAS YAYAS DE VIAJAMA", entryId: 34078, province: "Azua" },
  { name: "PADRE LAS CASAS", entryId: 34079, province: "Azua" },
  { name: "PERALTA", entryId: 34080, province: "Azua" },
  { name: "PUEBLO VIEJO", entryId: 34081, province: "Azua" },
  { name: "SABANA YEGUA", entryId: 34082, province: "Azua" },
  { name: "TÁBARA ARRIBA", entryId: 34083, province: "Azua" },

  // Provincia Bahoruco
  { name: "NEIBA", entryId: 34375, province: "Bahoruco" },
  { name: "GALVÁN", entryId: 34376, province: "Bahoruco" },
  { name: "LOS RÍOS", entryId: 34377, province: "Bahoruco" },
  { name: "TAMAYO", entryId: 34378, province: "Bahoruco" },
  { name: "VILLA JARAGUA", entryId: 34379, province: "Bahoruco" },

  // Provincia Barahona
  { name: "BARAHONA", entryId: 34102, province: "Barahona" },
  { name: "CABRAL", entryId: 34103, province: "Barahona" },
  { name: "EL PEÑÓN", entryId: 34104, province: "Barahona" },
  { name: "ENRIQUILLO", entryId: 34105, province: "Barahona" },
  { name: "FUNDACIÓN", entryId: 34106, province: "Barahona" },
  { name: "JAQUIMEYES", entryId: 34107, province: "Barahona" },
  { name: "LA CIÉNAGA", entryId: 34108, province: "Barahona" },
  { name: "LAS SALINAS", entryId: 34109, province: "Barahona" },
  { name: "PARAÍSO", entryId: 34110, province: "Barahona" },
  { name: "POLO", entryId: 34111, province: "Barahona" },
  { name: "VICENTE NOBLE", entryId: 34112, province: "Barahona" },

  // Provincia Dajabón
  { name: "DAJABÓN", entryId: 34167, province: "Dajabón" },
  { name: "EL PINO", entryId: 34168, province: "Dajabón" },
  { name: "LOMA DE CABRERA", entryId: 34169, province: "Dajabón" },
  { name: "PARTIDO", entryId: 34170, province: "Dajabón" },
  { name: "RESTAURACIÓN", entryId: 34171, province: "Dajabón" },

  // Distrito Nacional
  { name: "SANTO DOMINGO DE GUZMÁN", entryId: 34600, province: "Distrito Nacional" },

  // Provincia Duarte
  { name: "SAN FRANCISCO DE MACORÍS", entryId: 34479, province: "Duarte" },
  { name: "ARENOSO", entryId: 33946, province: "Duarte" },
  { name: "CASTILLO", entryId: 34480, province: "Duarte" },
  { name: "EUGENIO MARÍA DE HOSTOS", entryId: 34481, province: "Duarte" },
  { name: "LAS GUÁRANAS", entryId: 34482, province: "Duarte" },
  { name: "PIMENTEL", entryId: 34483, province: "Duarte" },
  { name: "VILLA RIVA", entryId: 34484, province: "Duarte" },

  // Provincia El Seibo
  { name: "EL SEIBO", entryId: 34180, province: "El Seibo" },
  { name: "MICHES", entryId: 34181, province: "El Seibo" },

  // Provincia Elías Piña
  { name: "COMENDADOR", entryId: 34150, province: "Elías Piña" },
  { name: "BÁNICA", entryId: 34151, province: "Elías Piña" },
  { name: "EL LLANO", entryId: 34152, province: "Elías Piña" },
  { name: "HONDO VALLE", entryId: 34153, province: "Elías Piña" },
  { name: "JUAN SANTIAGO", entryId: 34154, province: "Elías Piña" },
  { name: "PEDRO SANTANA", entryId: 34155, province: "Elías Piña" },

  // Provincia Espaillat
  { name: "MOCA", entryId: 34323, province: "Espaillat" },
  { name: "CAYETANO GERMOSÉN", entryId: 34324, province: "Espaillat" },
  { name: "GASPAR HERNÁNDEZ", entryId: 34325, province: "Espaillat" },
  { name: "JAMAO AL NORTE", entryId: 34326, province: "Espaillat" },

  // Provincia Hato Mayor
  { name: "HATO MAYOR", entryId: 34232, province: "Hato Mayor" },
  { name: "EL VALLE", entryId: 34233, province: "Hato Mayor" },
  { name: "SABANA DE LA MAR", entryId: 34427, province: "Hato Mayor" },

  // Provincia Hermanas Mirabal
  { name: "SALCEDO", entryId: 34440, province: "Hermanas Mirabal" },
  { name: "TENARES", entryId: 34441, province: "Hermanas Mirabal" },
  { name: "VILLA TAPIA", entryId: 34442, province: "Hermanas Mirabal" },

  // Provincia Independencia
  { name: "JIMANÍ", entryId: 34260, province: "Independencia" },
  { name: "CRISTÓBAL", entryId: 34261, province: "Independencia" },
  { name: "DUVERGÉ", entryId: 34262, province: "Independencia" },
  { name: "LA DESCUBIERTA", entryId: 34263, province: "Independencia" },
  { name: "MELLA", entryId: 34264, province: "Independencia" },
  { name: "POSTRER RÍO", entryId: 34265, province: "Independencia" },

  // Provincia La Altagracia
  { name: "HIGÜEY", entryId: 34245, province: "La Altagracia" },
  { name: "SAN RAFAEL DEL YUMA", entryId: 34246, province: "La Altagracia" },

  // Provincia La Romana
  { name: "LA ROMANA", entryId: 34271, province: "La Romana" },
  { name: "GUAYMATE", entryId: 34272, province: "La Romana" },
  { name: "VILLA HERMOSA", entryId: 34273, province: "La Romana" },

  // Provincia La Vega
  { name: "LA VEGA", entryId: 34284, province: "La Vega" },
  { name: "CONSTANZA", entryId: 34285, province: "La Vega" },
  { name: "JARABACOA", entryId: 34258, province: "La Vega" },
  { name: "JIMA ABAJO", entryId: 34286, province: "La Vega" },

  // Provincia María Trinidad Sánchez
  { name: "NAGUA", entryId: 34362, province: "María Trinidad Sánchez" },
  { name: "CABRERA", entryId: 34141, province: "María Trinidad Sánchez" },
  { name: "EL FACTOR", entryId: 34363, province: "María Trinidad Sánchez" },
  { name: "RÍO SAN JUAN", entryId: 34364, province: "María Trinidad Sánchez" },

  // Provincia Monseñor Nouel
  { name: "BONAO", entryId: 34128, province: "Monseñor Nouel" },
  { name: "MAIMÓN", entryId: 34129, province: "Monseñor Nouel" },
  { name: "PIEDRA BLANCA", entryId: 34130, province: "Monseñor Nouel" },

  // Provincia Monte Cristi
  { name: "MONTE CRISTI", entryId: 34336, province: "Monte Cristi" },
  { name: "CASTAÑUELAS", entryId: 34337, province: "Monte Cristi" },
  { name: "GUAYUBÍN", entryId: 34219, province: "Monte Cristi" },
  { name: "LAS MATAS DE SANTA CRUZ", entryId: 34338, province: "Monte Cristi" },
  { name: "PEPILLO SALCEDO", entryId: 34339, province: "Monte Cristi" },
  { name: "VILLA VÁSQUEZ", entryId: 34340, province: "Monte Cristi" },

  // Provincia Monte Plata
  { name: "MONTE PLATA", entryId: 34349, province: "Monte Plata" },
  { name: "BAYAGUANA", entryId: 34350, province: "Monte Plata" },
  { name: "PERALVILLO", entryId: 34401, province: "Monte Plata" },
  { name: "SABANA GRANDE DE BOYÁ", entryId: 34351, province: "Monte Plata" },
  { name: "YAMASÁ", entryId: 34661, province: "Monte Plata" },

  // Provincia Pedernales
  { name: "PEDERNALES", entryId: 34388, province: "Pedernales" },
  { name: "OVIEDO", entryId: 34389, province: "Pedernales" },

  // Provincia Peravia
  { name: "BANÍ", entryId: 34089, province: "Peravia" },
  { name: "NIZAO", entryId: 34090, province: "Peravia" },

  // Provincia Puerto Plata
  { name: "PUERTO PLATA", entryId: 34414, province: "Puerto Plata" },
  { name: "ALTAMIRA", entryId: 34052, province: "Puerto Plata" },
  { name: "GUANANICO", entryId: 34415, province: "Puerto Plata" },
  { name: "IMBERT", entryId: 34416, province: "Puerto Plata" },
  { name: "LOS HIDALGOS", entryId: 34417, province: "Puerto Plata" },
  { name: "LUPERÓN", entryId: 34418, province: "Puerto Plata" },
  { name: "SOSÚA", entryId: 34419, province: "Puerto Plata" },
  { name: "VILLA ISABELA", entryId: 34420, province: "Puerto Plata" },
  { name: "VILLA MONTELLANO", entryId: 34421, province: "Puerto Plata" },

  // Provincia Samaná
  { name: "SAMANÁ", entryId: 34453, province: "Samaná" },
  { name: "LAS TERRENAS", entryId: 34310, province: "Samaná" },
  { name: "SÁNCHEZ", entryId: 34544, province: "Samaná" },

  // Provincia San Cristóbal
  { name: "SAN CRISTÓBAL", entryId: 34466, province: "San Cristóbal" },
  { name: "BAJOS DE HAINA", entryId: 34467, province: "San Cristóbal" },
  { name: "CAMBITA GARABITOS", entryId: 34468, province: "San Cristóbal" },
  { name: "LOS CACAOS", entryId: 34469, province: "San Cristóbal" },
  { name: "SABANA GRANDE DE PALENQUE", entryId: 34470, province: "San Cristóbal" },
  { name: "SAN GREGORIO DE NIGUA", entryId: 34471, province: "San Cristóbal" },
  { name: "VILLA ALTAGRACIA", entryId: 34622, province: "San Cristóbal" },
  { name: "YAGUATE", entryId: 34472, province: "San Cristóbal" },

  // Provincia San José de Ocoa
  { name: "SAN JOSÉ DE OCOA", entryId: 34505, province: "San José de Ocoa" },
  { name: "RANCHO ARRIBA", entryId: 34506, province: "San José de Ocoa" },
  { name: "SABANA LARGA", entryId: 34507, province: "San José de Ocoa" },

  // Provincia San Juan
  { name: "SAN JUAN DE LA MAGUANA", entryId: 34518, province: "San Juan" },
  { name: "BOHECHÍO", entryId: 34519, province: "San Juan" },
  { name: "EL CERCADO", entryId: 34520, province: "San Juan" },
  { name: "JUAN DE HERRERA", entryId: 34521, province: "San Juan" },
  { name: "LAS MATAS DE FARFÁN", entryId: 34297, province: "San Juan" },
  { name: "VALLEJUELO", entryId: 34522, province: "San Juan" },

  // Provincia San Pedro de Macorís
  { name: "SAN PEDRO DE MACORÍS", entryId: 34531, province: "San Pedro de Macorís" },
  { name: "CONSUELO", entryId: 34532, province: "San Pedro de Macorís" },
  { name: "GUAYACANES", entryId: 34533, province: "San Pedro de Macorís" },
  { name: "QUISQUEYA", entryId: 34534, province: "San Pedro de Macorís" },
  { name: "RAMÓN SANTANA", entryId: 34535, province: "San Pedro de Macorís" },
  { name: "SAN JOSÉ DE LOS LLANOS", entryId: 34536, province: "San Pedro de Macorís" },

  // Provincia Sánchez Ramírez
  { name: "COTUÍ", entryId: 34157, province: "Sánchez Ramírez" },
  { name: "CEVICOS", entryId: 34158, province: "Sánchez Ramírez" },
  { name: "FANTINO", entryId: 34206, province: "Sánchez Ramírez" },
  { name: "LA MATA", entryId: 34159, province: "Sánchez Ramírez" },

  // Provincia Santiago
  { name: "SANTIAGO", entryId: 34557, province: "Santiago" },
  { name: "BISONÓ (VILLA BISONÓ)", entryId: 34635, province: "Santiago" },
  { name: "JÁNICO", entryId: 34558, province: "Santiago" },
  { name: "LICEY AL MEDIO", entryId: 34559, province: "Santiago" },
  { name: "PUÑAL", entryId: 34560, province: "Santiago" },
  { name: "SABANA IGLESIA", entryId: 34561, province: "Santiago" },
  { name: "SAN JOSÉ DE LAS MATAS", entryId: 34492, province: "Santiago" },
  { name: "TAMBORIL", entryId: 34562, province: "Santiago" },
  { name: "VILLA GONZÁLEZ", entryId: 34648, province: "Santiago" },

  // Provincia Santiago Rodríguez
  { name: "SAN IGNACIO DE SABANETA", entryId: 34570, province: "Santiago Rodríguez" },
  { name: "MONCIÓN", entryId: 34571, province: "Santiago Rodríguez" },
  { name: "VILLA LOS ALMÁCIGOS", entryId: 34572, province: "Santiago Rodríguez" },

  // Provincia Santo Domingo
  { name: "SANTO DOMINGO ESTE", entryId: 34583, province: "Santo Domingo" },
  { name: "BOCA CHICA", entryId: 34115, province: "Santo Domingo" },
  { name: "LOS ALCARRIZOS", entryId: 34584, province: "Santo Domingo" },
  { name: "PEDRO BRAND", entryId: 34585, province: "Santo Domingo" },
  { name: "SAN ANTONIO DE GUERRA", entryId: 34586, province: "Santo Domingo" },
  { name: "SANTO DOMINGO NORTE", entryId: 34596, province: "Santo Domingo" },
  { name: "SANTO DOMINGO OESTE", entryId: 34609, province: "Santo Domingo" },

  // Provincia Valverde
  { name: "MAO", entryId: 34311, province: "Valverde" },
  { name: "ESPERANZA", entryId: 34193, province: "Valverde" },
  { name: "LAGUNA SALADA", entryId: 34194, province: "Valverde" },
]

export function getPdfUrl(entryId: number): string {
  return `https://jce.gob.do/portaltransparencia/Repositorio/Vista-Escritorio?EntryId=${entryId}&Command=Core_Download&Method=attachment`
}
