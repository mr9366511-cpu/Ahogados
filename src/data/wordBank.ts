export type SubjectId =
  | 'historia'
  | 'ciencias'
  | 'geografia'
  | 'matematicas'
  | 'espanol'
  | 'cine'
  | 'musica'
  | 'arte'
  | 'filosofia'
  | 'moda'
  | 'tendencias';

export type SubjectFilter = SubjectId | 'todas';

export type DifficultyLevel = 'facil' | 'medio' | 'dificil';

export interface WordEntry {
  id: string;
  subject: SubjectId;
  difficulty: DifficultyLevel;
  word: string;
  hint: string;
}

export interface SubjectMeta {
  id: SubjectId;
  label: string;
  shortLabel: string;
}

export const SUBJECTS: SubjectMeta[] = [
  { id: 'historia', label: 'Historia', shortLabel: 'Historia' },
  { id: 'ciencias', label: 'Ciencias Naturales', shortLabel: 'Ciencias' },
  { id: 'geografia', label: 'Geografía', shortLabel: 'Geografía' },
  { id: 'matematicas', label: 'Matemáticas', shortLabel: 'Matemáticas' },
  { id: 'espanol', label: 'Español', shortLabel: 'Español' },
  { id: 'cine', label: 'Cine', shortLabel: 'Cine' },
  { id: 'musica', label: 'Música', shortLabel: 'Música' },
  { id: 'arte', label: 'Arte', shortLabel: 'Arte' },
  { id: 'filosofia', label: 'Filosofía', shortLabel: 'Filosofía' },
  { id: 'moda', label: 'Moda', shortLabel: 'Moda' },
  { id: 'tendencias', label: 'Tendencias', shortLabel: 'Tendencias' },
];

export const SUBJECT_LABEL_MAP: Record<SubjectId, string> = {
  historia: 'Historia',
  ciencias: 'Ciencias Naturales',
  geografia: 'Geografía',
  matematicas: 'Matemáticas',
  espanol: 'Español',
  cine: 'Cine',
  musica: 'Música',
  arte: 'Arte',
  filosofia: 'Filosofía',
  moda: 'Moda',
  tendencias: 'Tendencias',
};

export const DIFFICULTY_LABEL_MAP: Record<DifficultyLevel, string> = {
  facil: 'Fácil',
  medio: 'Intermedio',
  dificil: 'Difícil',
};

export function getDifficultyForRound(round: number): DifficultyLevel {
  if (round <= 2) return 'facil';
  if (round <= 4) return 'medio';
  return 'dificil';
}

export function getFillDurationForDifficulty(difficulty: DifficultyLevel): number {
  switch (difficulty) {
    case 'facil':
      return 75;
    case 'medio':
      return 88;
    case 'dificil':
      return 100;
  }
}

export const WORD_BANK: WordEntry[] = [
  // ==================== HISTORIA (15) ====================
  // Fácil (5)
  {
    id: 'hist-f1',
    subject: 'historia',
    difficulty: 'facil',
    word: 'MAYA',
    hint: 'Civilización mesoamericana famosa por sus pirámides y calendario.',
  },
  {
    id: 'hist-f2',
    subject: 'historia',
    difficulty: 'facil',
    word: 'ROMA',
    hint: 'Ciudad antigua que dio origen a uno de los mayores imperios de Europa.',
  },
  {
    id: 'hist-f3',
    subject: 'historia',
    difficulty: 'facil',
    word: 'INCA',
    hint: 'Pueblo andino que construyó Machu Picchu en Sudamérica.',
  },
  {
    id: 'hist-f4',
    subject: 'historia',
    difficulty: 'facil',
    word: 'SIGLO',
    hint: 'Periodo histórico equivalente a cien años.',
  },
  {
    id: 'hist-f5',
    subject: 'historia',
    difficulty: 'facil',
    word: 'AZTECA',
    hint: 'Pueblo guerrero que fundó Tenochtitlán en el valle de México.',
  },
  // Medio (5)
  {
    id: 'hist-m1',
    subject: 'historia',
    difficulty: 'medio',
    word: 'REVOLUCIÓN',
    hint: 'Cambio profundo y rápido en las estructuras políticas o sociales de un país.',
  },
  {
    id: 'hist-m2',
    subject: 'historia',
    difficulty: 'medio',
    word: 'EDAD MEDIA',
    hint: 'Periodo histórico europeo comprendido entre los siglos V y XV.',
  },
  {
    id: 'hist-m3',
    subject: 'historia',
    difficulty: 'medio',
    word: 'IMPERIO ROMANO',
    hint: 'Estado de la Antigüedad que dominó todo el mar Mediterráneo.',
  },
  {
    id: 'hist-m4',
    subject: 'historia',
    difficulty: 'medio',
    word: 'RENACIMIENTO',
    hint: 'Movimiento cultural europeo que retomó el arte y la ciencia clásica.',
  },
  {
    id: 'hist-m5',
    subject: 'historia',
    difficulty: 'medio',
    word: 'INDEPENDENCIA',
    hint: 'Proceso mediante el cual un territorio obtiene su propia soberanía.',
  },
  // Difícil (5)
  {
    id: 'hist-d1',
    subject: 'historia',
    difficulty: 'dificil',
    word: 'CAÍDA DE TENOCHTITLÁN',
    hint: 'Acontecimiento de 1521 que marcó el fin del Imperio mexica.',
  },
  {
    id: 'hist-d2',
    subject: 'historia',
    difficulty: 'dificil',
    word: 'REVOLUCIÓN MEXICANA',
    hint: 'Movimiento armado iniciado en 1910 para transformar el país.',
  },
  {
    id: 'hist-d3',
    subject: 'historia',
    difficulty: 'dificil',
    word: 'REVOLUCIÓN INDUSTRIAL',
    hint: 'Transformación económica impulsada por la máquina de vapor.',
  },
  {
    id: 'hist-d4',
    subject: 'historia',
    difficulty: 'dificil',
    word: 'PRIMERA GUERRA MUNDIAL',
    hint: 'Conflicto bélico global ocurrido entre 1914 y 1918.',
  },
  {
    id: 'hist-d5',
    subject: 'historia',
    difficulty: 'dificil',
    word: 'CONSTITUCIÓN POLÍTICA',
    hint: 'Ley suprema que establece derechos y organiza los poderes del Estado.',
  },

  // ==================== CIENCIAS NATURALES (15) ====================
  // Fácil (5)
  {
    id: 'cien-f1',
    subject: 'ciencias',
    difficulty: 'facil',
    word: 'ÁTOMO',
    hint: 'Unidad más pequeña de un elemento químico que conserva sus propiedades.',
  },
  {
    id: 'cien-f2',
    subject: 'ciencias',
    difficulty: 'facil',
    word: 'CÉLULA',
    hint: 'Unidad estructural y funcional básica de todos los seres vivos.',
  },
  {
    id: 'cien-f3',
    subject: 'ciencias',
    difficulty: 'facil',
    word: 'FAUNA',
    hint: 'Conjunto de especies animales que habitan una región determinada.',
  },
  {
    id: 'cien-f4',
    subject: 'ciencias',
    difficulty: 'facil',
    word: 'FÓSIL',
    hint: 'Resto o huella de un organismo antiguo conservado en roca.',
  },
  {
    id: 'cien-f5',
    subject: 'ciencias',
    difficulty: 'facil',
    word: 'FLORA',
    hint: 'Conjunto de plantas y especies vegetales nativas de una zona.',
  },
  // Medio (5)
  {
    id: 'cien-m1',
    subject: 'ciencias',
    difficulty: 'medio',
    word: 'SISTEMA SOLAR',
    hint: 'Conjunto formado por el Sol y los planetas que orbitan alrededor.',
  },
  {
    id: 'cien-m2',
    subject: 'ciencias',
    difficulty: 'medio',
    word: 'FOTOSÍNTESIS',
    hint: 'Proceso por el cual las plantas crean su alimento usando luz solar.',
  },
  {
    id: 'cien-m3',
    subject: 'ciencias',
    difficulty: 'medio',
    word: 'ECOSISTEMA',
    hint: 'Comunidad de seres vivos que interactúan con el medio físico.',
  },
  {
    id: 'cien-m4',
    subject: 'ciencias',
    difficulty: 'medio',
    word: 'METAMORFOSIS',
    hint: 'Transformación biológica de insectos y anfibios durante su desarrollo.',
  },
  {
    id: 'cien-m5',
    subject: 'ciencias',
    difficulty: 'medio',
    word: 'CICLO DEL AGUA',
    hint: 'Circulación natural mediante evaporación, condensación y lluvia.',
  },
  // Difícil (5)
  {
    id: 'cien-d1',
    subject: 'ciencias',
    difficulty: 'dificil',
    word: 'CÉLULA EUCARIOTA',
    hint: 'Tipo de célula que posee un núcleo definido rodeado por membrana.',
  },
  {
    id: 'cien-d2',
    subject: 'ciencias',
    difficulty: 'dificil',
    word: 'CADENA ALIMENTICIA',
    hint: 'Secuencia en la que la energía pasa de productores a consumidores.',
  },
  {
    id: 'cien-d3',
    subject: 'ciencias',
    difficulty: 'dificil',
    word: 'TABLA PERIÓDICA',
    hint: 'Esquema que organiza los elementos químicos por número atómico.',
  },
  {
    id: 'cien-d4',
    subject: 'ciencias',
    difficulty: 'dificil',
    word: 'SISTEMA NERVIOSO',
    hint: 'Red de neuronas y órganos que coordina los estímulos del cuerpo.',
  },
  {
    id: 'cien-d5',
    subject: 'ciencias',
    difficulty: 'dificil',
    word: 'SELECCIÓN NATURAL',
    hint: 'Mecanismo evolutivo propuesto por Darwin sobre la adaptación.',
  },

  // ==================== GEOGRAFÍA (15) ====================
  // Fácil (5)
  {
    id: 'geo-f1',
    subject: 'geografia',
    difficulty: 'facil',
    word: 'MAPA',
    hint: 'Representación gráfica plana de la superficie terrestre.',
  },
  {
    id: 'geo-f2',
    subject: 'geografia',
    difficulty: 'facil',
    word: 'ISLA',
    hint: 'Porción de tierra rodeada de agua por todas partes.',
  },
  {
    id: 'geo-f3',
    subject: 'geografia',
    difficulty: 'facil',
    word: 'POLO',
    hint: 'Cada uno de los dos extremos geográficos del eje de la Tierra.',
  },
  {
    id: 'geo-f4',
    subject: 'geografia',
    difficulty: 'facil',
    word: 'RÍO',
    hint: 'Corriente natural de agua dulce que fluye hacia el mar o un lago.',
  },
  {
    id: 'geo-f5',
    subject: 'geografia',
    difficulty: 'facil',
    word: 'SELVA',
    hint: 'Bioma tropical cálido con lluvias abundantes y gran vegetación.',
  },
  // Medio (5)
  {
    id: 'geo-m1',
    subject: 'geografia',
    difficulty: 'medio',
    word: 'ECUADOR',
    hint: 'Línea imaginaria que divide la Tierra en hemisferio norte y sur.',
  },
  {
    id: 'geo-m2',
    subject: 'geografia',
    difficulty: 'medio',
    word: 'OCÉANO PACÍFICO',
    hint: 'La mayor masa de agua salada del planeta Tierra.',
  },
  {
    id: 'geo-m3',
    subject: 'geografia',
    difficulty: 'medio',
    word: 'RÍO AMAZONAS',
    hint: 'Corriente fluvial más caudalosa del mundo, ubicada en Sudamérica.',
  },
  {
    id: 'geo-m4',
    subject: 'geografia',
    difficulty: 'medio',
    word: 'ARCHIPIÉLAGO',
    hint: 'Conjunto de islas agrupadas en una misma zona del mar.',
  },
  {
    id: 'geo-m5',
    subject: 'geografia',
    difficulty: 'medio',
    word: 'PLACA TECTÓNICA',
    hint: 'Fragmento de la corteza terrestre cuyo choque produce sismos.',
  },
  // Difícil (5)
  {
    id: 'geo-d1',
    subject: 'geografia',
    difficulty: 'dificil',
    word: 'CORDILLERA DE LOS ANDES',
    hint: 'Cadena montañosa más extensa de América del Sur.',
  },
  {
    id: 'geo-d2',
    subject: 'geografia',
    difficulty: 'dificil',
    word: 'PENÍNSULA DE YUCATÁN',
    hint: 'Territorio rodeado de mar entre el golfo de México y el Caribe.',
  },
  {
    id: 'geo-d3',
    subject: 'geografia',
    difficulty: 'dificil',
    word: 'DESIERTO DEL SAHARA',
    hint: 'El desierto cálido más extenso del planeta, al norte de África.',
  },
  {
    id: 'geo-d4',
    subject: 'geografia',
    difficulty: 'dificil',
    word: 'ESTRECHO DE GIBRALTAR',
    hint: 'Paso marítimo natural entre el mar Mediterráneo y el Atlántico.',
  },
  {
    id: 'geo-d5',
    subject: 'geografia',
    difficulty: 'dificil',
    word: 'MERIDIANO DE GREENWICH',
    hint: 'Línea imaginaria de longitud cero que sirve de referencia horaria.',
  },

  // ==================== MATEMÁTICAS (15) ====================
  // Fácil (5)
  {
    id: 'mat-f1',
    subject: 'matematicas',
    difficulty: 'facil',
    word: 'SUMA',
    hint: 'Operación aritmética que consiste en reunir varias cantidades en una.',
  },
  {
    id: 'mat-f2',
    subject: 'matematicas',
    difficulty: 'facil',
    word: 'RESTA',
    hint: 'Operación que calcula la diferencia entre dos números.',
  },
  {
    id: 'mat-f3',
    subject: 'matematicas',
    difficulty: 'facil',
    word: 'CUBO',
    hint: 'Cuerpo geométrico de seis caras cuadradas iguales.',
  },
  {
    id: 'mat-f4',
    subject: 'matematicas',
    difficulty: 'facil',
    word: 'RADIO',
    hint: 'Segmento que une el centro de una circunferencia con su borde.',
  },
  {
    id: 'mat-f5',
    subject: 'matematicas',
    difficulty: 'facil',
    word: 'ROMBO',
    hint: 'Cuadrilátero con cuatro lados iguales y diagonales perpendiculares.',
  },
  // Medio (5)
  {
    id: 'mat-m1',
    subject: 'matematicas',
    difficulty: 'medio',
    word: 'FRACCIÓN',
    hint: 'Expresión numérica formada por numerador y denominador.',
  },
  {
    id: 'mat-m2',
    subject: 'matematicas',
    difficulty: 'medio',
    word: 'NÚMERO PRIMO',
    hint: 'Entero mayor que uno divisible solo entre sí mismo y uno.',
  },
  {
    id: 'mat-m3',
    subject: 'matematicas',
    difficulty: 'medio',
    word: 'ÁNGULO RECTO',
    hint: 'Abertura geométrica que mide exactamente noventa grados.',
  },
  {
    id: 'mat-m4',
    subject: 'matematicas',
    difficulty: 'medio',
    word: 'RAÍZ CUADRADA',
    hint: 'Operación inversa a elevar un número a la segunda potencia.',
  },
  {
    id: 'mat-m5',
    subject: 'matematicas',
    difficulty: 'medio',
    word: 'ECUACIÓN LINEAL',
    hint: 'Igualdad algebraica de primer grado con una incógnita.',
  },
  // Difícil (5)
  {
    id: 'mat-d1',
    subject: 'matematicas',
    difficulty: 'dificil',
    word: 'TEOREMA DE PITÁGORAS',
    hint: 'Relación entre catetos e hipotenusa de un triángulo rectángulo.',
  },
  {
    id: 'mat-d2',
    subject: 'matematicas',
    difficulty: 'dificil',
    word: 'POLÍGONO REGULAR',
    hint: 'Figura plana cuyos lados y ángulos interiores son todos iguales.',
  },
  {
    id: 'mat-d3',
    subject: 'matematicas',
    difficulty: 'dificil',
    word: 'PROPORCIONALIDAD',
    hint: 'Relación constante entre magnitudes que aumentan o disminuyen juntas.',
  },
  {
    id: 'mat-d4',
    subject: 'matematicas',
    difficulty: 'dificil',
    word: 'PERÍMETRO Y ÁREA',
    hint: 'Medidas del contorno exterior y la superficie de una figura.',
  },
  {
    id: 'mat-d5',
    subject: 'matematicas',
    difficulty: 'dificil',
    word: 'MÍNIMO COMÚN MÚLTIPLO',
    hint: 'El menor número positivo que es múltiplo de dos o más enteros.',
  },

  // ==================== ESPAÑOL (15) ====================
  // Fácil (5)
  {
    id: 'esp-f1',
    subject: 'espanol',
    difficulty: 'facil',
    word: 'VERBO',
    hint: 'Clase de palabra que expresa acción, estado o proceso.',
  },
  {
    id: 'esp-f2',
    subject: 'espanol',
    difficulty: 'facil',
    word: 'RIMA',
    hint: 'Semejanza de sonidos al final de dos o más versos.',
  },
  {
    id: 'esp-f3',
    subject: 'espanol',
    difficulty: 'facil',
    word: 'MITO',
    hint: 'Relato tradicional protagonizado por dioses o héroes fantásticos.',
  },
  {
    id: 'esp-f4',
    subject: 'espanol',
    difficulty: 'facil',
    word: 'PROSA',
    hint: 'Forma natural del lenguaje escrito sin medida ni rima fija.',
  },
  {
    id: 'esp-f5',
    subject: 'espanol',
    difficulty: 'facil',
    word: 'TILDE',
    hint: 'Signo ortográfico que señala la sílaba acentuada en español.',
  },
  // Medio (5)
  {
    id: 'esp-m1',
    subject: 'espanol',
    difficulty: 'medio',
    word: 'METÁFORA',
    hint: 'Figura literaria que identifica un término real con otro figurado.',
  },
  {
    id: 'esp-m2',
    subject: 'espanol',
    difficulty: 'medio',
    word: 'DON QUIJOTE',
    hint: 'Protagonista de la famosa novela escrita por Miguel de Cervantes.',
  },
  {
    id: 'esp-m3',
    subject: 'espanol',
    difficulty: 'medio',
    word: 'ONOMATOPEYA',
    hint: 'Palabra que imita un sonido real de la naturaleza o un objeto.',
  },
  {
    id: 'esp-m4',
    subject: 'espanol',
    difficulty: 'medio',
    word: 'HIPÉRBOLE',
    hint: 'Recurso retórico que exagera intencionadamente una cualidad o hecho.',
  },
  {
    id: 'esp-m5',
    subject: 'espanol',
    difficulty: 'medio',
    word: 'ESTROFA Y VERSO',
    hint: 'Conjunto de líneas y renglón individual que forman un poema.',
  },
  // Difícil (5)
  {
    id: 'esp-d1',
    subject: 'espanol',
    difficulty: 'dificil',
    word: 'SUJETO Y PREDICADO',
    hint: 'Las dos partes sintácticas fundamentales de una oración bimembre.',
  },
  {
    id: 'esp-d2',
    subject: 'espanol',
    difficulty: 'dificil',
    word: 'SINÓNIMO Y ANTÓNIMO',
    hint: 'Palabras con significado equivalente u opuesto respectivamente.',
  },
  {
    id: 'esp-d3',
    subject: 'espanol',
    difficulty: 'dificil',
    word: 'NARRADOR OMNISCIENTE',
    hint: 'Voz del relato que conoce todo lo que piensan los personajes.',
  },
  {
    id: 'esp-d4',
    subject: 'espanol',
    difficulty: 'dificil',
    word: 'VERBO INFINITIVO',
    hint: 'Forma verbal no personal terminada en -ar, -er o -ir.',
  },
  {
    id: 'esp-d5',
    subject: 'espanol',
    difficulty: 'dificil',
    word: 'PALABRA ESDRÚJULA',
    hint: 'Vocablo cuya sílaba tónica es la antepenúltima y siempre lleva tilde.',
  },

  // ==================== CINE (15) ====================
  // Fácil (5)
  {
    id: 'cine-f1',
    subject: 'cine',
    difficulty: 'facil',
    word: 'ACTOR',
    hint: 'Persona que interpreta un personaje en una película.',
  },
  {
    id: 'cine-f2',
    subject: 'cine',
    difficulty: 'facil',
    word: 'GUION',
    hint: 'Texto escrito con los diálogos y escenas de una película.',
  },
  {
    id: 'cine-f3',
    subject: 'cine',
    difficulty: 'facil',
    word: 'ÓSCAR',
    hint: 'Famoso premio dorado que entrega la Academia de cine en Hollywood.',
  },
  {
    id: 'cine-f4',
    subject: 'cine',
    difficulty: 'facil',
    word: 'CÁMARA',
    hint: 'Aparato usado para grabar las imágenes de cada escena.',
  },
  {
    id: 'cine-f5',
    subject: 'cine',
    difficulty: 'facil',
    word: 'DRAMA',
    hint: 'Género cinematográfico centrado en emociones y conflictos humanos.',
  },
  // Medio (5)
  {
    id: 'cine-m1',
    subject: 'cine',
    difficulty: 'medio',
    word: 'ESTRENO',
    hint: 'Primera proyección pública de una película en cines.',
  },
  {
    id: 'cine-m2',
    subject: 'cine',
    difficulty: 'medio',
    word: 'DIRECTOR',
    hint: 'Persona encargada de guiar el rodaje y el estilo visual del filme.',
  },
  {
    id: 'cine-m3',
    subject: 'cine',
    difficulty: 'medio',
    word: 'CINE MUDO',
    hint: 'Películas antiguas sin diálogos hablados ni sonido sincronizado.',
  },
  {
    id: 'cine-m4',
    subject: 'cine',
    difficulty: 'medio',
    word: 'ANIMACIÓN',
    hint: 'Técnica de cine hecha con dibujos o modelos cuadro por cuadro.',
  },
  {
    id: 'cine-m5',
    subject: 'cine',
    difficulty: 'medio',
    word: 'PALOMITAS',
    hint: 'Botana clásica de maíz que se come viendo películas en la sala.',
  },
  // Difícil (5)
  {
    id: 'cine-d1',
    subject: 'cine',
    difficulty: 'dificil',
    word: 'BANDA SONORA',
    hint: 'Conjunto de música y canciones que acompañan una película.',
  },
  {
    id: 'cine-d2',
    subject: 'cine',
    difficulty: 'dificil',
    word: 'ALFOMBRA ROJA',
    hint: 'Pasarela donde posan los artistas antes de una gran premiación.',
  },
  {
    id: 'cine-d3',
    subject: 'cine',
    difficulty: 'dificil',
    word: 'CIENCIA FICCIÓN',
    hint: 'Género de películas sobre el espacio, el futuro y la tecnología.',
  },
  {
    id: 'cine-d4',
    subject: 'cine',
    difficulty: 'dificil',
    word: 'PANTALLA GRANDE',
    hint: 'Nombre popular con el que se conoce al cine frente a la televisión.',
  },
  {
    id: 'cine-d5',
    subject: 'cine',
    difficulty: 'dificil',
    word: 'EFECTOS ESPECIALES',
    hint: 'Trucos visuales y digitales usados para crear escenas fantásticas.',
  },

  // ==================== MÚSICA (15) ====================
  // Fácil (5)
  {
    id: 'mus-f1',
    subject: 'musica',
    difficulty: 'facil',
    word: 'NOTA',
    hint: 'Cada uno de los sonidos musicales como do, re, mi, fa o sol.',
  },
  {
    id: 'mus-f2',
    subject: 'musica',
    difficulty: 'facil',
    word: 'CORO',
    hint: 'Grupo de personas que cantan juntas una misma pieza musical.',
  },
  {
    id: 'mus-f3',
    subject: 'musica',
    difficulty: 'facil',
    word: 'PIANO',
    hint: 'Instrumento musical grande con teclas blancas y negras.',
  },
  {
    id: 'mus-f4',
    subject: 'musica',
    difficulty: 'facil',
    word: 'RITMO',
    hint: 'Pulso y repetición ordenada de sonidos que invita a moverse.',
  },
  {
    id: 'mus-f5',
    subject: 'musica',
    difficulty: 'facil',
    word: 'JAZZ',
    hint: 'Género musical famoso por su improvisación y el uso del saxofón.',
  },
  // Medio (5)
  {
    id: 'mus-m1',
    subject: 'musica',
    difficulty: 'medio',
    word: 'GUITARRA',
    hint: 'Instrumento muy popular de seis cuerdas que se toca con los dedos.',
  },
  {
    id: 'mus-m2',
    subject: 'musica',
    difficulty: 'medio',
    word: 'MELODÍA',
    hint: 'Sucesión de notas que forma la parte principal de una canción.',
  },
  {
    id: 'mus-m3',
    subject: 'musica',
    difficulty: 'medio',
    word: 'VINILO',
    hint: 'Disco negro giratorio clásico que volvió a ponerse de moda.',
  },
  {
    id: 'mus-m4',
    subject: 'musica',
    difficulty: 'medio',
    word: 'CONCIERTO',
    hint: 'Presentación musical en vivo frente a un público.',
  },
  {
    id: 'mus-m5',
    subject: 'musica',
    difficulty: 'medio',
    word: 'BATERÍA',
    hint: 'Conjunto de tambores y platillos que marca el ritmo en una banda.',
  },
  // Difícil (5)
  {
    id: 'mus-d1',
    subject: 'musica',
    difficulty: 'dificil',
    word: 'PARTITURA',
    hint: 'Documento donde se escriben las notas y tiempos de una obra musical.',
  },
  {
    id: 'mus-d2',
    subject: 'musica',
    difficulty: 'dificil',
    word: 'ORQUESTA SINFÓNICA',
    hint: 'Gran agrupación de músicos con violines, metales y percusión.',
  },
  {
    id: 'mus-d3',
    subject: 'musica',
    difficulty: 'dificil',
    word: 'MÚSICA CLÁSICA',
    hint: 'Tradición musical de compositores como Mozart y Beethoven.',
  },
  {
    id: 'mus-d4',
    subject: 'musica',
    difficulty: 'dificil',
    word: 'ESTRIBILLO',
    hint: 'Parte pegadiza de una canción que se repite varias veces.',
  },
  {
    id: 'mus-d5',
    subject: 'musica',
    difficulty: 'dificil',
    word: 'DISCO DE ORO',
    hint: 'Reconocimiento otorgado a un álbum por alcanzar grandes ventas.',
  },

  // ==================== ARTE (15) ====================
  // Fácil (5)
  {
    id: 'art-f1',
    subject: 'arte',
    difficulty: 'facil',
    word: 'ÓLEO',
    hint: 'Pintura espesa mezclada con aceite muy usada en cuadros clásicos.',
  },
  {
    id: 'art-f2',
    subject: 'arte',
    difficulty: 'facil',
    word: 'MUSEO',
    hint: 'Lugar dedicado a conservar y exhibir pinturas y esculturas.',
  },
  {
    id: 'art-f3',
    subject: 'arte',
    difficulty: 'facil',
    word: 'MURAL',
    hint: 'Obra artística pintada directamente sobre una gran pared.',
  },
  {
    id: 'art-f4',
    subject: 'arte',
    difficulty: 'facil',
    word: 'TRAZO',
    hint: 'Línea que dibuja un artista sobre el papel o lienzo.',
  },
  {
    id: 'art-f5',
    subject: 'arte',
    difficulty: 'facil',
    word: 'PINCEL',
    hint: 'Herramienta con cerdas usada para aplicar pintura.',
  },
  // Medio (5)
  {
    id: 'art-m1',
    subject: 'arte',
    difficulty: 'medio',
    word: 'LIENZO',
    hint: 'Tela tensada sobre un marco donde pintan los artistas.',
  },
  {
    id: 'art-m2',
    subject: 'arte',
    difficulty: 'medio',
    word: 'RETRATO',
    hint: 'Pintura o dibujo que muestra el rostro o figura de una persona.',
  },
  {
    id: 'art-m3',
    subject: 'arte',
    difficulty: 'medio',
    word: 'ACUARELA',
    hint: 'Pintura ligera que se diluye con agua y crea tonos suaves.',
  },
  {
    id: 'art-m4',
    subject: 'arte',
    difficulty: 'medio',
    word: 'ESCULTURA',
    hint: 'Arte de crear figuras en volumen con piedra, barro o metal.',
  },
  {
    id: 'art-m5',
    subject: 'arte',
    difficulty: 'medio',
    word: 'GALERÍA',
    hint: 'Espacio donde se muestran y venden obras de arte contemporáneo.',
  },
  // Difícil (5)
  {
    id: 'art-d1',
    subject: 'arte',
    difficulty: 'dificil',
    word: 'AUTORRETRATO',
    hint: 'Obra en la que el propio pintor se representa a sí mismo.',
  },
  {
    id: 'art-d2',
    subject: 'arte',
    difficulty: 'dificil',
    word: 'IMPRESIONISMO',
    hint: 'Movimiento famoso por capturar la luz y el color al aire libre.',
  },
  {
    id: 'art-d3',
    subject: 'arte',
    difficulty: 'dificil',
    word: 'SURREALISMO',
    hint: 'Corriente artística inspirada en los sueños y la imaginación.',
  },
  {
    id: 'art-d4',
    subject: 'arte',
    difficulty: 'dificil',
    word: 'ARTE ABSTRACTO',
    hint: 'Estilo que usa formas y colores sin copiar objetos reales.',
  },
  {
    id: 'art-d5',
    subject: 'arte',
    difficulty: 'dificil',
    word: 'NATURALEZA MUERTA',
    hint: 'Pintura que representa frutas, flores u objetos cotidianos en una mesa.',
  },

  // ==================== FILOSOFÍA (15) ====================
  // Fácil (5)
  {
    id: 'fil-f1',
    subject: 'filosofia',
    difficulty: 'facil',
    word: 'IDEA',
    hint: 'Pensamiento o imagen mental sobre algo.',
  },
  {
    id: 'fil-f2',
    subject: 'filosofia',
    difficulty: 'facil',
    word: 'ÉTICA',
    hint: 'Rama de la filosofía que reflexiona sobre lo bueno y lo justo.',
  },
  {
    id: 'fil-f3',
    subject: 'filosofia',
    difficulty: 'facil',
    word: 'DUDA',
    hint: 'Incertidumbre que impulsa a hacer preguntas y buscar respuestas.',
  },
  {
    id: 'fil-f4',
    subject: 'filosofia',
    difficulty: 'facil',
    word: 'ALMA',
    hint: 'Principio espiritual o esencia interior en el pensamiento clásico.',
  },
  {
    id: 'fil-f5',
    subject: 'filosofia',
    difficulty: 'facil',
    word: 'BIEN',
    hint: 'Valor moral opuesto al mal en la reflexión ética.',
  },
  // Medio (5)
  {
    id: 'fil-m1',
    subject: 'filosofia',
    difficulty: 'medio',
    word: 'LÓGICA',
    hint: 'Disciplina que estudia las reglas del razonamiento válido.',
  },
  {
    id: 'fil-m2',
    subject: 'filosofia',
    difficulty: 'medio',
    word: 'RAZÓN',
    hint: 'Capacidad humana de pensar, analizar y sacar conclusiones.',
  },
  {
    id: 'fil-m3',
    subject: 'filosofia',
    difficulty: 'medio',
    word: 'VIRTUD',
    hint: 'Hábito positivo de actuar con valentía, justicia o prudencia.',
  },
  {
    id: 'fil-m4',
    subject: 'filosofia',
    difficulty: 'medio',
    word: 'PLATÓN',
    hint: 'Famoso filósofo griego que escribió diálogos y fundó la Academia.',
  },
  {
    id: 'fil-m5',
    subject: 'filosofia',
    difficulty: 'medio',
    word: 'VERDAD',
    hint: 'Coincidencia entre lo que se afirma y la realidad.',
  },
  // Difícil (5)
  {
    id: 'fil-d1',
    subject: 'filosofia',
    difficulty: 'dificil',
    word: 'SÓCRATES',
    hint: 'Pensador griego famoso por su frase solo sé que no sé nada.',
  },
  {
    id: 'fil-d2',
    subject: 'filosofia',
    difficulty: 'dificil',
    word: 'SABIDURÍA',
    hint: 'Conocimiento profundo unido al buen juicio para vivir mejor.',
  },
  {
    id: 'fil-d3',
    subject: 'filosofia',
    difficulty: 'dificil',
    word: 'ESTOICISMO',
    hint: 'Corriente que enseña a mantener la calma ante lo que no controlamos.',
  },
  {
    id: 'fil-d4',
    subject: 'filosofia',
    difficulty: 'dificil',
    word: 'LIBRE ALBEDRÍO',
    hint: 'Capacidad de las personas para elegir sus propias decisiones.',
  },
  {
    id: 'fil-d5',
    subject: 'filosofia',
    difficulty: 'dificil',
    word: 'PENSAR Y EXISTIR',
    hint: 'Idea central de Descartes resumida en pienso y luego existo.',
  },

  // ==================== MODA (15) ====================
  // Fácil (5)
  {
    id: 'mod-f1',
    subject: 'moda',
    difficulty: 'facil',
    word: 'LOOK',
    hint: 'Aspecto general o combinación de ropa que lleva una persona.',
  },
  {
    id: 'mod-f2',
    subject: 'moda',
    difficulty: 'facil',
    word: 'SEDA',
    hint: 'Tela natural muy suave, fina y brillante usada en prendas elegantes.',
  },
  {
    id: 'mod-f3',
    subject: 'moda',
    difficulty: 'facil',
    word: 'JEANS',
    hint: 'Pantalones clásicos de mezclilla azul usados en todo el mundo.',
  },
  {
    id: 'mod-f4',
    subject: 'moda',
    difficulty: 'facil',
    word: 'BOLSO',
    hint: 'Accesorio práctico de mano o hombro para llevar objetos personales.',
  },
  {
    id: 'mod-f5',
    subject: 'moda',
    difficulty: 'facil',
    word: 'TRAJE',
    hint: 'Conjunto formal formado generalmente por saco y pantalón o falda.',
  },
  // Medio (5)
  {
    id: 'mod-m1',
    subject: 'moda',
    difficulty: 'medio',
    word: 'ESTILO',
    hint: 'Forma personal de vestir y combinar prendas y accesorios.',
  },
  {
    id: 'mod-m2',
    subject: 'moda',
    difficulty: 'medio',
    word: 'VINTAGE',
    hint: 'Ropa o accesorios auténticos inspirados en décadas pasadas.',
  },
  {
    id: 'mod-m3',
    subject: 'moda',
    difficulty: 'medio',
    word: 'PASARELA',
    hint: 'Corredor elevado por donde desfilan los modelos con nuevas colecciones.',
  },
  {
    id: 'mod-m4',
    subject: 'moda',
    difficulty: 'medio',
    word: 'SASTRE',
    hint: 'Profesional que confecciona prendas elegantes a la medida.',
  },
  {
    id: 'mod-m5',
    subject: 'moda',
    difficulty: 'medio',
    word: 'MEZCLILLA',
    hint: 'Tejido resistente de algodón con el que se hacen los pantalones vaqueros.',
  },
  // Difícil (5)
  {
    id: 'mod-d1',
    subject: 'moda',
    difficulty: 'dificil',
    word: 'ALTA COSTURA',
    hint: 'Creación exclusiva de prendas confeccionadas a mano y a medida.',
  },
  {
    id: 'mod-d2',
    subject: 'moda',
    difficulty: 'dificil',
    word: 'MODA SOSTENIBLE',
    hint: 'Tendencia de ropa hecha cuidando el medio ambiente y materiales.',
  },
  {
    id: 'mod-d3',
    subject: 'moda',
    difficulty: 'dificil',
    word: 'ESTAMPADO FLORAL',
    hint: 'Diseño de tela decorado con dibujos de flores y hojas.',
  },
  {
    id: 'mod-d4',
    subject: 'moda',
    difficulty: 'dificil',
    word: 'ROPA OVERSIZE',
    hint: 'Estilo actual que utiliza prendas amplias y mucho más holgadas.',
  },
  {
    id: 'mod-d5',
    subject: 'moda',
    difficulty: 'dificil',
    word: 'SEMANA DE LA MODA',
    hint: 'Evento anual en ciudades como París o Milán donde debutan colecciones.',
  },

  // ==================== TENDENCIAS (15) ====================
  // Fácil (5)
  {
    id: 'ten-f1',
    subject: 'tendencias',
    difficulty: 'facil',
    word: 'VIRAL',
    hint: 'Contenido o video que se comparte muy rápido en internet.',
  },
  {
    id: 'ten-f2',
    subject: 'tendencias',
    difficulty: 'facil',
    word: 'MEME',
    hint: 'Imagen o chiste gráfico que se vuelve popular en redes sociales.',
  },
  {
    id: 'ten-f3',
    subject: 'tendencias',
    difficulty: 'facil',
    word: 'RETRO',
    hint: 'Estilo actual que imita la estética de los años ochenta o noventa.',
  },
  {
    id: 'ten-f4',
    subject: 'tendencias',
    difficulty: 'facil',
    word: 'ANIME',
    hint: 'Estilo de animación originario de Japón popular en todo el mundo.',
  },
  {
    id: 'ten-f5',
    subject: 'tendencias',
    difficulty: 'facil',
    word: 'GAMER',
    hint: 'Persona aficionada a jugar videojuegos de forma frecuente.',
  },
  // Medio (5)
  {
    id: 'ten-m1',
    subject: 'tendencias',
    difficulty: 'medio',
    word: 'PODCAST',
    hint: 'Programa de audio digital sobre distintos temas para escuchar cuando quieras.',
  },
  {
    id: 'ten-m2',
    subject: 'tendencias',
    difficulty: 'medio',
    word: 'COSPLAY',
    hint: 'Afición de disfrazarse como personajes de cómics, cine o videojuegos.',
  },
  {
    id: 'ten-m3',
    subject: 'tendencias',
    difficulty: 'medio',
    word: 'STREAMING',
    hint: 'Transmisión de música, series o juegos en vivo por internet.',
  },
  {
    id: 'ten-m4',
    subject: 'tendencias',
    difficulty: 'medio',
    word: 'AVATAR',
    hint: 'Imagen o personaje digital que representa a un usuario en línea.',
  },
  {
    id: 'ten-m5',
    subject: 'tendencias',
    difficulty: 'medio',
    word: 'PLAYLIST',
    hint: 'Lista personalizada de canciones favoritas para escuchar en línea.',
  },
  // Difícil (5)
  {
    id: 'ten-d1',
    subject: 'tendencias',
    difficulty: 'dificil',
    word: 'MINIMALISMO',
    hint: 'Estilo de vida y diseño basado en quedarse solo con lo esencial.',
  },
  {
    id: 'ten-d2',
    subject: 'tendencias',
    difficulty: 'dificil',
    word: 'CULTURA POP',
    hint: 'Conjunto de música, cine, moda y fenómenos populares actuales.',
  },
  {
    id: 'ten-d3',
    subject: 'tendencias',
    difficulty: 'dificil',
    word: 'REDES SOCIALES',
    hint: 'Plataformas digitales donde la gente comparte fotos, videos e ideas.',
  },
  {
    id: 'ten-d4',
    subject: 'tendencias',
    difficulty: 'dificil',
    word: 'REALIDAD VIRTUAL',
    hint: 'Tecnología con visores para sumergirse en mundos digitales en tres dimensiones.',
  },
  {
    id: 'ten-d5',
    subject: 'tendencias',
    difficulty: 'dificil',
    word: 'CREADOR DIGITAL',
    hint: 'Persona que produce videos, reseñas o contenido para comunidades en línea.',
  },
];

const ACCENT_MAP: Record<string, string> = {
  Á: 'A',
  É: 'E',
  Í: 'I',
  Ó: 'O',
  Ú: 'U',
  Ü: 'U',
};

/**
 * Normalizes a Spanish character ignoring acute/diaeresis accents
 * while preserving Ñ as distinct from N.
 */
export function normalizeSpanishChar(char: string): string {
  const upper = char.toUpperCase();
  return ACCENT_MAP[upper] ?? upper;
}

export function getUniqueTargetLetters(phrase: string): string[] {
  const letters = new Set<string>();
  for (const ch of phrase) {
    if (ch === ' ') continue;
    const norm = normalizeSpanishChar(ch);
    if (/^[A-ZÑ]$/.test(norm)) {
      letters.add(norm);
    }
  }
  return Array.from(letters);
}

/**
 * Picks a word matching the selected subject filter and the round's progressive difficulty,
 * avoiding recently played IDs when possible.
 */
export function pickWordEntryForRound(
  filter: SubjectFilter,
  round: number,
  excludeIds: string[] = []
): WordEntry {
  const targetDiff = getDifficultyForRound(round);

  const bySubject =
    filter === 'todas'
      ? WORD_BANK
      : WORD_BANK.filter((entry) => entry.subject === filter);

  const byDiff = bySubject.filter((entry) => entry.difficulty === targetDiff);
  const pool = byDiff.length > 0 ? byDiff : bySubject;

  const unseen = pool.filter((entry) => !excludeIds.includes(entry.id));
  const candidates = unseen.length > 0 ? unseen : pool;
  const idx = Math.floor(Math.random() * candidates.length);
  return candidates[idx];
}

export const KEYBOARD_ROWS: string[][] = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', 'Ñ'],
  ['Z', 'X', 'C', 'V', 'B', 'N', 'M'],
];
