const questions = [
  {
    stem: 'Los siguientes gráficos muestran los porcentajes de medallas de oro ganadas en la realización de distintos juegos olímpicos, para algunos países (2002, 2006, 2010, 2014). Si se comparan los porcentajes de medallas ganadas por los países 1 y 2 en cada realización de los juegos, ¿cuál de las siguientes afirmaciones es verdadera?',
    opts: [
      'El porcentaje de medallas ganadas por el País 1 siempre ha sido mayor o igual que el porcentaje de medallas ganadas por el País 2.',
      'El porcentaje de medallas ganadas por el País 1 siempre ha sido mayor que el porcentaje de medallas ganadas por el País 2.',
      'El porcentaje de medallas ganadas por el País 1 siempre ha sido menor que el porcentaje de medallas ganadas por el País 2.',
      'El porcentaje de medallas ganadas por el País 1 siempre ha sido menor o igual que el porcentaje de medallas ganadas por el País 2.'
    ],
    answer: 'A'
  },
  {
    stem: 'El gráfico presenta los puntajes obtenidos por 6 estudiantes en las Olimpiadas de Matemáticas. ¿Cuáles estudiantes obtuvieron calificaciones mayores que ochenta puntos?',
    opts: [
      'Juan, José y Laura.',
      'José, Juan y Carlos.',
      'Carmen, José, Carlos y Laura.',
      'José, María, Carlos y Laura.'
    ],
    answer: 'C'
  },
  {
    stem: 'Pedro está haciendo una fila en un banco y solo hay una cajera atendiendo a los clientes. Pedro observa que en 8 minutos ha atendido a 4 clientes. ¿Cuál es el tiempo promedio que la cajera ha empleado en atender a un cliente?',
    opts: [
      '2 minutos.',
      '4 minutos.',
      '8 minutos.',
      '32 minutos.'
    ],
    answer: 'A'
  },
//   {
//     stem: 'La tabla muestra los pesos de algunos mamíferos en un zoológico: Tigre 290 kg, Jirafa 1,400 kg, Rinoceronte 1,200 kg, Búfalo 550 kg. ¿Cuál de los siguientes gráficos representa correctamente la información de la tabla?',
//     opts: [
//       'Gráfico con orden: Tigre, Búfalo, Rinoceronte, Jirafa.',
//       'Gráfico con orden: Tigre, Jirafa, Rinoceronte, Búfalo.',
//       'Gráfico con orden: Tigre, Jirafa, Rinoceronte, Búfalo (con barras incorrectas).',
//       'Gráfico con orden: Tigre, Búfalo, Rinoceronte, Jirafa (con barras incorrectas).'
//     ],
//     answer: 'A'
//   },
  {
    stem: 'El cuadrilátero QRTS tiene un área de 12 cm² y el triángulo PST tiene un área de 8 cm². El cuadrilátero XYZW tiene un área de 9 cm². Si el área del triángulo XYZ es 4 cm², ¿cuál es el área del triángulo XZW?',
    opts: [
      '\\( 13 \\text{ cm}^2 \\)',
      '\\( 11 \\text{ cm}^2 \\)',
      '\\( 5 \\text{ cm}^2 \\)',
      '\\( 4 \\text{ cm}^2 \\)'
    ],
    answer: 'C'
  },
  {
    stem: 'El Parque Nacional Los Tres Ojos tiene un lago con forma de cilindro, de radio 4 m y profundidad de 25 m. Para calcular la capacidad se sigue: Paso 1. Elevar al cuadrado el radio. Paso 2. Multiplicar el resultado por la profundidad. ¿Cuál es el paso que falta para hallar la capacidad del lago?',
    opts: [
      'Multiplicar por 2 el resultado del paso 2.',
      'Multiplicar por \\( \\pi \\) el resultado del paso 2.',
      'Sumar el área del círculo al resultado del paso 2.',
      'Sumar \\( \\pi \\) al resultado del paso 2.'
    ],
    answer: 'B'
  },
  {
    stem: 'Al resolver la ecuación \\( x^2 - 1 = 17 \\), una persona realiza los siguientes pasos: Paso 1. \\( x^2 = 17 - 1 \\) | Paso 2. \\( x^2 = 16 \\) | Paso 3. \\( x = \\pm\\sqrt{16} \\) | Paso 4. \\( x = \\pm 4 \\). ¿En cuál paso cometió el error la persona?',
    opts: [
      'En el paso 1, porque se mantuvo el mismo signo de 1 en el lado derecho.',
      'En el paso 2, porque se debió obtener un número negativo en la resta.',
      'En el paso 3, porque se debe dividir entre 2 para sacar la raíz cuadrada.',
      'En el paso 4, porque se toma la raíz cuadrada positiva y también la negativa.'
    ],
    answer: 'A'
  },
  {
    stem: 'María tiene el doble del dinero que tiene José. ¿Cuál de las siguientes tablas representa correctamente tres posibles cantidades de dinero de cada uno?',
    opts: [
      'María: 4,000 / 3,000 / 5,000 — José: 2,000 / 1,000 / 3,000',
      'María: 1,000 / 2,000 / 3,000 — José: 2,000 / 4,000 / 6,000',
      'María: 2,000 / 4,000 / 6,000 — José: 1,000 / 2,000 / 3,000',
      'María: 2,002 / 3,002 / 4,002 — José: 2,000 / 3,000 / 4,000'
    ],
    answer: 'C'
  },
  {
    stem: 'Se preguntó a todos los estudiantes de un salón cuántos conciertos asistieron el año pasado. La mediana fue 2.5 conciertos. Para saber cuántos estudiantes se encuestaron, un profesor planteó: Paso 1. Ordenar los datos de menor a mayor. Paso 2. Contar cuántos estudiantes asistieron a 2 o menos conciertos el año pasado. ¿Cuál opción completa la estrategia?',
    opts: [
      'Sumar 2 al valor obtenido en el Paso 2.',
      'Sumar 3 al valor obtenido en el Paso 2.',
      'Multiplicar por 2 el valor que se obtuvo en el Paso 2.',
      'Multiplicar por 3 el valor que se obtuvo en el Paso 2.'
    ],
    answer: 'C'
  },
  {
    stem: 'Una habitación tiene piso rectangular con largo \\( (x+y) \\) y ancho \\( (x-2y) \\). Una persona calcula el área así: Paso 1. \\( A=(x+y)(x-2y) \\) | Paso 2. \\( A=x(x-2y)+y(x-2y) \\) | Paso 3. \\( A=x^2-2xy+xy-2y^2 \\) | Paso 4. \\( A=x^2-3xy-2y^2 \\). ¿Cuál paso es erróneo y por qué?',
    opts: [
      'El paso 1, porque el área se calcula con \\( A=(x+y)+(x-2y) \\).',
      'El paso 2, porque el producto debe plantearse como \\( A=x(x-2y) \\).',
      'El paso 3, porque el desarrollo debe ser \\( A=x^2+xy \\).',
      'El paso 4, porque al sumar el resultado debe ser \\( A=x^2-xy-2y^2 \\).'
    ],
    answer: 'D'
  },
  {
    stem: 'El gráfico representa los principales problemas en el uso de las redes sociales: Información falsa 29%, Insultos/ofensas/burlas 34%, Otros 4%, Exposición de información privada 25%, Poca sinceridad 8%. ¿Cuáles son los dos principales problemas?',
    opts: [
      'Información falsa y la exposición de información privada y abuso de confianza.',
      'Poca sinceridad en la comunidad e información falsa.',
      'Insultos, ofensas y burlas, e información falsa.',
      'Insultos, ofensas y burlas, y otros.'
    ],
    answer: 'C'
  },
  {
    stem: 'Juan creó un color mezclando 3 latas de pintura roja y 1 lata de pintura azul. Años después mezcló 9 latas de pintura roja y 6 latas de pintura azul. ¿Por qué la solución de Juan es incorrecta?',
    opts: [
      'Porque la cantidad de latas de pintura no suma lo mismo en las dos mezclas.',
      'Porque si a la cantidad de pintura roja le añadió 6 latas, debió hacer lo mismo con las latas azules.',
      'Porque la segunda mezcla debería tener una cantidad de latas que sea múltiplo de 4.',
      'Porque la proporción de las pinturas de la segunda mezcla no es la misma que la de la primera mezcla.'
    ],
    answer: 'D'
  },
  {
    stem: 'María quiere determinar la altura de un árbol de navidad. Paso 1. Mide la longitud \\( L \\) de la circunferencia de la base para determinar su radio \\( r = \\dfrac{L}{2\\pi} \\). Paso 2. Mide el ángulo de elevación \\( \\theta \\) que forma el radio con el lado inclinado hasta la parte más alta. ¿Cuál paso se debe realizar para determinar la altura?',
    opts: [
      'Multiplicar \\( r \\) por \\( \\arccos\\theta \\).',
      'Multiplicar \\( r \\) por \\( \\tan\\theta \\).',
      'Dividir \\( r \\) entre \\( \\cos\\theta \\).',
      'Dividir \\( r \\) entre \\( \\arctan\\theta \\).'
    ],
    answer: 'B'
  },
  {
    stem: 'En un estudio se preguntó a varios jóvenes por el tiempo de permanencia en diferentes redes sociales: Red P: 25 min, Red Q: 52 min, Red R: 18 min, Red S: 35 min. ¿A cuál red le dedican menos tiempo promedio los jóvenes del estudio?',
    opts: [
      'Red P',
      'Red Q',
      'Red R',
      'Red S'
    ],
    answer: 'C'
  },
  {
    stem: 'El gráfico detalla las ventas de electrodomésticos durante un fin de semana: Televisores ~450, Neveras ~100, Abanicos ~700, Lavadoras ~250. ¿Cuál de las siguientes tablas muestra la misma información que el gráfico?',
    opts: [
      'Lavadoras 450, Abanicos 450, Neveras 450, Televisores 450.',
      'Lavadoras 450, Abanicos 100, Neveras 700, Televisores 250.',
      'Televisores 100, Neveras 250, Abanicos 450, Lavadoras 700.',
      'Televisores 450, Neveras 100, Abanicos 700, Lavadoras 250.'
    ],
    answer: 'D'
  },
  {
    stem: 'Luisa tiene el compromiso de trabajar 40 horas en la semana (lunes a viernes). Horas trabajadas: Lunes 7, Martes 5, Miércoles 7, Jueves 8, Viernes ___. ¿Cuántas horas tiene que trabajar el viernes para cumplir con su compromiso?',
    opts: [
      '40',
      '13',
      '8',
      '7'
    ],
    answer: 'B'
  },
  {
    stem: 'Un biólogo marino estudia 4 ballenas jorobadas: P (Macho, 30,300 kg, 13.2 m), Q (Hembra, 31,200 kg, 13.1 m), R (Macho, 26,800 kg, 11.3 m), S (Hembra, 28,700 kg, 12.4 m). ¿Cuál de las siguientes afirmaciones es verdadera?',
    opts: [
      'La ballena con el menor peso es macho.',
      'La ballena con el mayor peso es macho.',
      'La ballena con la menor longitud es hembra.',
      'La ballena con la mayor longitud es hembra.'
    ],
    answer: 'A'
  },
  {
    stem: 'En una competencia de natación hay un circuito triangular: la etapa arrecife va de P a Q en línea recta; la etapa bahía va de P a R y luego de R a Q. La competencia exige comenzar por la etapa más larga. Un participante decide comenzar por la etapa arrecife. ¿Es correcta su elección?',
    opts: [
      'Sí, porque la etapa arrecife corresponde al lado más largo del triángulo.',
      'No, porque los catetos del triángulo forman parte de la etapa bahía.',
      'Sí, porque el lado del triángulo que corresponde con la etapa arrecife es igual a la suma de los otros dos catetos.',
      'No, porque la etapa bahía equivale a la suma de dos lados de un triángulo, que es mayor que el lado restante.'
    ],
    answer: 'D'
  },
  {
    stem: 'Para rotular automóviles se usa la secuencia 5, 9, 13, 17,... Un empleado propone: determinar la diferencia entre dos términos consecutivos, multiplicar por 9, sumar el primer término. ¿Puede encontrarse el número del rótulo del décimo auto con este procedimiento?',
    opts: [
      'Sí, porque la secuencia de números siempre va aumentando.',
      'Sí, porque la sucesión se genera sumando una cantidad constante al término anterior.',
      'No, porque en una sucesión no debe hallarse la diferencia entre dos de sus términos.',
      'No, porque la suma debe hacerse antes de la multiplicación.'
    ],
    answer: 'B'
  },
  {
    stem: 'En un terreno cuadrado se quieren sembrar \\( 2 \\times 25 \\times 25 \\) semillas. Un agricultor propone: Paso 1. Dividir el terreno en 25 cuadrados. Paso 2. ___. Paso 3. Sembrar 2 semillas en cada sección. ¿Cuál debe ser el Paso 2?',
    opts: [
      'Dividir en 4 secciones cada cuadrado.',
      'Sembrar 23 semillas en cada sección.',
      'Dividir cada cuadrado en 25 secciones.',
      'Sembrar 50 semillas en cada cuadrado.'
    ],
    answer: 'C'
  },
  {
    stem: 'Juan repartió $120,000 entre sus cuatro hijos proporcionalmente a su edad (total 60 años). Felipe decide repartir $225,000 a sus cuatro hijos de la misma forma: Pedro 30 años, Lina 20 años, Marco 15 años, Paola 10 años (total 75 años). ¿Cuánto dinero recibiría Marco?',
    opts: [
      '\\$15,000',
      '\\$20,000',
      '\\$30,000',
      '\\$45,000'
    ],
    answer: 'D'
  },
  {
    stem: 'Para numerar un conjunto de piezas se generó la siguiente secuencia: 3, 10, 31, 94, 283, ... ¿Cuál es la regla de formación de la secuencia?',
    opts: [
      'Multiplicar por 3 el número anterior y sumar 1.',
      'Multiplicar por 4 el número anterior y restar 2.',
      'Sumar 7 al número anterior.',
      'Restar 7 al número anterior.'
    ],
    answer: 'A'
  },
  {
    stem: 'El diagrama de árbol muestra la distribución de tortas vendidas: Fresa sin cubierta 20%, Fresa con cubierta 10%, Mora sin cubierta 40%, Vainilla con cubierta 30%. ¿Cuál tabla muestra correctamente la información?',
    opts: [
      'Fresa: sin cubierta 20%, con cubierta 100% | Mora: 20%/20% | Vainilla: 15%/15%',
      'Fresa: sin cubierta 20%, con cubierta 10% | Mora: 40%/0% | Vainilla: 0%/30%',
      'Fresa: sin cubierta 20%, con cubierta 10% | Mora: 40%/20% | Vainilla: 60%/30%',
      'Fresa: sin cubierta 20%, con cubierta 10% | Mora: 4%/30% | Vainilla: 0%/0%'
    ],
    answer: 'B'
  },
  {
    stem: 'Carla sugirió que para celebrar la graduación, cada estudiante ahorrara $30 diarios. Para calcular el dinero ahorrado se usa \\( F(n) = 30n \\), donde \\( n \\) es el número de días. ¿Por qué es correcta la fórmula?',
    opts: [
      'Porque durante \\( n \\) meses se suma $30 de cada estudiante.',
      'Porque cada día se suma la misma cantidad de $30 y se hace durante \\( n \\) días.',
      'Porque se tiene en cuenta los 30 días del mes y así se sabe el total del ahorro.',
      'Porque se debe dividir entre 30 para hallar la cantidad total ahorrada por cada estudiante.'
    ],
    answer: 'B'
  },
  {
    stem: 'En clase el profesor dibujó 4 polígonos regulares. Teniendo en cuenta que en un polígono regular los ángulos internos tienen la misma medida, ¿cuál lista muestra los polígonos ordenados de menor a mayor según la medida de sus ángulos internos?',
    opts: [
      'Triángulo, cuadrado, pentágono, hexágono.',
      'Hexágono, pentágono, cuadrado, triángulo.',
      'Cuadrado, triángulo, hexágono, pentágono.',
      'Pentágono, hexágono, triángulo, cuadrado.'
    ],
    answer: 'A'
  },
  {
    stem: 'Se desea construir un teatro con cupo para 110 personas sentadas. Las hileras tienen asientos crecientes como se muestra en la figura. Si el teatro tendrá 11 hileras de asientos, ¿cuántas personas se sentarán en la última fila?',
    opts: [
      '10',
      '15',
      '17',
      '22'
    ],
    answer: 'B'
  },
  {
    stem: 'En un servicio de transporte el cliente paga $60 por solicitar el servicio y $20 por cada 400 metros recorridos. Un cliente pagó $160. ¿Cuál procedimiento permite calcular el total de metros recorridos?',
    opts: [
      'Al monto pagado restarle $60, esa cantidad multiplicarla por 400 y luego dividirla entre 20.',
      'Al monto pagado restarle $60, esa cantidad dividirla entre 400 y sumarle 20.',
      'Multiplicar los 400 metros por los 20 pesos.',
      'Dividir los 400 metros entre los 20 pesos.'
    ],
    answer: 'A'
  },
  {
    stem: 'Una compañía de transporte tiene guaguas: Azul (8 guaguas, 66 pasajeros c/u), Rojo (35, 65), Verde (10, 10), Blanco (40, 16). ¿De qué color es la guagua con mayor capacidad que tiene la compañía?',
    opts: [
      'Azul.',
      'Rojo.',
      'Verde.',
      'Blanco.'
    ],
    answer: 'A'
  },
  {
    stem: 'José y Manuel vendieron helados. Cantidades vendidas — José: Uva 5, Fresa 4, Pera 3 | Manuel: Uva 8, Fresa 5, Pera 6. Precios: Uva $5, Fresa $10, Pera $15. ¿Cuánto dinero en total recaudaron para la institución?',
    opts: [
      '390 pesos.',
      '290 pesos.',
      '180 pesos.',
      '110 pesos.'
    ],
    answer: 'B'
  },
  {
    stem: 'La tabla muestra características de ballenas: W (Macho, 26,800 kg, 11.3 m), X (Hembra, 29,900 kg, 12.4 m), Y (Macho, 26,200 kg, 11.7 m), Z (Hembra, 33,500 kg, 12.5 m), M (Macho, 29,700 kg, 13.2 m), N (Hembra, 31,200 kg, 12.9 m). Comparando masa y longitud de machos y hembras, ¿qué relación se puede establecer?',
    opts: [
      'A mayor masa del macho, mayor es su longitud.',
      'A mayor masa de la hembra, mayor es su longitud.',
      'Las hembras tienen mayor masa que los machos.',
      'Las hembras tienen mayor longitud que los machos.'
    ],
    answer: 'C'
  },
  {
    stem: 'Un terreno tiene rocas grises (máx. 400 g) y negras (máx. 530 g). María recogió 12 rocas y siguió esta estrategia: 1. Halló el promedio entre 400 y 530. 2. Multiplicó el promedio por 12. ¿Bajo cuál condición es válida la estrategia?',
    opts: [
      'Que las 12 rocas sean de color negro.',
      'Que haya 6 rocas grises y 6 rocas negras.',
      'Que todas las rocas grises pesen el máximo posible.',
      'Que todas las rocas recogidas tengan el mismo peso.'
    ],
    answer: 'B'
  },
  {
    stem: 'Carlos calculó \\( f(x) = 3x + 3 \\) para \\( x = -1, 0, 1, 2 \\): \\( f(-1)=0,\\; f(0)=6,\\; f(1)=6,\\; f(2)=9 \\). ¿Con cuál valor de \\( x \\) se cometió un error y por qué?',
    opts: [
      'Con \\(-1\\), porque al sumar \\(-3+3\\) el resultado es 6.',
      'Con \\(0\\), porque \\(3 \\times 0\\) es igual a 0, no 3.',
      'Con \\(1\\), porque \\(3+1\\) es igual a 4, no 3.',
      'Con \\(2\\), porque \\(2 \\times 3 + 3\\) es igual a 6.'
    ],
    answer: 'B'
  },
  {
    stem: 'El gráfico muestra la cantidad de productos exportados por una empresa entre 1991 y 2011 (valores visibles: 140, 150, 120, 230, 200). Desde 1991 hasta el 2007, ¿cuál fue la mayor cantidad de productos exportados en un año?',
    opts: [
      '120',
      '150',
      '230',
      '270'
    ],
    answer: 'C'
  },
  {
    stem: 'El gráfico muestra un tramo de avenidas principales de una ciudad: Av. Tiradentes, Av. José Ortega y Gasset, Av. Máximo Gómez (verticales), Av. John F. Kennedy y Av. 27 de Febrero (horizontales). Según el gráfico, ¿cuáles de los siguientes pares de avenidas son paralelas?',
    opts: [
      'Av. 27 de Febrero y Av. José Ortega y Gasset.',
      'Av. John F. Kennedy y Av. Tiradentes.',
      'Av. 27 de Febrero y Av. John F. Kennedy.',
      'Av. Máximo Gómez y Av. John F. Kennedy.'
    ],
    answer: 'C'
  },
  {
    stem: 'En una hilera de cinco casas viven Pedro, María, Ana, Sofía y Karina. Sofía vive al lado de Pedro y en la primera casa de izquierda a derecha. María vive al lado de Ana, pero no al lado de Pedro. Pedro vive al lado de Ana. ¿Quién es vecino inmediato a la izquierda de Karina?',
    opts: [
      'Sofía.',
      'Pedro.',
      'María.',
      'Ana.'
    ],
    answer: 'C'
  },
  {
    stem: 'Tabla 1: Camila ($500, 4 años), Ernesto ($800, 2 años), Andrea ($500, 8 meses), Pablo ($500, 1.5 años). Tabla 2: Camila (1 atraso, $40,000), Ernesto (0 atrasos, $20,000), Andrea (2 atrasos, $10,000), Pablo (3 atrasos, $60,000). ¿Cuál tabla muestra el costo del plan y salario de clientes con antigüedad mayor de un año y al menos un atraso?',
    opts: [
      'Camila $500/$40,000 | Ernesto $800/$20,000 | Andrea $500/$10,000 | Pablo $500/$60,000',
      'Camila $500/$40,000 | Pablo $500/$60,000',
      'Camila: 1 atraso/4 años | Ernesto: 0/2 años | Andrea: 2/8 meses | Pablo: 3/1.5 años',
      'Camila: 1 atraso/4 años | Pablo: 3 atrasos/1.5 años'
    ],
    answer: 'B'
  },
  {
    stem: 'La gráfica muestra la velocidad en función del tiempo de un auto que parte del reposo y alcanza 2 m/s en los primeros 10 segundos. La distancia recorrida se determina al hallar el área bajo la curva. ¿Cuál procedimiento permite calcular esa distancia?',
    opts: [
      'Se divide 2 entre 10.',
      'Se multiplica 2 por 10.',
      'Se multiplica 2 por 10 y el resultado se divide entre 2.',
      'Se elevan al cuadrado 10 y 2 y se suman los resultados.'
    ],
    answer: 'C'
  },
  {
    stem: 'La solución de un sistema de ecuaciones está dada por el punto (2, 1) en el plano cartesiano. ¿A cuál de los siguientes sistemas corresponde la solución?',
    opts: [
      '\\( x - 3y = 6 \\) y \\( x + 2y = 21 \\)',
      '\\( x - 3y = 6 \\) y \\( 5x + 2y = 13 \\)',
      '\\( x + 3y = 6 \\) y \\( x - 2y = 13 \\)',  // actually should check coords
      '\\( 3x + y = 6 \\) y \\( 2x + 5y = 21 \\)'
    ],
    answer: 'C'
  },
  {
    stem: 'En un recipiente hay 10 bacterias y cada una se duplica cada 7 minutos. Para calcular el tiempo para llegar a 10,240 bacterias: Paso 1. Plantear \\( 10 \\times t^2 = 10{,}240 \\) | Paso 2. Simplificar \\( t^2 = 1{,}024 \\) | Paso 3. ___ | Paso 4. Multiplicar el resultado por 7 minutos. ¿Cuál debe ser el Paso 3?',
    opts: [
      'Obtener \\( t = \\sqrt[10]{1{,}024} \\)',
      'Obtener \\( t = \\sqrt{1{,}024} \\)',
      'Obtener \\( t = (\\log 2)(\\log 1{,}024) \\)',
      'Obtener \\( t = \\dfrac{\\log 1{,}024}{\\log 2} \\)'
    ],
    answer: 'C'
  },
  {
    stem: 'En un parque se quiere colocar un gran globo terráqueo con un volumen de \\( \\frac{4}{3}\\pi \\) m³. El contenedor disponible mide: anchura 2.44 m, altura 2.6 m, profundidad 6.1 m. ¿Es posible transportar el globo en el contenedor?',
    opts: [
      'No, porque el diámetro del globo es mayor que el ancho del contenedor.',
      'Sí, porque las dimensiones del contenedor son mayores que el diámetro del globo.',
      'No, porque el diámetro del globo es igual que el ancho del contenedor.',
      'Sí, porque la anchura del contenedor es menor que el diámetro del globo.'
    ],
    answer: 'A'
  },
  {
    stem: 'Marcela quiere ahorrar en un banco con tasa de interés del 10% capitalizable anualmente, con fórmula \\( M = C(1.10)^t \\). ¿Cuál es el capital mínimo \\( C \\) que debe ahorrar para que al cabo de 2 años tenga un monto de $1,000?',
    opts: [
      '\\$980',
      '\\$909',
      '\\$827',
      '\\$800'
    ],
    answer: 'C'
  },
  {
    stem: 'La figura muestra un cuadrado circunscrito en una circunferencia de radio 1, con vértices en \\((-1,1)\\), \\((1,1)\\), \\((-1,-1)\\), \\((1,-1)\\). Se quiere pintar el área que queda fuera de la circunferencia y dentro del cuadrado, donde los puntos tengan la componente en el eje \\( y \\) positiva. ¿Cuál figura representa el área que se quiere pintar?',
    opts: [
      'Las dos esquinas superiores del cuadrado (fuera del círculo, mitad superior).',
      'Toda la parte superior del cuadrado incluyendo el semicírculo superior.',
      'Solo la esquina superior izquierda del cuadrado.',
      'Las dos esquinas inferiores del cuadrado.'
    ],
    answer: 'A'
  }
];