
/* ══════════════════════════════════════════════════════════════════════
   BANCO DE PREGUNTAS — agrega o reemplaza preguntas en Q_POOL.
   Las respuestas correctas (answer) nunca se muestran al estudiante.
══════════════════════════════════════════════════════════════════════ */
const Q_POOL = [
  /* 0 */ {
    stem:'¿Cuál de las siguientes biomoléculas está compuesta principalmente de carbono, hidrógeno y oxígeno, es fuente esencial de energía y alimento imprescindible en la dieta diaria?',
    context:'Son biomoléculas compuestas principalmente de carbono, hidrógeno y oxígeno, son fuentes esenciales de energía y son alimentos imprescindibles en la dieta  diaria. ',
    opts:['Las proteínas.','Los carbohidratos.','Las vitaminas.','Las grasas.'],
    answer:'B'
  },
  /* 1 */ {
    stem:'¿En cuál de los siguientes enunciados se establece la diferencia fundamental entre grasa y aceite?',
    context:'Es común emplear los términos grasa y aceite como sinónimos, aunque se refieren a dos productos diferentes debido a la aparente similitud de sus propiedades y composiciones.',
    opts:[
      'La grasa se utiliza en la cocción de alimentos y el aceite se usa de lubricante en la industria.',
      'La grasa es líquida a temperatura ambiente y el aceite es sólido.',
      'La grasa es sólida a temperatura ambiente y el aceite es líquido.',
      'La grasa tiene origen vegetal y el aceite tiene origen mineral.'
    ],
    answer:'C'
  },
  /* 2 */ {
    stem:'¿A qué se debe que los gases ocupan todo el volumen y toman la forma del recipiente que los contiene?',
    context:'Los gases no poseen forma ni volumen definidos, ocupan todo el volumen y toman la forma del recipiente que los contiene; muchos no tienen color ni sabor.',
    opts:[
      'Debido a que sus partículas se mueven lentamente y en todas direcciones.',
      'Debido a que sus partículas se mueven muy lentamente y se atraen entre sí.',
      'Debido a que sus partículas son grandes y ocupan mucho espacio.',
      'Debido a que sus partículas están muy separadas entre sí y no se atraen.'
    ],
    answer:'D'
  },
  /* 3 */ {
    stem:'¿A qué se debe el aumento en la velocidad de caída dentro de una cámara de vacío comparado con al aire libre desde la misma altura?',
    context:'En un laboratorio se está estudiando el movimiento de caída libre de los cuerpos,para ello se deja caer una masa M desde una altura H, al aire libre y luego la  misma masa M se deja caer desde la misma altura H, pero dentro de una cámara  de vacío y notan que la velocidad de caída en la cámara de vacío es mayor que al aire libre. ',
    opts:[
      'A que aumenta la masa y eso produce mayor aceleración.',
      'A que aumenta la altura y eso hace que el desplazamiento sea menor.',
      'A que la fricción del viento frena la masa cuando cae al aire libre.',
      'A que la fricción del viento acelera la masa cuando cae en la cámara de vacío.'
    ],
    answer:'C'
  },
  /* 4 */ {
    stem:'¿Cuál de los siguientes aparatos utilizó Carlos para medir la presión de las muestras del gas?',
    context:'Carlos toma dos muestras de gas helio de 4 gramos cada una, las coloca en balones de hule diferentes y mide la presión de cada una, encontrando que tienen la misma presión.',
    opts:['Espectrómetro.','Termómetro.','Calorímetro.','Manómetro.'],
    answer:'D'
  },
  /* 5 */ {
    stem:'Al cruzar plantas lisas dominantes (LL) con plantas rugosas recesivas (ll), ¿qué proporción de plantas rugosas se obtendrán en la segunda generación (F2)?',
    opts:['Todas lisas.','Todas rugosas.','Tres lisas por cada rugosa.','Tres rugosas por cada lisa.'],
    answer:'C'
  },
  /* 6 */ {
    stem:'¿Cuál es el papel que desempeña la rata en esta cadena alimentaria?',
    img:'Imagenes/ejercicio7.jpg',
    img_caption:'Cadena alimentaria: planta → rata → serpiente → águila',
    opts:['Descomponedor.','Consumidor Primario.','Consumidor secundario.','Productor.'],
    answer:'B'
  },
  /* 7 */ {
    stem:'¿Cuál de las siguientes es la función del floema?',
    img:'Imagenes/ejercicio8.jpg',
    img_caption:'Tejidos vegetales: floema, xilema, parénquimas y tejidos tegumentarios',
    context:'El floema es uno de los tejidos vegetales que forma parte del metabolismo. Los tejidos vegetales tienen funciones que varían desde almacenaje, soporte y metabolismo.',
    opts:[
      'Transportar savia bruta de la raíz hasta las hojas.',
      'Transportar savia elaborada desde las hojas a toda la planta.',
      'Transportar agua desde la raíz hasta el tallo.',
      'Transportar sales minerales desde las hojas hasta la raíz.'
    ],
    answer:'B'
  },
  /* 8 */ {
    stem:'De acuerdo con la imagen de la célula, ¿en qué lugar de la célula está localizado el ADN?',
    img:'Imagenes/ejercicio9.jpg',
    img_caption:'Imagen de una célula animal con el ADN señalado',
    opts:['En el núcleo.','En el citoplasma.','En los orgánulos.','En la membrana.'],
    answer:'A'
  },
  /* 9 */ {
    stem:'¿En cuál de los siguientes enunciados se menciona la variable experimental empleada por Redi?',
    img:'Imagenes/ejercicio1011.jpg',
    context:'Redi tomó dos envases con carne: uno abierto (control) y otro cubierto con gasa (experimental). Después de días, había gusanos solo en el abierto.',
    opts:[
      'Tomar dos piezas idénticas de carne.',
      'Dejar la carne cubierta con gasa durante varios días.',
      'Colocar las piezas de carne en dos envases idénticos.',
      'Impedir el acceso de las moscas cubriendo el envase con la gasa.'
    ],
    answer:'D'
  },
  /* 10 */ {
    stem:'¿En cuál de los siguientes enunciados se describe la hipótesis planteada por Redi?',
    img:'Imagenes/ejercicio1011.jpg',
    context:'Redi observó que las moscas revoloteaban alrededor de la carne fresca y que los gusanos aparecían en la carne sin refrigerar varios días.',
    opts:[
      '¿Por qué aparecen gusanos en la carne descompuesta?',
      'Los gusanos son producidos por las moscas y no por generación espontánea.',
      'Los gusanos aparecen en la carne que no ha sido refrigerada.',
      'Los gusanos en la carne descompuesta son producidos por generación espontánea.'
    ],
    answer:'B'
  },
  /* 11 */ {
    stem:'¿A qué se debe la diferencia en la medición de la corriente al cambiar una batería de 9 V por una de 18 V con la misma resistencia?',
    context:'Un estudiante arma un circuito con 9 V y 2 Ω obteniendo 4.5 A. Al cambiar a 18 V la corriente se duplica.',
    opts:[
      'A que a mayor voltaje circulará mayor corriente.',
      'A que ambas baterías tienen el mismo voltaje.',
      'A menor voltaje circulará mayor corriente.',
      'El valor de la corriente no depende del voltaje.'
    ],
    answer:'A'
  },
  /* 12 */ {
    stem:'¿Cuál de las siguientes opciones es una conclusión correcta a partir de los valores de pH: S1=2, S2=4, S3=12?',
    img:'Imagenes/ejercicio13.jpg',
    context:'En el laboratorio se determinó el pH a tres soluciones: S1 con pH 2, S2 con pH 4 y S3 con pH 12.',
    opts:[
      'La solución S1 es básica.',
      'La solución S3 es ácida.',
      'Las soluciones S2 y S3 son básicas.',
      'Las soluciones S1 y S2 son ácidas.'
    ],
    answer:'D'
  },
  /* 13 */ {
    stem:'¿En qué se basa la importancia de los hidrocarburos aromáticos en la industria química?',
    context:'Los hidrocarburos aromáticos contienen uno o más anillos de benceno. Sus usos incluyen: plásticos, caucho sintético, pinturas, explosivos, pesticidas, detergentes, perfumes y fármacos.',
    opts:[
      'Presentan múltiples aplicaciones.',
      'Están formados por anillos bencénicos.',
      'Presentan reacciones de muchos tipos diferentes.',
      'Se utilizan como catalizadores para reaccionar con otras sustancias.'
    ],
    answer:'A'
  },
  /* 14 */ {
    stem:'¿Cuál de las siguientes sustancias es la más ácida según sus valores de pH?',
    img:'Imagenes/ejercicio15.jpg',
    context:'Leche: pH 6.5 · Café: pH 5.0 · Jugo de limón: pH 2.2 · Jugo de manzana: pH 3.0 · Agua pura: pH 7.0 · Jabón de manos: pH 9.5',
    opts:['Café.','Agua pura.','Jugo de limón.','Jugo de manzana.'],
    answer:'C'
  },
  /* 15 */ {
    stem:'Un paracaidista desciende a rapidez constante de 250 km/h. La fuerza neta es cero. En el diagrama aparece el Peso hacia abajo. ¿Cuál es la fuerza opuesta que falta nombrar?',
    img:'Imagenes/ejercicio16.jpg',
    opts:['La fuerza normal.','La presión.','La fricción.','La fuerza de flotación.'],
    answer:'C'
  },
  /* 16 */ {
    stem:'Si en una célula animal todos los lisosomas se rompieran, ¿qué le sucedería inicialmente?',
    img:'Imagenes/ejercicio17.jpg',
    context:'Los lisosomas son los organelos encargados de digerir, con enzimas, los nutrientes que la célula consume. Por eso se les considera el estómago de la célula.',
    opts:[
      'Perdería toda el agua del citoplasma.',
      'Se degradarían las moléculas en su interior.',
      'No podría realizar la respiración celular.',
      'No se formarían proteínas en su interior.'
    ],
    answer:'B'
  },
  /* 17 */ {
    stem:'¿Cuál de las siguientes tablas es la más apropiada para registrar los datos del experimento sobre el efecto de la temperatura en la densidad del agua y el etanol a 4 temperaturas?',
    context:'En un experimento, un estudiante quiere comparar el efecto de la temperatura en la densidad de dos líquidos: agua y etanol. Para esto realiza medidas de la densidad de cada líquido en 4 temperaturas(0,15,30,60) grados celcius',
    img:'Imagenes/ejercicio18/ejercicio18.jpg',
    // img_opts: true,
    opts:[
      'a',
      'b',
      'c',
      'd',
    ],
    // opts:[
    //   'Tabla con columnas: No., Temperatura (°C), Densidad agua (g/cm³), Densidad etanol (g/cm³).',
    //   'Tabla con columnas: No., Densidad agua (g/cm³), Densidad etanol (g/cm³).',
    //   'Tabla con columnas: No., Temperatura (°C), Densidad etanol (g/cm³).',
    //   'Tabla con filas: No., Temperatura (°C) y Densidad etanol (g/cm³).'
    // ],
    answer:'A'
  },
  /* 18 */ {
    stem:'¿En qué parte del reporte de experimento debería estar la frase: "Cuando un objeto viaja en línea recta y recorre distancias iguales en tiempos iguales, se dice que viaja a velocidad constante"?',
    context:'Un grupo de estudiantes realizó un experimento sobre el movimiento a velocidad constante: el experimento consistió en dejar caer una pelota desde la parte alta de una rampa y medir el tiempo que tardaba en recorrer la parte horizontal de esta, que medía 1 m. Con estos datos calcularon la velocidad de la pelota ',
    img:'Imagenes/ejercicio19.jpg',
    opts:['En los objetivos.','En el diseño experimental.','En los datos experimentales.','En la introducción.'],
    answer:'D'
  },
  /* 19 */ {
    stem:'¿Cuál de las siguientes situaciones se presenta cuando a dos resistencias iguales se les aplican diferentes potenciales eléctricos por separado?',
    context:'La corriente eléctrica es un fenómeno físico causado por el movimiento de cargas eléctricas cuando hay una diferencia de potencial eléctrico entre dos puntos.',
    opts:[
      'En la de mayor diferencia de potencial circulará mayor corriente.',
      'Por ambas resistencias circulará la misma corriente.',
      'En la de menor diferencia de potencial circulará mayor corriente.',
      'El valor de la corriente no dependerá de la diferencia de potencial aplicada.'
    ],
    answer:'A'
  },
  /*20*/ {
    stem:'La cadena trófica localizada en el extermo izquierdo de esta red representa una biodiversidad muy baja. Solo un animal tiene más de dos fuentes directas de alimentación.¿Cuál es?',
    img:'Imagenes/ejercicio21.jpg',
    opts : [
      'El lobo',
      'El conejo',
      'El halcón',
      'La ardilla'
    ],
    answer:'C'
  },
  /*21*/ {
    stem:'Los segmentos de ácidos desoxirribonucleico (ADN) que contienen la información genética para cada una de las caracteristicas expresadas en el fenotipo, ¿cómo se llaman?',
    opts: [
      'Genes',
      'Cromosomas',
      'Ribosomas',
      'Genotipos'
    ],
    answer:'A'
  },
  /*22*/{
    stem:'¿Cómo se llema el espacio de la corteza terrestre donde existe vida?',
    opts: [
      'Biodiversidad',
      'Biotipo',
      'Biocenosis',
      'Biosfera'
    ],
    answer:'D'
  }, 
  /*23*/{
    stem:'¿Cuál de las siguientes se considera una acción desfavorable para la salud?',
    opts: [
      'Consumir grandes cantidades de alimentos',
      'Hacer ejercicio con regularidad',
      'Evitar las sustancias nocivas',
      'Dormir las horas adecuadas'
    ],
    answer:'A'
  }, 
   /*24*/{
    stem:'¿En cuáles partes del sistema digestivo, la absorción es mínima?',
    opts: [
      'Estómgago e intestino',
      'Boca y estómago',
      'Faringe y esófago',
      'Boca e intestino'
    ],
    answer:'C'
  }, 
   /*25*/{
    stem:'Si decimos que una finca tiene mucho humus, nos referimos a una capa',
    opts: [
      'Muy rica en arena y caliche',
      'De materia orgánica que retiene agua',
      'Gruesa y compacta,la más interna del suelo',
      'Superficial, formada por minerales que se reponen en corto tiempo'
    ],
    answer:'B'
  }, 
    /* 26 */ {
    stem:'¿Cuál de las siguientes es la función del xilema?',
    img:'Imagenes/ejercicio8.jpg',
    img_caption:'Tejidos vegetales: floema, xilema, parénquimas y tejidos tegumentarios',
    context:'El xilema es uno de los tejidos vegetales que forma parte del metabolismo. Los tejidos vegetales tienen funciones que varían desde almacenaje, soporte y metabolismo.',
    opts:[
      'Transportar savia elaborada desde las hojas a toda la planta.',
      'Transportar agua desde la raíz hasta el tallo.',
      'Transportar savia bruta de la raíz hasta las hojas.',
      'Transportar sales minerales desde las hojas hasta la raíz.'
    ],
    answer:'C'
  },
   /* 27 */ {
    stem:'Una muestra de un gas ideal de 60 litros se comprime desde 1 atmósfera hasta 4 atmósfera, sin que cambie la temperatura.¿Cuál es el volumen del gas después de la compresión?',
    opts:[
      '60 litros',
      '30 litros',
      '15 litros',
      '4.0 litros'
    ],
    answer:'C'
  },
   /* 28 */ {
    stem:'De acuerdo con la información anterior, si a la solución (O) se le añade 1 mol del  soluto, esa solución',
    img:'Imagenes/ejercicio28.jpg',
    opts:[
      'Presentará una menor alcalinidad que la solución N',
      'Será la de mayor alcalinidad entre las cuatro soluciones',
      'Será la de mayor concentración entre las cuatro soluciones',
      'Presentará una menor alcalinidad que la solución P'
    ],
    answer:'C'
  },
   /* 29 */ {
    stem:'El gas ocupa el volumen del recipiente que lo contiene debido a que sus partículas',
    opts:[
      'Se mueven lentamente y en todas direcciones',
      'Se mueven muy lentamente y se atraen entre sí',
      'Son grandes y ocupan mucho espacio',
      'Están muy separadas entre sí'
    ],
    answer:'D'
  },
  /* 30 */ {
  stem:'En la tabla periódicca,los elementos del grupo VII A (17) terminan su configuración electrónica en',
  opts:[
    '\\( ns^2 \\, np^5 \\)',   // correcta
    '\\( ns^2 \\, np^6 \\)',
    '\\( ns^1 \\, np^5 \\)',
    '\\( ns^2 \\, np^4 \\)'
  ],
  answer:'A'
  
   // observacion aqui Pedro
},
 /* 31 */ {
  stem:'En ausencia de fuerzas, los cuerpos en reposo',
  opts:[
    'comienzan a moverse con velocidad constante.',
    'comienzan a moverse con aceleración constantes.',
    'continúan en reposo.',
    'tienden a moverse en línea recta.'
  ],
  answer:'C'
},
 /* 32 */ {
  stem:'Un automóvil tiene una aceleración de \\( -2 \\, m/s^2 \\)',
  opts:[
   'recorre 2 metros hacia atrás al transcurrir cada segundo.',
   'tiene una velocidad constante de \\( -2 \\, m/s^2 \\).',
   'disminuye su velocidad en \\( 2 \\, m/s \\) al transcurrir cada segundo.',
   'aumenta su velocidad en \\( 2 \\, m/s \\) al transcurrir cada segundo.'
  ],
  answer:'C'
},
 /* 33 */ {
  stem:'A una masa de 5 kg que está sobre una superficie plana horizontal se le aplica una fuerza \\( F \\) de 10 newton. ¿Qué aceleración adquiere si entre la masa y la superficie se desarrolla una fuerza de rozamiento, \\( F_r \\) constante de 2 newtons?',
  img:'Imagenes/ejercicio34.jpg',
  opts:[
   '\\( 2 \\, m/s^2 \\)',
   '\\( 1.6 \\, m/s^2 \\)',
   '\\( 2.4 \\, m/s^2 \\)',
   '\\( 0.5 \\, m/s^2 \\)'
  ],
  answer:'B'
},
 /* 34 */ {
  stem:'Se lanza una pelota verticalmente hacia arriba.Cuando la pelota alcanza su altura máxima, su velocidad es',
  opts:[
  'máxima.',
  'mayor que su aceleración',
  'cero',
  'igual a su aceleración'
  ],
  answer:'C'
},
 /* 35 */ {
  stem:'Un automóvil que parte del reposo acelera uniformemente y alcanza una velocidad de \\( 24 \\, m/s \\). Durante los 8 segundos que le toma alcanzar esta velocidad, el automóvil tiene',
  opts:[
  'velocidad positiva de \\( 3 \\, m/s \\).',
  'velocidad negativa de \\( -3 \\, m/s \\)',
  'aceleración positiva de \\( 3 \\, m/s^2 \\)',
  'aceleración negativa de \\( -3 \\, m/s^2 \\)'
  ],
  answer:'C'
},
 /* 36 */ {
  stem:'La afirmación de que "durante la formación de los gametos, cada alelo de un par se separa del otro miembro para determinar la constitución genética del gameto filial" es una ',
  opts:[
  'ley',
  'teoría',
  'hipótesis',
  'observación'
  ],
  answer:'A'
},
 /* 37 */ {
  stem:'El microscopio es un instrumento óptico que se utiliza para ampliar la imagen de objeto tan pequeño que no se pueden ver a simple vista.¿Qué ha permitido el desarrollo de esta herramienta?',
  opts:[
  'Descubrir las estrellas y los satélites.',
  'Medir grandes distancias y longitudes.',
  'Describir la dirección de los vientos.',
  'Estudiar y descubrir organismos.'
  ],
  answer:'D'
},
 /* 38 */ {
  stem:'Relaciona cada bioelemento (izquierda) con su función en los seres vivos (derecha).',
  img:'Imagenes/ejercicio37.jpg',
  opts:[
  '(1-b)(2-d)(3-e)(4-a)(5-c)',
  '(1-c)(2-d)(3-a)(4-e)(5-b)',
  '(1-b)(2-d)(3-a)(4-e)(5-c)',
  '(1-c)(2-d)(3-e)(4-c)(5-a)'
  ],
  answer:'C'
},
 /* 39 */ {
  stem:'En la siguiente imagen, las partes marcadas corresponden a ',
  img:'Imagenes/ejercicio38.jpg',
  opts:[
  'lisosomas,núcleo y membrana.',
  'ribosomas,membrana y núcleo.',
  'membrana, ribosomas y lisosomas.',
  'pared celular,cloroplasto y núcleo.'
  ],
  answer:'D'
},
 /* 40 */ {
  stem:'¿Cuál de las siguientes afirmaciones es Falsa con relación a los alimentos transgénico?',
  opts:[
  'La contaminación genética es irrevesible e impredecible.',
  'Las variables transgénicas contaminan genéticamente a otras variedades.',
  'Como la polinización no depende de factores naturales, se puede controlar.',
  'Una vez liberados al medio ambiente los transgénicos no se pueden controlar.'
  ],
  answer:'C'
},
 /* 41 */ {
  stem:'En la tabla periódica los elementos están organizados en orden creciente de acuerdo a su ',
  opts:[
  'número de oxidación',
  'numero de neutrones',
  'número atómico.',
  'masa atómica.'
  ],
  answer:'C'
},
 /* 42 */ {
  stem:'¿Cuáles son las funciones químicas que le corresponde a cada uno?',
  img:'Imagenes/ejercicio39.jpg',
  opts:[
  'III (sal),IV(ácido),I(óxido),II(hidróxido)',
  'II(hidróxido),I(sal),III(ácido),IV(óxido)',
  'I(óxido),III(sal),II(hidróxido),IV(ácido)',
  'I(sal),II(ácido),III(óxido), IV(hidróxido)'
  ],
  answer:'D'
},
 /* 43 */ {
  stem:'¿Cuál de la sigueintes medidas se debe utilizar para aumentar la concentración del gas en el líquido? (Observe la imagen)',
  img:'Imagenes/ejercicio40.png',
  opts:[
  'Aumentar la presión.',
  'Aumentar la cantidad de líquido.',
  'Aumentar la temperatura al sistema.',
  'Aumentar la cantidad de gas en la fase gaseosa.'
  ],
  answer:'A'
},
/* 44 */ {
  stem:'Un carrito se mueve en línea recta como se observa en la imagen. Luego recibe un impulso en la misma dirección de su movimiento. ¿Qué ocurre con su cantidad de movimiento?',
  opts:[
  'Disminuye porque el impulso se opone al movimiento.',
  'Permanece constante porque la masa no cambia.',
  'Aumenta porque el impulso actúa en la misma dirección del movimiento.',
  'Se anula porque el impulso detiene el carrito.'
  ],
  answer:'C'
},
/* 45 */ {
  stem:'En un circuito eléctrico, ¿qué ocurre con la corriente si el voltaje aumenta y la resistencia permanece constante?',
  img:'Imagenes/ejercicio45.jpg',
  opts:[
  'La corriente disminuye.',
  'La corriente aumenta.',
  'La corriente se mantiene igual.',
  'La corriente se anula.'
  ],
  answer:'B'
},

/* 46 */ {
  stem:'¿Cuál de las siguientes opciones describe correctamente el voltaje en un circuito eléctrico?',
  img:'Imagenes/ejercicio46.jpg',
  opts:[
  'Es la oposición al paso de la corriente.',
  'Es la cantidad de carga que circula.',
  'Es la diferencia de potencial que impulsa las cargas.',
  'Es la energía almacenada en el circuito.'
  ],
  answer:'C'
},

/* 47 */ {
  stem:'Si la resistencia en un circuito aumenta y el voltaje permanece constante, ¿qué sucede con la corriente?',
  img:'Imagenes/ejercicio47.jpg',
  opts:[
  'Aumenta.',
  'Disminuye.',
  'Permanece constante.',
  'Se vuelve cero inmediatamente.'
  ],
  answer:'B'
},

/* 48 */ {
  stem:'¿Cuál de los siguientes materiales es mejor conductor de la electricidad?',
  img:'Imagenes/ejercicio48.jpg',
  opts:[
  'Plástico.',
  'Madera.',
  'Cobre.',
  'Vidrio.'
  ],
  answer:'C'
},

/* 49 */ {
  stem:'Cuando una corriente eléctrica pasa por un conductor, ¿qué fenómeno se produce a su alrededor?',
  img:'Imagenes/magnetismo1.png',
  opts:[
  'Un campo eléctrico únicamente.',
  'Un campo magnético.',
  'Una disminución de masa.',
  'Un aumento de resistencia.'
  ],
  answer:'B'
},

/* 50 */ {
  stem:'¿Qué sucede con la resistencia de un conductor si su longitud aumenta?',
  img:'Imagenes/ejercicio50.jpg',
  opts:[
  'Disminuye.',
  'Aumenta.',
  'Permanece igual.',
  'Se anula.'
  ],
  answer:'B'
},

/* 51 */ {
  stem:'¿Cuál de las siguientes situaciones genera un campo magnético más intenso?',
  img:'Imagenes/magnetismo2.png',
  opts:[
  'Un cable sin corriente.',
  'Un cable con corriente eléctrica.',
  'Un objeto en reposo.',
  'Un material aislante.'
  ],
  answer:'B'
},

/* 52 */ {
  stem:'Si en un circuito se reduce la resistencia total, ¿qué ocurre con la corriente (manteniendo el voltaje constante)?',
  img:'Imagenes/ejercicio52.jpg',
  opts:[
  'Disminuye.',
  'Aumenta.',
  'Permanece constante.',
  'Se detiene.'
  ],
  answer:'B'
},
/* 53 */ {
  stem:'En la imagen se observan las líneas de campo magnético de un imán. ¿Cuál es la dirección correcta de estas líneas fuera del imán?',
  img:'Imagenes/ejercicio53.jpg',
  opts:[
  'Del polo sur al polo norte.',
  'Del polo norte al polo sur.',
  'De ambos polos hacia el centro.',
  'No tienen dirección definida.'
  ],
  answer:'B'
},

/* 54 */ {
  stem:'¿Qué característica presentan las líneas de campo magnético?',
  img:'Imagenes/ejercicio54.jpg',
  opts:[
  'Se cruzan entre sí.',
  'Son circulares y cerradas.',
  'Empiezan y terminan en el mismo punto sin formar lazos.',
  'No tienen relación con los polos.'
  ],
  answer:'B'
},

/* 55 */ {
  stem:'Si se acercan dos polos norte de imanes, ¿qué ocurre?',
  img:'Imagenes/ejercicio55.jpg',
  opts:[
  'Se atraen.',
  'Se repelen.',
  'Se neutralizan.',
  'No ocurre nada.'
  ],
  answer:'B'
},

/* 56 */ {
  stem:'¿Qué ocurre cuando se acerca un polo norte a un polo sur?',
  img:'Imagenes/ejercicio56.jpg',
  opts:[
  'Se repelen.',
  'Se atraen.',
  'Pierden su magnetismo.',
  'Se vuelven neutros.'
  ],
  answer:'B'
},

/* 57 */ {
  stem:'¿Dónde es más intenso el campo magnético en un imán?',
  img:'Imagenes/ejercicio57.jpg',
  opts:[
  'En el centro del imán.',
  'En los polos del imán.',
  'En toda la superficie por igual.',
  'Fuera del imán únicamente.'
  ],
  answer:'B'
},

/* 58 */ {
  stem:'¿Qué indica una mayor concentración de líneas de campo magnético en una región?',
  img:'Imagenes/ejercicio58.jpg',
  opts:[
  'Menor intensidad del campo.',
  'Mayor intensidad del campo.',
  'Ausencia de campo magnético.',
  'Cambio de dirección del campo.'
  ],
  answer:'B'
},

/* 59 */ {
  stem:'Un conductor recto transporta corriente eléctrica. ¿Cómo son las líneas de campo magnético a su alrededor?',
  opts:[
  'Rectas y paralelas.',
  'Circulares alrededor del conductor.',
  'Radiales hacia afuera.',
  'No se generan líneas de campo.'
  ],
  answer:'B'
},

/* 60 */ {
  stem:'¿Qué sucede con la brújula cuando se coloca cerca de un imán?',
  img:'Imagenes/ejercicio60.jpg',
  opts:[
  'No se ve afectada.',
  'Apunta en dirección opuesta al campo magnético.',
  'Se alinea con el campo magnético.',
  'Gira sin detenerse.'
  ],
  answer:'C'
},
/* 61 */ {
  stem:'En la imagen se muestran dos vectores que parten del mismo punto formando un ángulo. Si se aplica el método del paralelogramo, ¿qué representa la diagonal del paralelogramo?',
  img:'Imagenes/vectores1.png',
  opts:[
  'La resta de los vectores.',
  'La suma de los vectores.',
  'El vector de menor magnitud.',
  'El vector perpendicular.'
  ],
  answer:'B'
},

/* 62 */ {
  stem:'Dos vectores de igual magnitud se suman mediante el método del paralelogramo formando un ángulo de 90°. ¿Cómo es el vector resultante?',
  img:'Imagenes/vectores2.png',
  opts:[
  'Tiene la misma dirección que uno de los vectores.',
  'Es nulo.',
  'Es diagonal y su magnitud es mayor que la de cada vector.',
  'Es perpendicular a ambos vectores pero de menor magnitud.'
  ],
  answer:'C'
},

/* 63 */ {
  stem:'En el método del polígono, los vectores se colocan uno a continuación del otro. ¿Desde dónde hasta dónde se traza el vector resultante?',
  img:'Imagenes/vectores3.png',
  opts:[
  'Desde el final del último vector al inicio del primero.',
  'Desde el inicio del primer vector hasta el final del último.',
  'Entre los puntos medios de los vectores.',
  'Desde cualquier punto arbitrario.'
  ],
  answer:'B'
},

/* 64 */ {
  stem:'Se suman tres vectores mediante el método del polígono formando una figura cerrada. ¿Cuál es el resultado de la suma?',
  img:'Imagenes/vectores4.png',
  opts:[
  'Un vector de gran magnitud.',
  'Un vector perpendicular.',
  'El vector resultante es cero.',
  'Depende del orden de los vectores.'
  ],
  answer:'C'
},
// Matematica
// Prueba 1 de nacionales de matematica 
/* 65 */ {
  stem:'Los siguientes gráficos muestran los porcentajes de medallas de oro ganadas en la realización de distintos juegos olímpicos, para algunos países. Si se comparan los porcentajes de medallas ganadas por los países 1 y 2 en cada realización de los juegos, ¿cuál de las siguientes afirmaciones es verdadera?',
  img:'Imagenes/matematica/p1-c1.png',
 opts:[
  'El porcentaje de medallas ganadas por el País 1 siempre ha sido mayor o igual que el porcentaje de medallas ganadas por el País 2.',
  'El porcentaje de medallas ganadas por el País 1 siempre ha sido mayor que el porcentaje de medallas ganadas por el País 2.',
  'El porcentaje de medallas ganadas por el País 1 siempre ha sido menor que el porcentaje de medallas ganadas por el País 2.',
  'El porcentaje de medallas ganadas por el País 1 siempre ha sido menor o igual que el porcentaje de medallas ganadas por el País 2.'
],
  answer:'A'
},
/* 66 */ {
  stem:'El gráfico presenta los puntajes obtenidos por 6 estudiantes de las Olimpiadas de Matemáticas.¿Cuáles estudiantes obtuvieron calificaciones mayores que ochenta puntos?',
  img:'Imagenes/matematica/p2-c1.png',
 opts:[
 'Juan, José y Laura.',
 'José, Juan y Carlos.',
 'Carmen, José, Carlos y Laura.',
 'José, María, Carlos y Laura.'
],
  answer:'C'
},
/* 67 */ {
  stem:'Pedro está haciendo una fila en un banco y solo hay una cajera atendiendo a los clientes. Pedro observa que en 8 minutos ha atendido a 4 clientes. ¿Cuál es el tiempo promedio que la cajera ha empleado en atender a un cliente?',
  // img:'Imagenes/matematica/p3-c1.jpg',
  opts:[
    '2 minutos.',
    '4 minutos.',
    '8 minutos.',
    '32 minutos.'
  ],
  answer:'A'
},
/* 68 */ {
  stem:'El Parque Nacional Los Tres Ojos es una caverna que tiene tres lagos en su interior. Uno de esos lagos tiene forma de cilindro, de radio 4 m y profundidad de 25 m . Para calcular la capacidad de ese lago se planteó el siguiente procemiento: Paso 1. Elevar al cuadrado el radio del círculo. Paso 2. Multiplicar el resultado anterior por la profundidad del lago. ¿ Cuál es el paso que falta para hallar la capacidad del lago? ',
  // img:'Imagenes/matematica/p3-c1.jpg',
  opts:[
    'Multiplicar por 2 el resultado del paso 2',
    'Multiplicar por \\( \\pi \\) el resultado del paso 2 ',
    'Sumar el área del círculo al resultado del paso 2.',
    'Sumar \\( \\pi \\) al resultado del paso 2.'
  ],
  answer:'B'
},

//Cuaderno 2 , 42 Preguntas 
/* 69 */ {
  stem: 'Teniendo en cuenta que en un polígono regular los ángulos internos tienen la misma medida, ¿cuál de las siguientes listas muestra los polígonos ordenados de menor a mayor según la medida de sus ángulos internos?',
  img:'Imagenes/matematica1/pregunta1.png',
  opts: [
    'Triángulo, cuadrado, pentágono, hexágono.',
    'Hexágono, pentágono, cuadrado, triángulo.',
    'Cuadrado, triángulo, hexágono, pentágono.',
    'Pentágono, hexágono, triángulo, cuadrado.'
  ],
  answer: 'A'
},
 
/* 70 */ {
  stem: 'Se desea construir un teatro que tenga cupo para 110 personas sentadas. Si el teatro tendrá 11 hileras de asientos, ¿cuántas personas se sentarán en la última fila de asientos?',
  img:'Imagenes/matematica1/pregunta2.png',
  opts: [
    '10',
    '15',
    '17',
    '22'
  ],
  answer: 'B'
},
 
/* 71 */ {
  stem: 'En un servicio de transporte el cliente debe pagar $60 por solicitar el servicio y por cada 400 metros que recorra debe pagar $20. Un cliente pidió un servicio y al finalizar el recorrido pagó $160. ¿Cuál procedimiento permite calcular el total de metros recorridos por el cliente durante el servicio?',
  opts: [
    'Al monto pagado restarle $60, esa cantidad multiplicarla por 400 y luego dividirla entre 20.',
    'Al monto pagado restarle $60, esa cantidad dividirla entre 20 y multiplicarla por 400.',
    'Multiplicar los 400 metros por los 20 pesos.',
    'Dividir los 400 metros entre los 20 pesos.'
  ],
  answer: 'A'
},
 
/* 72 */ {
  stem: 'Una compañía de transporte tiene guaguas de diferentes colores y capacidades. En la  tabla se muestra la cantidad de guaguas de cada color y la capacidad de pasajeros por guagua.  ¿De qué color es la guagua con mayor capacidad que tiene la compañía?',
  img:'Imagenes/matematica1/pregunta3.jpg',
  opts: [
    'Azul.',
    'Rojo.',
    'Verde.',
    'Blanco.'
  ],
  answer: 'A',
},

/* 73 */ {
  stem: 'José y Manuel han hecho helados para recaudar fondos y donarlos a una institución que ayuda a los envejecientes.Las cantidades vendidas por sabores están en la primera matriz y los precios en la segunda.¿Cuánto dinero en total recaudaron para la institución?',
  img:'Imagenes/matematica1/pregunta5.png',
  opts: [
    '390 pesos.',
    '290 pesos.',
    '180 pesos.',
    '110 pesos.'
  ],
  answer: 'B'
},
 
/* 74 */ {
  stem: 'La tabla muestra características de un grupo de ballenas. Comparando la masa y longitud de machos y hembras en el grupo, ¿qué relación se puede establecer?',
  img:'Imagenes/matematica1/pregunta6.jpg',
  opts: [
    'A mayor masa del macho, mayor es su longitud.',
    'A mayor masa de la hembra, mayor es su longitud.',
    'Las hembras tienen mayor masa que los machos.',
    'Las hembras tienen mayor longitud que los machos.'
  ],
  answer: 'C'
},
 
/* 75 */ {
  stem: 'Un terreno tiene rocas grises y negras; cada roca gris pesa máximo 400 gramos y cada roca negra pesa máximo 530 gramos. María recogió 12 rocas y siguió esta estrategia: 1) Halló el promedio entre 400 y 530. 2) Multiplicó el promedio por 12. ¿Bajo cuál condición es válida la estrategia?',
  opts: [
    'Que las 12 rocas sean de color negro.',
    'Que haya 6 rocas grises y 6 rocas negras.',
    'Que todas las rocas grises pesen el máximo posible.',
    'Que todas las rocas recogidas tengan el mismo peso.'
  ],
  answer: 'B'
},
 
/* 76 */ {
 stem: 'Carlos calculó los valores de \\(f(x)\\) de la función \\(f(x)=3x+3\\) con los valores de \\(x\\): \\(-1\\), \\(0\\), \\(1\\), \\(2\\), pero cometió un error.\n\n\\(f(-1)=3(-1)+3=-3+3=0\\)\n\n\\(f(0)=3(0)+3=3+3=6\\)\n\n\\(f(1)=3(1)+3=3+3=6\\)\n\n\\(f(2)=3(2)+3=6+3=9\\)\n\n¿Con cuál valor de \\(x\\) se cometió un error y por qué?',
  opts: [
    'Con \\(-1\\), porque al sumar \\(-3+3\\) el resultado es \\(6\\).',
    'Con \\(0\\), porque \\(3\\times0\\) es igual a \\(0\\), no \\(3\\).',
    'Con \\(1\\), porque \\(3+1\\) es igual a \\(4\\), no \\(3\\).',
    'Con \\(2\\), porque \\(2\\times3+3\\) es igual a \\(6\\).'
  ],
  answer: 'B'
},
 
/* 77 */ {
  stem: 'El gráfico muestra la cantidad de productos que exportó una empresa entre el año 1991 y el año 2011 . De acuerdo con el gráfico, desde 1991 hasta el 2007, ¿cuál fue la mayor cantidad de productos exportados en un año?',
  img:'Imagenes/matematica1/pregunta9.png',
  opts: [
    '120',
    '150',
    '230',
    '270'
  ],
  answer: 'C'
},
 
/* 78 */ {
  stem: 'El gráfico muestra un tramo de algunas avenidas principales de una ciudad.Segun el gráfico, ¿cuáles de los siguientes pares de avenidas son paralelas?',
  img:'Imagenes/matematica1/pregunta10.png',
  opts: [
    'Av. 27 de Febrero y Av. José Ortega y Gasset.',
    'Av. John F. Kennedy y Av. Tiradentes.',
    'Av. 27 de Febrero y Av. John F. Kennedy.',
    'Av. Máximo Gómez y Av. John F. Kennedy.'
  ],
  answer: 'C'
},
/* 79 */ {
  stem: 'En una hilera de cinco casas viven Pedro, María, Ana, Sofía y Karina. Sofía vive al lado de Pedro y en la primera casa de izquierda a derecha. María vive al lado de Ana, pero no al lado de Pedro. Si Pedro vive al lado de Ana, ¿quién es vecino inmediato a la izquierda de Karina?',
  opts: [
    'Sofía.',
    'Pedro.',
    'María.',
    'Ana.'
  ],
  answer: 'C'
},
 
/* 80 */ {
  stem: 'La Tabla 1 muestra el costo del plan y la antigüedad de cuatro clientes de internet. La Tabla 2 muestra el salario de los clientes y el número de veces que estos clientes se han atrasado pagando la factura. ¿Cuál de las siguientes tablas muestra el costo del plan y el salario de los clientes que tienen una antiguedad mayor que un año y que hayan tenido al menos un atraso en el pago?',
  img:'Imagenes/matematica1/pregunta12.png',
  opts: [
    'A',
    'B',
    'C',
    'D'
  ],
  answer: 'B'
},
 
/* 81 */ {
  stem: 'La tabla muestra el dinero que ganó un vendedor en los tres primeros días de la semana. El vendedor calculó el promedio de los tres días y obtuvo $1,000. ¿Cuánto debe ganar en el cuarto día para que el promedio de los cuatro días sea $1,100?',
   img:'Imagenes/matematica1/pregunta13.jpg',
  opts: [
    '$1,100',
    '$1,300',
    '$1,400',
    '$1,500'
  ],
  answer: 'C'
},
 
/* 82 */ {
  stem: 'Un estudiante quiere dibujar una figura geométrica en una hoja de papel y luego recortarla para obtener dos triángulos iguales. ¿Cuál de los siguientes procedimientos debe efectuar?',
  opts: [
    'Dibujar y recortar un círculo y luego recortar el círculo por el diámetro.',
    'Dibujar y recortar un cuadrado y luego recortar el cuadrado por una de sus diagonales.',
    'Dibujar y recortar un pentágono y luego recortar el pentágono por la línea que une dos de sus vértices.',
    'Dibujar y recortar un semicírculo y luego recortar el semicírculo por el radio que forma un ángulo recto con el diámetro.'
  ],
  answer: 'B'
},
 
/* 83 */ {
  stem: 'Camilo estaba estudiando el libro de geometría y encontró 4 polígonos regulares . ¿Cuál o cuáles polígonos tienen los ángulos internos menores que 90°?',
   img:'Imagenes/matematica1/pregunta15.png',
  opts: [
    'El pentágono y el hexágono.',
    'El cuadrado y el triángulo.',
    'Solamente el triángulo.',
    'Solamente el cuadrado.'
  ],
  answer: 'C'
},
 
/* 84 */ {
  stem: 'Según el Ministerio de Industria y Comercio, el precio del barril del petróleo y el precio del galón de gasolina están relacionados de tal forma que si el precio del primero disminuye el precio del segundo también lo hace, y si el precio del primero aumenta también lo hace el segundo. Esta relación podría ser:',
  opts: [
    'inversamente proporcional.',
    'directamente proporcional.',
    'constante.',
    'oscilante.'
  ],
  answer: 'B'
},
 
/* 85 */ {
  stem: 'A un número  positivo \\(x\\) se le resta \\( 3\\). El valor obtenido se eleva al cuadrado y, finalmente, el valor obtenido se divide entre \\(2\\). Si el resultado final es igual a \\(8 \\), ¿cuál es el valor de \\( x \\)?',
  opts: [
    '18',
    '11',
    '7',
    '5'
  ],
  answer: 'C'
},
 
/* 86 */ {
  stem: 'La gráfica muestra tarifas de pasajes de ida y vuelta entre distintos pares de ciudades.En algunos casos hay más de una compañia que ofrece transporte entre dos ciudades. ¿Para cuál o cuáles pares de ciudades se puede encontrar una tarifa de \\$360\\?',
  img:'Imagenes/matematica1/pregunta16.png',
  opts: [
    'Azua – Santiago únicamente.',
    'Azua – Santiago y Azua – Santo Domingo únicamente.',
    'Santo Domingo – Azua únicamente.',
    'Santo Domingo – Azua y Santiago – La Romana únicamente.'
  ],
  answer: 'A'
},
 
/* 87 */ {
  stem: 'La tabla muestra, para 4 animales de una misma especie, la cantidad de crías y la edad: P (5 crías, 8 años), Q (10 crías, 6 años), R (15 crías, 4 años), S (20 crías, 2 años). De acuerdo con la información de la tabla, ¿cuál de las siguientes afirmaciones es verdadera?',
  img:'Imagenes/matematica1/pregunta19.jpg',
  opts: [
    'Entre menor es la edad del animal, menor es la cantidad de crías.',
    'La cantidad de crías siempre es mayor que la edad del animal.',
    'Entre menor es la edad del animal, mayor es la cantidad de crías.',
    'La cantidad de crías siempre es menor que la edad del animal.'
  ],
  answer: 'C'
},
 
/* 88 */ {
  stem: 'Diana y Marcela comparten un apartamento en alquiler. De los costos del apartamento, Diana debe pagar el triple que Marcela. En el último mes los costos fueron de $30,000, por lo tanto Marcela debe pagar $10,000. ¿Es verdadero que Marcela debe pagar esta cantidad?',
  opts: [
    'Sí, porque la tercera parte de los costos corresponde a $10,000.',
    'Sí, porque la parte que paga Diana es superior a la que paga Marcela.',
    'No, porque Diana pagaría menos del triple de lo que paga Marcela.',
    'No, porque Diana pagaría más del triple de lo que paga Marcela.'
  ],
  answer: 'A'
},
 
/* 89 */ {
  stem: 'Una compañía va a lanzar un videojuego en línea y realizó un estudio para determinar qué servicio utiliza la población para jugar. El gráfico muestra: Redes sociales (7,060), Página en línea para jugar (4,130), Juegos pregrabados (2,660). ¿Cuál de las siguientes tablas representa los resultados del estudio?',
  img:'Imagenes/matematica1/pregunta21.jpg',
  opts: [
    'Tabla A',
    'Tabla B',
    'Tabla C',
    'Tabla D'
  ],
  answer: 'A'
},
 
/* 90 */ {
  stem: 'Una cooperativa hace préstamos a sus socios. La tabla muestra información de cuatro de ellos. Según la tabla, ¿cuál socio le debe menos dinero a la cooperativa?',
  img:'Imagenes/matematica1/pregunta22.jpg',
  opts: [
    'El socio 1.',
    'El socio 2.',
    'El socio 3.',
    'El socio 4.'
  ],
  answer: 'B'
},
 
/* 91 */ {
  stem: 'En una actividad se realizará la rifa de un electrodoméstico.La tabla muestra el conteo de los presentes en la actividad.Según la tabla, ¿quiénes tienen mayor probabilidad de ganar el electrodoméstico?',
  img:'Imagenes/matematica1/pregunta23.jpg',
  opts: [
    'Los hombres mayores de 18 años.',
    'Las mujeres menores de 18 años.',
    'Los hombres menores de 18 años.',
    'Las mujeres mayores de 18 años.'
  ],
  answer: 'A'
},
 
/* 92 */ {
  stem: 'Los gráficos muestran la temperatura promedio de una ciudad y el dinero gastado en energía eléctrica en períodos trimestrales. Con base en la información de los gráficos, ¿cuál de las siguientes afirmaciones es verdadera sobre la temperatura y el dinero gastado en esta ciudad?',
  img:'Imagenes/matematica1/pregunta24.png',
  opts: [
    'A menor temperatura mayor es el dinero gastado en energía eléctrica.',
    'A mayor temperatura mayor es el dinero gastado en energía eléctrica.',
    'El consumo de energía es independiente de la temperatura.',
    'El consumo de energía es constante sin importar la temperatura.'
  ],
  answer: 'B'
},
 
/* 93 */ {
  stem: 'María quiere saber la altura de un gran árbol de navidad colocado en un parque. Realiza el siguiente proceso: Paso 1: Mide la longitud L de la circunferencia de la base para determinar su radio (r = L / 2π). Paso 2: Mide el ángulo de elevación θ que forma el radio con el lado inclinado hasta la parte más alta. ¿Cuál paso se debe realizar para determinar la altura?',
  img:'Imagenes/matematica1/pregunta25.png',
  opts: [
    'Multiplicar \\(r\\) por \\(arccos θ\\).',
    'Multiplicar \\(r\\) por \\(tan θ\\).',
    'Dividir \\(r\\) entre \\(cos θ\\).',
    'Dividir \\(r\\) entre \\(arctan θ\\).'
  ],
  answer: 'B'
},
 
/* 94 */ {
  stem: 'En un estudio se preguntó a varios jóvenes por el tiempo de permanencia en diferentes redes sociales. Los tiempos promedio de uso de cada red se muestran en la tabla.  ¿A cuál red le dedican menos tiempo promedio los jóvenes del estudio?',
   img:'Imagenes/matematica1/pregunta26.jpg',
  opts: [
    'Red P',
    'Red Q',
    'Red R',
    'Red S'
  ],
  answer: 'C'
},
 
/* 95 */ {
  stem: 'El gráfico de barras horizontales detalla las ventas de electrodomésticos durante un fin de semana en una tienda (escala 0–800): Televisores (~450), Neveras (~100), Abanicos (~700), Lavadoras (~250). ¿Cuál de las siguientes tablas muestra la misma información que el gráfico?',
  img:'Imagenes/matematica1/pregunta27.png',
  opts: [
    'Lavadoras: 450 / Abanicos: 450 / Neveras: 450 / Televisores: 450.',
    'Lavadoras: 450 / Abanicos: 100 / Neveras: 700 / Televisores: 250.',
    'Televisores: 100 / Neveras: 250 / Abanicos: 450 / Lavadoras: 700.',
    'Televisores: 450 / Neveras: 100 / Abanicos: 700 / Lavadoras: 250.'
  ],
  answer: 'D'
},
 
/* 96 */ {
  stem: 'Luisa tiene el compromiso de trabajar 40 horas en la semana (de lunes a viernes). Su supervisor lleva un control de horas trabajadas por días en la semana:. ¿Cuántas horas tiene que trabajar el viernes para cumplir con su compromiso?',
  img:'Imagenes/matematica1/pregunta28.jpg',
  opts: [
    '40',
    '13',
    '8',
    '7'
  ],
  answer: 'B'
},
 
/* 97 */ {
  stem: 'Un biólogo marino estudia 4 ballenas jorobadas. La tabla muestra algunas características de las ballenas del grupo.. De acuerdo con la tabla, ¿cuál de las siguientes afirmaciones es verdadera?',
   img:'Imagenes/matematica1/pregunta29.jpg',
  opts: [
    'La ballena con el menor peso es macho.',
    'La ballena con el mayor peso es macho.',
    'La ballena con la menor longitud es hembra.',
    'La ballena con la mayor longitud es hembra.'
  ],
  answer: 'A'
},
 
/* 98 */ {
  stem: 'En una competencia de natación debe completarse un circuito triangular en dos etapas. La etapa arrecife es el camino recto del punto P al punto Q; la etapa bahía va de P a R y luego de R a Q. La competencia exige comenzar por la etapa más larga, y un participante decide comenzar por la etapa arrecife. ¿Es correcta su elección?',
  img:'Imagenes/matematica1/pregunta30.png',
  opts: [
    'Sí, porque la etapa arrecife corresponde al lado más largo del triángulo.',
    'No, porque los catetos del triángulo forman parte de la etapa bahía.',
    'Sí, porque el lado del triángulo que corresponde con la etapa arrecife es igual a la suma de los otros dos catetos.',
    'No, porque la etapa bahía equivale a la suma de dos lados de un triángulo, que es mayor que el lado restante.'
  ],
  answer: 'D'
},
 
/* 99 */ {
  stem: 'Para rotular los automóviles una compañía usa los números de la secuencia 5, 9, 13, 17, … Un empleado dice que para el décimo auto el número del rótulo se obtiene como sigue: 1) Determinar la diferencia entre dos números consecutivos cualquiera de la secuencia. 2) Multiplicar por 9 el resultado que se obtuvo en la diferencia. 3) Sumar el primer término de la secuencia al resultado anterior. Con el procedimiento planteado por el empleado, ¿puede encontrarse el número del rótulo del décimo auto?',
  opts: [
    'Sí, porque la secuencia de números siempre va aumentando.',
    'Sí, porque la sucesión se genera sumando una cantidad constante al término anterior.',
    'No, porque en una sucesión no debe hallarse la diferencia entre dos de sus términos.',
    'No, porque la suma debe hacerse antes de la multiplicación.'
  ],
  answer: 'B'
},
 
/* 100 */ {
  stem: 'En un terreno cuadrado se quieren sembrar \\(2 × 25 × 25\\)  semillas. Para lograr esto , un agricultor propone el siguiente procedimiento pero le falta un paso.Observe la tabla de los procesos.¿Cuál debe ser el Paso 2 que completa el procedimiento?',
  img:'Imagenes/matematica1/pregunta32.jpg',
  opts: [
    'Dividir en 4 secciones cada cuadrado.',
    'Sembrar 23 semillas en cada sección.',
    'Dividir cada cuadrado en 25 secciones.',
    'Sembrar 50 semillas en cada cuadrado.'
  ],
  answer: 'C'
}, 
/* 101 */ {
  stem: 'Juan repartió $120,000 entre sus cuatro hijos proporcionalmente a sus edad que tienen, de la forma siguiente (Ver las tablas). Felipe decide repartir $225,000 a sus cuatro hijos de la misma forma que lo hizo Juan.(Ver las tablas) ¿Cuánto dinero recibiría Marco?',
  img:'Imagenes/matematica1/pregunta33.jpg',
  opts: [
    '$15,000',
    '$20,000',
    '$30,000',
    '$45,000'
  ],
  answer: 'D'
},
 
/* 102 */ {
  stem: 'Para numerar un conjunto de piezas se generó la siguiente secuencia: \\(3, 10, 31, 94, 283, …\\) ¿Cuál es la regla de formación de la secuencia?',
  opts: [
    'Multiplicar por 3 el número anterior y sumar 1.',
    'Multiplicar por 4 el número anterior y restar 2.',
    'Sumar 7 al número anterior.',
    'Restar 7 al número anterior.'
  ],
  answer: 'A'
},
 
/* 103 */ {
  stem: 'El siguiente diagrama de árbol muestra la distribución de tortas vendidas por una pastelería: Fresa sin cubierta (20%), Fresa con cubierta (10%), Mora sin cubierta (40%), Vainilla con cubierta (30%). ¿Cuál de las siguientes tablas muestra correctamente la información del diagrama de árbol?',
   img:'Imagenes/matematica1/pregunta35.jpg',
  opts: [
  'A',
  'B',
  'C',
  'D'
  ],
  answer: 'B'
},
 
/* 104 */ {
  stem: 'Carla sugirió que para celebrar la graduación, cada estudiante de su curso ahorrara $30 diarios. Para calcular la cantidad de dinero ahorrado se utiliza la fórmula \\(F(n) = 30n\\), donde n representa el número de días que ha ahorrado el estudiante. ¿Por qué es correcta la fórmula utilizada?',
  opts: [
    'Porque durante n meses se suma $30 de cada estudiante.',
    'Porque cada día se suma la misma cantidad de $30 y se hace durante n días.',
    'Porque se tiene en cuenta los 30 días del mes y así se sabe el total del ahorro.',
    'Porque se debe dividir entre 30 para hallar la cantidad total ahorrada por cada estudiante.'
  ],
  answer: 'B'
},
 
/* 105*/ {
  stem: 'Hay dos cajas con las siguientes dimensiones: Ver la tabla. ¿Cuál es la diferencia entre los volúmenes de las cajas, en decímetros cúbicos?',
   img:'Imagenes/matematica1/pregunta37.jpg',
  opts: [
    '16',
    '19',
    '40',
    '56'
  ],
  answer: 'C'
},
 
/* 106 */ {
  stem: 'Para calcular el dinero total M al invertir una cantidad inicial C, a una tasa de interés fija del 5% durante un tiempo t, se utiliza la fórmula \\( M = C(1.05)^t \\). ¿Con cuál de las siguientes opciones se puede calcular el tiempo necesario para que la cantidad final sea igual al triple de la cantidad inicial?',
  opts: [
    '\\( t = \\log\\left(\\dfrac{3}{1.05}\\right) \\)',
    '\\( t = \\dfrac{\\log(3)}{\\log(1.05)} \\)',
    '\\( t = \\dfrac{\\log(3)}{1.05} \\)',
    '\\( t = \\dfrac{3}{\\log(1.05)} \\)'
  ],
  answer: 'B'
},
 
/* 107 */ {
  stem: 'Una pintura hecha sobre una tela cuadrada de 80 cm de lado se pega sobre una tabla de madera, dejando un marco de 10 cm de ancho alrededor de la pintura,como se muestra en la figura. ¿Es correcta esta solución?',
  img:'Imagenes/matematica1/pregunta39.png',
  opts: [
    'No, porque está suponiendo que los dos lados de la tabla miden lo mismo.',
    'Sí, porque al área de la tabla le sumó el área de la pintura.',
    'No, porque hace falta restarle el área que ocupa la pintura.',
    'Sí, porque está contemplando la medida completa del lado de la tabla.'
  ],
  answer: 'D'
},
 
/* 108 */ {
  stem: 'Cierta especie de árbol crece 2 cm cada 6 meses. ¿Cuál de las siguientes expresiones permite calcular la altura del árbol en un tiempo t determinado en meses?',
  opts: [
    '\\( t^3 \\)',
    '\\( \\dfrac{t}{3} \\)',
    '\\( t + 6 \\)',
    '\\( t - 6 \\)'
  ],
  answer: 'B'
},
 
/* 109 */ {
  stem: 'Se busca numerar un dado de seis caras en el que la probabilidad de sacar un número mayor que 4 sea de 2/3. ¿Cuál de los siguientes dados cumple con estas condiciones?',
  opts: [
    'Un dado marcado así: 1, 1, 1, 1, 5, 6.',
    'Un dado marcado así: 1, 4, 4, 5, 5, 6.',
    'Un dado marcado así: 1, 1, 5, 5, 6, 6.',
    'Un dado marcado así: 1, 5, 5, 6, 6, 6.'
  ],
  answer: 'C'
},
 
/* 110 */ {
  stem: 'La tabla muestra los ingresos que ha tenido una tienda en los últimos tres meses por la venta de un producto.. ¿Cuál es la mediana de ingresos de la tienda en los tres meses?',
  img:'Imagenes/matematica1/pregunta42.jpg',
  opts: [
    '$2,000',
    '$3,000',
    '$6,000',
    '$11,000'
  ],
  answer: 'A'
},

/*111*/ {
    stem: 'La tabla muestra los pesos de algunos mamíferos en un zoológico: ¿Cuál de los siguientes gráficos representa correctamente la información de la tabla?',
    img:'Imagenes/matematica/pregunta4.jpg',
    opts: [
      'A',
      'B',
      'C',
      'D'
    ],
    answer: 'A'
  },
/*112*/ {
    stem: 'El cuadrilátero QRTS tiene un área de \\(12 cm^2\\) y el triángulo PST tiene un área de \\(8 cm^2\\).',
    img:'Imagenes/matematica/pregunta5.png',
    opts: [
      '\\( 13 cm^2\\)',
      '\\( 11 cm^2\\)',
      '\\( 5 cm^2\\)',
      '\\( 4 cm^2\\)'
    ],
    answer: 'C'
  },
/*113*/ {
    stem: 'Al resolver la ecuaión\( x^2-1=17 \\) una persona realiza los siguientes pasos, pero comete un error. ¿En cuál paso cometió el error la persona?',
    img:'Imagenes/matematica/pregunta7.jpg',
    opts: [
      'En el paso 1, porque se mantuvo el mismo signo de 1 en el lado derecho.',
      'En el paso 2, porque se debió obtener un número negativo en la resta.',
      'El paso 3 , porque se debe dividir entre 2 pasa sacar la raíz cuadrada.',
      'En el paso 4,porque se toma la raíz cuadrada positiva y también la negativa.'
    ],
    answer: 'A'
  },
/*114*/ {
    stem: 'María y José están conversando sobre el dinero que tienen y alguien menciona que:"María tiene el doble del dinero que tiene José".¿Cuál de las siguientes tablas representa correctamente tres posibles cantidades de dinero de cada uno?',
    img:'Imagenes/matematica/pregunta32.png',
    opts: [
      'Tabla A',
      'Tabla B',
      'Tabla C',
      'Tabla D',
    ],
    answer: 'C'
  },
/*115*/ {
    stem: 'Se preguntó a todos los estudiantes de un salón, a cuántos conciertos asistieron el año pasado. La mediana de estos datos fue 2.5 conciertos. Para saber cuántos estudiantes se encuentraron, un profesor planteó dos de tres pasos de una estrategia: Paso 1 : Ordenar los datos de menor a mayor, Paso 2: Contar cuántos estudiantes asistieron a 2 o menos conciertos del año pasado. ¿Cuál de las siguientes opciones completa la estrategia del profesor?',
    // img:'Imagenes/matematica/pregunta32.png',
    opts: [
      'Sumar 2 al valor obtenido en el Paso 2.',
      'Sumar 3 al valor obtenido en el Paso2.',
      'Multiplicar por 2 el valor que se obtuvo en el Paso 2.',
      'Multiplicar por 3 el valor que se obtuvo en el Paso 2.',
    ],
    answer: 'C'
  },
/*116*/ {
    stem: 'Una habitación tieen un piso rectangular con medidas largo igual a \\(x +y \\) y ancho igual a \\(x-2y \\). Para calcular el área del piso, una persona realizó el siguiente procedimiento que se muestra en la tabla.¿Cuál de los pasos hechos por la persona es erróneo y por qué?',
    img:'Imagenes/matematica/pregunta34.jpg',
    opts: [
      'En el paso 1 , porque el área se calcula con \\(A=(x+y)+(x-2y)\\)',
      'El paso 2, porque el producto debe plantearse como \\(A=x(x-2y)\\)',
      'El paso 3, porque el desarrollo debe ser \\(A=x^2+xy \\)',
      'El paso 4, porque al sumar el resultado debe ser \\(A=x^2-xy-2y^2 \\).',
    ],
    answer: 'D'
  },
/*117*/ {
    stem: 'El gráfico representa los principaes problemas en el uso de las redes sociales por los estudiantes de un centro educativo en la República Dominicana.De acuerdo con el gráfico, los dos principales problemas en el uso de las redes sociales son:',
    img:'Imagenes/matematica/pregunta35.png',
    opts: [
     'Información falsa y la exposición de información privada y abuso de confianza.',
     'Poca sinceridad en la comunidad e información falsa.',
     'Insultos, ofensas y burlas, e información falsa.',
    'Insultos, ofensas y burlas , y otros.'
    ],
    answer: 'C'
  },
/*118*/ {
    "stem": "Juan creó un color, mezclando 3 latas de pintura roja y 1 lata de pintura azul para pintar su habitación. Años después Juan quiso pintar toda su casa con exactamente el mismo color creado y para esto, decidió mezclar 9 latas de pintura roja y 6 latas de pintura azul. ¿Por qué la solución de Juan es incorrecta?",
    "img": "",
    "opts": [
        "Porque la cantidad de latas de pintura no suma lo mismo en las dos mezclas.",
        "Porque si a la cantidad de pintura roja le añadió 6 latas, debió hacer lo mismo con las latas azules.",
        "Porque la segunda mezcla debería tener una cantidad de latas que sea múltiplo de 4.",
        "Porque la proporción de las pinturas de la segunda mezcla no es la misma que la de la primera mezcla."
    ],
    "answer": "D"
},
/*119*/ {
    "stem": "En un libro de matemáticas Clara y Gloria encontraron el siguiente ejercicio que se muestra en la imagen .¿Cuál o cuáles de los procedimientos solucionan la ecuación?",
    'img':'Imagenes/matematica/pregunta37.png',
    "opts": [
      'Solamente el de Gloria,porque el resultado de Clara es un fraccionario.',
      'Solamente el de Clara porque Gloria no utilizó las propiedades de los logarítmos.',
      'Los dos ,porque aplicaron correctamente las propiedades de los logarítmos y exponentes.',
      'Ninguno, porque para solucionar la ecuación solo debe hacerse uso de las operaciones elementales.',
    ],
    "answer": "A"
},
/*120*/ {
    "stem": "El gráfico representa la función \\(f(x)=3x^2-5\\) en el intervalo \\([0,2]\\). ¿Cuál de las siguientes afirmaciones es verdadera sobre las pendientes de las tangentes a la función en ese intervalo?",
    'img':'Imagenes/matematica/pregunta38.png',
    "opts": [
      'Van disminuyendo a medida que aumenta el valor de \\(x\\).',
      'Cambian de signo cuando la función costa al eje \\(x\\.',
      'Son siempre valores positivos.',
      'Son siempre valores negativos.',
    ],
    "answer": "B"
},

/*121*/{
    "stem": "El señor Fernández pagó un monto de $6,480 por un préstamo de $6,000 con una tasa del 4% de interés simple anual. ¿Por cuánto tiempo tomó el señor Fernández el préstamo?",
    "img": "",
    "opts": [
        "Un año.",
        "Dos años.",
        "Medio año.",
        "Cuatro años."
    ],
    "answer": "B"
},
/*122*/{
    "stem": "Un ingeniero quiere utilizar una función \\(f(x)\\) para describir la posición de una partícula.La gráfica debe cumplir con tres características que muestra la tabla. ¿Por qué NO es posible realizar una gráfica que cumpla con las tres características?",
    'img':'Imagenes/matematica/pregunta40.jpg',
    "opts": [
        "La función \\(f(x)=ax^2-5x\\). solo tiene un punto de corte con el eje \\(x \\)",
        "Una función cuadrática no puede cortar al eje \\(x\\) en tres puntos diferentes.",
        "Una función creciente a partir de \\( x=1\\), no puede ser igual a \\(0\\) en el punto \\(x=1\\).",
        "La función \\(f(x)=ax^2-5x\\) siempre es decreciente para valores mayores que \\(x=1\\)."
    ],
    "answer": "B"
},
/*123*/{
    "stem": "Para hallar los valores de \\( x \\) en la ecuación \\( 2x^2 + 1 = 3 \\), un estudiante escribió en su cuaderno el procedimiento que realizó, pero le faltó copiar el paso 2.\n\n**Paso 1.** Sumar \\(-1\\) en ambos lados de la ecuación.\n\n**Paso 2.**\n\n**Paso 3.** Calcular la raíz cuadrada a ambos lados de la ecuación.\n\nSi el estudiante encontró los valores correctos de \\( x \\), ¿cuál de las siguientes operaciones completa el procedimiento?",
    "img": "",
    "opts": [
        "Restar 2 a ambos lados de la ecuación.",
        "Sumar 2 al lado derecho de la ecuación.",
        "Dividir entre 2 a ambos lados de la ecuación.",
        "Multiplicar por 2 el lado derecho de la ecuación."
    ],
    "answer": "C"
},
/*124*/{
    "stem": "José vendió teléfonos celulares durante la semana pasada, al final de cada día registró la cantidad de unidades vendidas.",
    'img':'Imagenes/matematica/pregunta42.png',
    "opts": [
        "90.",
        "70.",
        "60.",
        "50."
    ],
    "answer": "B"
},
/*125*/{
    "stem": "La gráfica muestra la velocidad en función del tiempo de un auto que parte del reposo y alcanza una velocidad de \\(2 m/s\\) en los primeros 10 segundos. La distancia recorrida se determina al hallar el área bajo la curva.\n\n¿Cuál de los siguientes procedimientos permite calcular la distancia recorrida por el auto en los primeros 10 segundos?",
    "img": "Imagenes/matematica1/pregunta37.png",
    "opts": [
        "Se divide 2 entre 10.",
        "Se multiplica 2 por 10.",
        "Se multiplica 2 por 10 y el resultado se divide entre 2.",
        "Se elevan al cuadrado 10 y 2 y se suman los resultados."
    ],
    "answer": "C"
},
/*126*/{
    "stem": "La solución de un sistema de ecuaciones está dada a través del punto que se indica en el siguiente plano",
    "img": "Imagenes/matematica1/pregunta38.png",
    "opts": [
        "Sistema A",
        "Sistema B",
        "Sistema C",
        "Sistema D"
    ],
    "answer": "C"
},

/*127*/{
    "stem": "En un recipiente hay 10 bacterias, y cada una de ellas se duplica cada 7 minutos. Para calcular el tiempo que se necesita para que en el recipiente haya 10,240 bacterias se utiliza el siguiente procedimiento, pero está incompleto:\n\nPaso 1. Plantear \\( 10 \\times t^2 = 10,240 \\)\n\nPaso 2. Simplificar \\( t^2 = 1,024 \\)\n\nPaso 3. \n\nPaso 4. Multiplicar el resultado anterior por 7 minutos.\n\n¿Cuál de los siguientes debe ser el paso 3?",
    // "img": "Imagenes/matematica/pregunta40.png",
    "opts": [
        "Obtener \\( t = \\sqrt{1,024} \\)",
        "Obtener \\( t = \\sqrt{1,024} \\)",
        "Obtener \\( t = (\\log 2)(\\log 1,024) \\)",
        "Obtener \\( t = (\\log 1,024)(\\log 2) \\)"
    ],
    "answer": "A"
},

/*128*/{
    "stem": "En un parque se quiere colocar un gran globo terraqueo con un volumen \\( \\frac{4}{3} \\pi r^3 \\). El globo debe transportarse desde otra ciudad y solo se dispone de un contenedor cuya anchura, altura y profundidad se muestran en la figura.\n\nDadas las condiciones anteriores, ¿es posible transportar el globo terraqueo en el contenedor?",
    "img": "Imagenes/matematica1/pregunta40.png",
    "opts": [
        "No, porque el diámetro del globo es mayor que el ancho del contenedor.",
        "Sí, porque las dimensiones del contenedor son mayores que el diámetro del globo.",
        "No, porque el diámetro del globo es igual que el ancho del contenedor.",
        "Sí, porque la anchura del contenedor es menor que el diámetro del globo."
    ],
    "answer": "B"
},

/*129*/{
    "stem": "Marcela quiere ahorrar dinero en un banco que le ofrece una tasa de interés del 10%, que se capitaliza anualmente y cuyo monto M se obtiene con la fórmula\n\n\\( M = C (1,10)^t \\)\n\n¿Cuál es el capital mínimo C que debe ahorrar para que al cabo de 2 años tenga un monto de $1,000?",
    "img": "Imagenes/matematica/pregunta41.png",
    "opts": [
        "$980",
        "$909",
        "$827",
        "$800"
    ],
    "answer": "C"
},

/*130*/{
    "stem": "La figura muestra un cuadrado circunscrito en una circunferencia de radio 1.Observar la imagen",
    "img": "Imagenes/matematica1/pregunta42.png",
    "opts": [
        "A",
        "B",
        "C",
        "D"
    ],
    "answer": "A"
},

//Pregunta cuaderno 3

/*131*/{
    "stem": "En un estudio sobre las edades de un grupo de personas los resultados se presetanron así: el gráfico de barras muestra las frecuencias de las edades del grupo y el gráfico debajo muestra los datos agrupados.",
    "img": "Imagenes/matematica2/pregunta37.png",
    "opts": [
        "A",
        "B",
        "C",
        "D"
    ],
    "answer": "B"
},

/*132*/{
    "stem": "En un estudio sobre las edades de un grupo de personas los resultados se presetanron así: el gráfico de barras muestra las frecuencias de las edades del grupo y el gráfico debajo muestra los datos agrupados.",
    "img": "Imagenes/matematica2/pregunta38.png",
    "opts": [
        "Estrategia 1",
        "Estrategia 2",
        "Estrategia 3",
        "Estrategia 4"
    ],
    "answer": "A"
},

/*133*/{
    "stem": "El desempeño de un vendedor puerta a puerta se mide con un índice de productividad. Para calcular este índice se utiliza el siguiente procedimiento:\n\n**Paso 1.** Dividir el número de ventas entre el número de casas que visitó.\n\n**Paso 2.** Restar 10 al número de ventas.\n\n**Paso 3.** Multiplicar los resultados de los pasos 1 y 2.\n\n¿Cuál es el índice de productividad de un vendedor que logró hacer 20 ventas si visitó 50 casas?",
    "img": "Imagenes/matematica/pregunta39.png",
    "opts": [
        "40",
        "25",
        "8",
        "4"
    ],
    "answer": "D"
},

/*134*/{
    "stem": "Delio representó en un sistema de coordenadas un conjunto de puntos y obtuvo la siguiente gráfica. ¿Cuál de las siguientes proposiciones sobre los puntos graficados es verdadera?",
    "img": "Imagenes/matematica2/pregunta40.png",
    "opts": [
        "Todos los puntos tienen coordenadas \\(x\\) positiva.",
        "Todos los puntos tienen coordenada \\(y\\) positiva.",
        "Solo la mitad de sus coordenadas \\(y\\) son positivas.",
        "Solo un tercio de sus coordenadas \\(x\\) son positivas."
    ],
    "answer": "B"
},

/*135*/{
    "stem": "Una empresa de alquiler de automóviles lanza una oferta dirigida a personas que desean viajar en verano. La empresa cobra una cuota fija de $1,500 por día más $2.50 por cada kilómetro recorrido.",
    // "img": "Imagenes/matematica2/pregunta40.png",
    "opts": [
        "\\(y=2.50 x + 1,500 \\)",
        "\\(y=1,500 x + 2.50 \\)",
        "\\(y=2.50 x - 1,500 \\)",
        "\\(y=1,500 x - 2.50 \\)"
    ],
    "answer": "A"
},

/*136*/{
    "stem": "En el siguiente recuadro se presentan los pasos seguidos al resolver la ecuación \\( 2x^2 - 16 = 0 \\). En el mismo se ha cometido un error\n\n| Paso 1. \\( 2x^2 = 16 \\) |\n| Paso 2. \\( x^2 = 8 \\) |\n| Paso 3. \\( x = \\sqrt[2]{8} \\) |\n| Paso 4. \\( x = 64 \\) |\n\n¿En cuál paso se cometió el error?",
    "img": "Imagenes/matematica2/pregunta42.jpg",
    "opts": [
        "En el paso 1, porque se usa la ley de los signos y el 16 debe estar negativo.",
        "En el paso 2, porque en vez de dividir entre 2 se debe multiplicar por 2 y dar 32.",
        "En el paso 3, porque al aplicar la propiedad de radicación debe quedar \\( \\sqrt[8]{8} \\).",
        "En el paso 4, porque \\( 8^2 \\) es igual a 16."
    ],
    "answer": "C"
}

];

/* ══════════════════════════════════════════════════════════════════════
   PRUEBAS — cada una referencia índices de Q_POOL en 'qs'.
   Para agregar una nueva prueba: copia un objeto y edita id, name,
   nivel, desc, y qs:[indices...].
   Para sustituir preguntas: edita directamente Q_POOL arriba.
══════════════════════════════════════════════════════════════════════ */
const PRUEBAS = [
  // {
  //   id:'practica-4to-a',
  //   name:'Lengua Española',
  //   nivel:'6to Secundaria',
  //   desc:'Pruebas Nacionales — 42 preguntas',
  //   qs:[0,1,5,6,7,8,11,12,13,16]
  //   // ← Reemplaza estos índices con preguntas de 4to cuando las tengas
  // },
  // {
  //   id:'practica-4to-b',
  //   name:'Matemática',
  //   nivel:'6to Secundaria',
  //   desc:'Pruebas Nacionales - 42 preguntas',
  //   qs:[2,3,4,9,10,14,15,17,18,19]
  //   // ← Reemplaza con preguntas propias de 4to
  // },
  // {
  //   id:'practica-5to',
  //   name:'Ciencias Sociales',
  //   nivel:'5to Secundaria',
  //   desc:'Pruebas Nacionales — 42 preguntas',
  //   qs:[0,2,4,5,6,8,9,11,12,13,15,16,17,18,19]
  //   // ← Reemplaza con preguntas de 5to
  // },
  {
    id:'familiar-2023',
    name:'Ciencias Naturales Completa',
    nivel:'Sexto Secundaria',
    desc:'Pruebas Nacionales — 61 preguntas',
    qs:[0,1,2,3,4,5,6,7,8,9,
      10,11,12,13,14,15,16,17,18,19,
      20,21,22,23,24,25,26,27,28,29,
      30,31,32,33,34,35,36,37,38,39,
      40,41,42,43,44,45,46,47,48,49,
      50,51,52,53,54,55,56,57,58,59,60]
  },
  {
    id:'repaso-biologia',
    name:'Ciencias Naturales (Prueba 1)',
    nivel:'General',
    desc:'Pruebas Nacionales de Ciencia de la Naturaleza',
    qs:[20,21,22,23,24,25,26,27,28,29,
      30,31,32,33,34,35,36,37,38,39,
      40,41,42,43,44,45,50,51,52,56,
      57,58,59,60,0,10,11,12,13,18,
      6,7
    ]
    // ← Ajusta con preguntas de biología propias
  },
  {
    id:'repaso-biologia',
    name:'Ciencias Naturales (Prueba 2)',
    nivel:'General',
    desc:'Pruebas Nacionales de Ciencia de la Naturaleza',
    qs:[1,2,3,4,5,14,15,16,17,19,
      46,47,48,49,53,54,55,0,10,11,
      6,7,60,59,58,42,43,25,26,27,

    ]
    // ← Ajusta con preguntas de biología propias
  },
  {
    id:'repaso-matematica',
    name:'Matemática (Prueba 1)',
    nivel:'General',
    desc:'Pruebas Nacionales de Matemática',
    qs:[65,66,67,111,112,68,113,114,115,116,
      117,118,93,94,95,96,97,98,99,100,
      101,102,103,104,69,70,71,72,73,74,
      75,76,77,78,79,80,125,126,127,128,
      129,130,
    ]
    // ← Ajusta con preguntas de matematica propias
  },
  {
    id:'repaso-biologia',
    name:'Matemática (Prueba 2) ',
    nivel:'General',
    desc:'Pruebas Nacionales de Matemática',
    qs:[69,70,71,72,73,74,75,76,77,78,
      79,80,81,82,83,84,85,86,87,88,
      89,90,91,92,93,94,95,96,97,98,
      99,100,101,102,103,104,105,106,107,108,
      109,110
    ]
    // ← Ajusta con preguntas de matematica propias
  },
  {
    id:'repaso-biologia',
    name:'Matemática (Prueba 3) ',
    nivel:'General',
    desc:'Pruebas Nacionales de Matemática',
    qs:[93,94,95,96,97,98,99,100,101,102,
      103,104,65,66,67,111,112,68,113,114,
      115,116,117,118,81,82,83,84,85,86,
      87,88,89,90,91,96,130,131,132,133,
      134,135,136,
    ]
    // ← Ajusta con preguntas de matematica propias
  },
  {
    id:'repaso-biologia',
    name:'Matemática (Prueba 4) ',
    nivel:'General',
    desc:'Pruebas Nacionales de Matemática',
    qs:[81,82,83,84,85,86,87,88,89,90,
        91,92,69,70,71,72,73,74,75,76,
        77,78,79,80,65,66,67,111,112,68,
        113,114,115,116,117,118,119,120,121,122,
        123,124,
    ]
    // ← Ajusta con preguntas de matematica propias
  },
  // {
  //   id:'repaso-quimica',
  //   name:'Repaso: Química',
  //   nivel:'General',
  //   desc:'pH, biomoléculas e hidrocarburos — 6 preguntas',
  //   qs:[0,1,12,13,14,2]
  //   // ← Ajusta con preguntas de química propias
  // },
  // {
  //   id:'repaso-fisica',
  //   name:'Repaso: Física',
  //   nivel:'General',
  //   desc:'Movimiento, fuerzas y electricidad — 6 preguntas',
  //   qs:[3,4,11,15,17,19]
  //   // ← Ajusta con preguntas de física propias
  // }
];

/* ══ STATE ══════════════════════════════════════════════════════════ */
let ST = {nombre:'',pi:null,cq:0,ans:[],submitted:false,aqs:[]};

function selPrueba(i){
  ST.pi = i;
  document.querySelectorAll('.prueba-card').forEach((c,j)=>c.classList.toggle('sel',j===i));
  checkReady();
}
function checkReady(){
  ST.nombre = document.getElementById('inp-nombre').value.trim();
  document.getElementById('btn-start').disabled = !(ST.nombre.length>=2 && ST.pi!==null);
}

/* ══ START ════════════════════════════════════════════════════════════ */
function startExam(){
  const p = PRUEBAS[ST.pi];
  ST.aqs       = p.qs.map(i=>Q_POOL[i]);
  ST.cq        = 0;
  ST.ans       = new Array(ST.aqs.length).fill(null);
  ST.submitted = false;

  document.getElementById('tb-name').textContent   = ST.nombre;
  document.getElementById('tb-prueba').textContent = p.name + ' · ' + p.nivel;
  buildExam();
  showScreen('examen');
}

function buildExam(){
  const qs = ST.aqs;
  const L  = ['A','B','C','D'];

  document.getElementById('exam-body').innerHTML = qs.map((q,i)=>{
    // context block
    const ctx = q.context
      ? `<div class="qctx"><div class="qctx-lbl">Contexto</div>${q.context}</div>` : '';

    // image block
    const imgBlock = q.img
      ? `<div class="qimg-wrap">
          <span class="qimg-lbl">Observa la imagen</span>
          <img src="${q.img}" alt="${q.img_caption||'Imagen de la pregunta'}"
               onerror="this.parentElement.style.display='none'"/>
          ${q.img_caption?`<div class="qimg-caption">${q.img_caption}</div>`:''}
        </div>` : '';

    // options — normal text OR image options
    const opts = q.img_opts
      ? q.opts.map((src,j)=>
          `<div class="qopt img-opt" data-q="${i}" data-l="${L[j]}" onclick="pick(${i},'${L[j]}')">
            <img src="${src}" alt="Opción ${L[j]}"
                 onerror="this.style.display='none'"/>
            <div class="oletter">${L[j]}</div>
          </div>`
        ).join('')
      : q.opts.map((o,j)=>
          `<div class="qopt" data-q="${i}" data-l="${L[j]}" onclick="pick(${i},'${L[j]}')">
            <div class="oletter">${L[j]}</div>
            <div class="otext">${o}</div>
          </div>`
        ).join('');

    const last = i===qs.length-1;
    return `<div class="qcard" id="qc-${i}">
      ${ctx}
      ${imgBlock}
      <div class="qinner">
        <div class="qhdr">
          <div class="qnum">${i+1}</div>
          <div class="qstem">${q.stem}</div>
        </div>
        <div class="qopts${q.img_opts?' img-opts':''}">${opts}</div>
        <div class="qbtns">
          <button class="btn-qnav" onclick="goQ(${i-1})" ${i===0?'disabled':''}>← Anterior</button>
          <span></span>
          ${last
            ?`<button class="btn-qnav btn-qnext" onclick="confirmEntregar()">Entregar ✓</button>`
            :`<button class="btn-qnav btn-qnext" onclick="goQ(${i+1})">Siguiente →</button>`}
        </div>
      </div>
    </div>`;
  }).join('');

  document.getElementById('qdots').innerHTML = qs.map((_,i)=>
    `<div class="qdot" id="qd-${i}" onclick="goQ(${i})">${i+1}</div>`
  ).join('');
  goQ(0);
  if(window.MathJax) MathJax.typesetPromise();
}

function goQ(i){
  if(i<0||i>=ST.aqs.length) return;
  document.querySelectorAll('.qcard').forEach(c=>c.classList.remove('active'));
  document.getElementById('qc-'+i).classList.add('active');
  document.querySelectorAll('.qdot').forEach((d,j)=>{
    d.classList.remove('cur');
    d.classList.toggle('ans',ST.ans[j]!==null);
  });
  const dot = document.getElementById('qd-'+i);
  dot.classList.add('cur');
  dot.scrollIntoView({behavior:'smooth',block:'nearest',inline:'center'});
  ST.cq = i;
  updatePB();
}

function pick(qi,l){
  if(ST.submitted) return;
  ST.ans[qi]=l;
  document.querySelectorAll(`.qopt[data-q="${qi}"]`).forEach(el=>
    el.classList.toggle('sel',el.dataset.l===l)
  );
  const d=document.getElementById('qd-'+qi);
  if(d) d.classList.add('ans');
  updatePB();
  if(qi<ST.aqs.length-1) setTimeout(()=>goQ(qi+1),370);
}

function updatePB(){
  const n=ST.aqs.length, a=ST.ans.filter(x=>x!==null).length;
  document.getElementById('pb-fill').style.width=(a/n*100)+'%';
  document.getElementById('pb-txt').textContent=a+' / '+n;
}

/* ══ ENTREGAR ════════════════════════════════════════════════════════ */
function confirmEntregar(){
  const sk=ST.ans.filter(x=>x===null).length;
  if(!confirm(sk>0
    ?`Tienes ${sk} pregunta(s) sin responder. ¿Deseas entregar de todas formas?`
    :'¿Deseas entregar la prueba?')) return;
  submitExam();
}

async function submitExam(){
  ST.submitted=true;
  const qs=ST.aqs;
  let ok=0;
  qs.forEach((q,i)=>{ if(ST.ans[i]===q.answer) ok++; });
  const total=qs.length, pct=Math.round(ok/total*100);

  // ══ GUARDAR EN BASE DE DATOS ══════════════════════════════════════
  try {
    const resp = await fetch('http://localhost:3000/api/resultados', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nombre:               ST.nombre,
        prueba:               PRUEBAS[ST.pi].name,
        puntaje:              pct,
        total_preguntas:      total,
        respuestas_correctas: ok
      })
    });
    if (!resp.ok) throw new Error('Error al guardar');
    const data = await resp.json();
    console.log('✅ Resultado guardado, ID:', data.id);
  } catch(err) {
    console.warn('⚠️ No se pudo guardar en BD:', err.message);
    // La prueba continúa aunque falle la BD
  }
  // ══════════════════════════════════════════════════════════════════

  // SVG ring
  const circ=2*Math.PI*60;
  const offset=circ*(1-pct/100);
  const arc=document.getElementById('ring-arc');
  arc.style.strokeDashoffset=offset;
  arc.style.stroke=pct>=90?'#16a34a':pct>=75?'#2563eb':pct>=60?'#d97706':'#dc2626';
  arc.style.strokeDasharray=circ;

  document.getElementById('res-n').textContent=ok;
  document.getElementById('res-d').textContent='/ '+total;
  document.getElementById('res-name').textContent=ST.nombre;
  document.getElementById('res-sub').textContent=
    PRUEBAS[ST.pi].name+' · '+pct+'% de respuestas correctas';

  const b=document.getElementById('res-badge');
  if(pct>=90)      {b.textContent='Excelente';         b.className='res-badge rb-ex';}
  else if(pct>=75) {b.textContent='Bueno';             b.className='res-badge rb-bu';}
  else if(pct>=60) {b.textContent='Aceptable';         b.className='res-badge rb-ac';}
  else             {b.textContent='Necesita refuerzo'; b.className='res-badge rb-lo';}

  document.getElementById('rbd-body').innerHTML=qs.map((q,i)=>{
    const a=ST.ans[i], isOk=a===q.answer, isSk=a===null;
    const cls=isSk?'skip':isOk?'ok':'fail';
    const lbl=isSk?'Sin responder':isOk?'Correcta ✓':'Incorrecta ✗';
    const sh=q.stem.length>60?q.stem.slice(0,60)+'…':q.stem;
    return `<div class="rbd-row">
      <div class="rbd-n">${i+1}</div>
      <div class="rbd-stem" title="${q.stem}">${sh}</div>
      <div class="rbd-st ${cls}">${lbl}</div>
    </div>`;
  }).join('');

  showScreen('resultado');
  if(window.MathJax) MathJax.typesetPromise();
}

/* ══ REVISIÓN — solo muestra qué respondió el estudiante ════════════ */
function goReview(){
  const qs=ST.aqs, L=['A','B','C','D'];
  document.getElementById('rev-title').textContent=PRUEBAS[ST.pi].name;
  document.getElementById('rev-body').innerHTML=qs.map((q,i)=>{
    const a=ST.ans[i], isOk=a===q.answer, isSk=a===null;
    const bCls=isSk?'skip':isOk?'correct':'wrong';
    const bTxt=isSk?'Sin responder':isOk?'Correcta ✓':'Incorrecta ✗';
    const ctx=q.context?`<div class="rev-ctx">${q.context}</div>`:'';

    const imgBlock = q.img
      ? `<div class="rev-img-wrap">
          <img src="${q.img}" alt="${q.img_caption||'Imagen'}"
               onerror="this.parentElement.style.display='none'"/>
          ${q.img_caption?`<div class="rev-img-caption">${q.img_caption}</div>`:''}
        </div>` : '';

    const opts = q.img_opts
      ? q.opts.map((src,j)=>{
          const l=L[j], chosen=l===a;
          return `<div class="rev-opt img-opt ${chosen?'chosen':'plain'}">
            <img src="${src}" alt="Opción ${l}" onerror="this.style.display='none'"/>
            <div class="rev-ol">${l}</div>
          </div>`;
        }).join('')
      : q.opts.map((o,j)=>{
          const l=L[j], chosen=l===a;
          return `<div class="rev-opt ${chosen?'chosen':'plain'}">
            <div class="rev-ol">${l}</div>
            <div>${o}</div>
          </div>`;
        }).join('');

    return `<div class="rev-card" id="rvc-${i}">
      <div class="rev-chd">
        <div class="rev-qn">${i+1}</div>
        <div class="rev-hstem">${q.stem}</div>
        <div class="rev-badge ${bCls}">${bTxt}</div>
      </div>
      <div class="rev-cbody">
        ${ctx}
        ${imgBlock}
        <div class="rev-fstem">${q.stem}</div>
        <div class="rev-opts${q.img_opts?' img-opts':''}">${opts}</div>
      </div>
    </div>`;
  }).join('');
  showScreen('revision');
  if(window.MathJax) MathJax.typesetPromise();
}

function goResult(){showScreen('resultado');}

function goHome(){
  ST={nombre:'',pi:null,cq:0,ans:[],submitted:false,aqs:[]};
  document.getElementById('inp-nombre').value='';
  document.querySelectorAll('.prueba-card').forEach(c => c.classList.remove('sel'));
  document.getElementById('btn-start').disabled=true;
  showScreen('entrada');
}

function showScreen(n){
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
  document.getElementById('screen-'+n).classList.add('active');
  window.scrollTo(0,0);
}

let tT;
function showToast(m){
  const t=document.getElementById('toast');
  t.textContent=m;t.classList.add('show');
  clearTimeout(tT);tT=setTimeout(()=>t.classList.remove('show'),2800);
}

/* ══ INIT ════════════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', function(){
  const gridCiencias   = document.getElementById('prueba-grid-ciencias');
  const gridMatematica = document.getElementById('prueba-grid-matematica');

  PRUEBAS.forEach((p, i) => {
    const card = `<div class="prueba-card" data-i="${i}" onclick="selPrueba(${i})">
      <div class="pc-radio"></div>
      <div class="pc-info">
        <div class="pc-name">${p.name}</div>
        <div class="pc-desc">${p.desc}</div>
      </div>
      <div class="pc-tag">${p.qs.length} preg.</div>
    </div>`;
    const esCiencias = p.name.toLowerCase().includes('ciencia') || p.name.toLowerCase().includes('naturaleza');
    if (esCiencias) gridCiencias.insertAdjacentHTML('beforeend', card);
    else            gridMatematica.insertAdjacentHTML('beforeend', card);
  });
});


