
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
    img_opts: true,
    opts:[
      'img:Imagenes/ejercicio18/a.jpg',
      'img:Imagenes/ejercicio18/b.jpg',
      'img:Imagenes/ejercicio18/c.jpg',
      'img:Imagenes/ejercicio18/d.jpg',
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
    context:'La corriente eléctrica es un fenómeno físico causado por el movimiento de cargas eléctricas cuando hay una diferencia de potencial eléctrico entre dos puntos. ¿Cuál de las siguientes situaciones se presenta cuando a dos resistencias iguales les aplicamos diferentes potenciales a cada una por separado? ',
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
    answer:'D'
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
    answer:'A'
  },
   /* 29 */ {
    stem:'El gas ocupa el volumen del recipiente que lo contiene debido a que sus partículas',
    opts:[
      'Se mueven lentamente y en todas direcciones',
      'Se mueven muy lentamente y se atraen entre sí',
      'Son grandes y ocupan mucho espacio',
      'Están muy separadas entre sí'
    ],
    answer:'A'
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
    name:'Ciencias Naturales',
    nivel:'Sexto Secundaria',
    desc:'Pruebas Nacionales — 42 preguntas',
    qs:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35]
  },
  // {
  //   id:'repaso-biologia',
  //   name:'Matematica - Prueba Dos',
  //   nivel:'General',
  //   desc:'Célula, genética y cadenas alimentarias — 6 preguntas',
  //   qs:[5,6,7,8,9,16]
  //   // ← Ajusta con preguntas de biología propias
  // },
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

/* ══ INIT ════════════════════════════════════════════════════════════ */
(function(){
  document.getElementById('prueba-grid').innerHTML = PRUEBAS.map((p,i)=>
    `<div class="prueba-card" data-i="${i}" onclick="selPrueba(${i})">
      <div class="pc-radio"></div>
      <div class="pc-info">
        <div class="pc-name">${p.name}</div>
        <div class="pc-desc">${p.desc}</div>
      </div>
      <div class="pc-tag">${p.qs.length} preg.</div>
    </div>`
  ).join('');
})();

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

function submitExam(){
  ST.submitted=true;
  const qs=ST.aqs;
  let ok=0;
  qs.forEach((q,i)=>{ if(ST.ans[i]===q.answer) ok++; });
  const total=qs.length, pct=Math.round(ok/total*100);

  // SVG ring
  const circ=2*Math.PI*60; // r=60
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

  // breakdown — SIN mostrar respuesta correcta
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
}

function goResult(){showScreen('resultado');}

function goHome(){
  ST={nombre:'',pi:null,cq:0,ans:[],submitted:false,aqs:[]};
  document.getElementById('inp-nombre').value='';
  document.querySelectorAll('.prueba-card').forEach(c=>c.classList.remove('sel'));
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

// function buildExam(){
//   // ... tu código existente ...
//   goQ(0);
//   MathJax.typesetPromise(); // ← agrega esto al final
// }

// function goReview(){
//   // ... tu código existente ...
//   showScreen('revision');
//   MathJax.typesetPromise(); // ← agrega esto al final
// }

// function submitExam(){
//   // ... tu código existente ...
//   showScreen('resultado');
//   MathJax.typesetPromise(); // ← agrega esto al final
// }
