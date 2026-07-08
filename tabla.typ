#set text(font: "Arial")
#set par(justify: true)


#text(size: 14pt)[*Se prerararon 4 soluciones en un volumen
de un litro y con diferentes concentraciones. A cada solución el PH y los resultados se presentan en la tabla.*]

#align(center)[
#table(
  columns: 3,
  stroke: 1pt,
  fill: (row, col) => if row == 0 { gray.lighten(80%) },
  [*Solución*], [*Concentración,mol/litro*], [*pH*],
  [*M*], [0.50], [10.0],
  [*N*], [1.75], [12.3],
  [*O*], [2.00], [13.0],
  [*P*], [3.50], [13.0],
)
]

#align(center)[
#table(
  columns: 2,
  align: left,
  stroke: 1pt,
  fill: (row, col) => if row == 0 { gray.lighten(80%) },
  [*Biolemento*], [*Función*],
  [*1.*], [*a.*Síntesis de hemoglobina.],
  [*2.*], [*b.*Componente del esqueleto.],
  [*3.*], [*c.*Interviene en el proceso respiratorio.],
  [*4.*], [*d.*Funcionamiento de la tiroides.],
  [*5.*], [*e.*Componente de las proteinas.],
)
]

#box(
  stroke: 1pt + black,
  inset: 10pt,
)[
I. $text("NaCl")$  
II. $text("H_3PO_4")$  
III. $text("SO_2")$  
IV. $text("KOH")$
]

#align(center)[
#table(
  columns: 2,
  align: left,
  stroke: 1pt,
  fill: (row, col) => if row == 0 { gray.lighten(80%) },
  [*Día*], [*Ganancias*],
  [*1.*], [\$1,000],
  [*2.*], [\$800],
  [*3.*], [\$1,200],

)
]

#align(center)[
#table(
  columns: 3,
  align: center,
  stroke: 1pt,
  fill: (row, col) => if row == 0 { gray.lighten(80%) },
  [*Animal*], [*Cantidad de crías*], [*Edad (años)*],
  [P], [5],[8],
  [Q], [10],[6],
  [R], [15],[4],
  [S], [20],[2],

)
]

// #align(center)[
// #table(
//   columns: 3,
//   align: center,
//   stroke: 1pt,
//   fill: (row, col) => if row == 0 { gray.lighten(80%) },
//   [], [*Cantidad de dinero que le prestó la cooperativa*], [*Cantidad de dinero que ha pagado la persona*],
//   [Socio 1], [\$35,000],[\$15,000],
//   [Socio 2], [\$50,000],[\$45,000],
//   [Socio 3], [\$65,000],[\$55,000],
//   [Socio 4], [\$45,000],[\$10,000],

// )
// ]

// #align(center)[
// #table(
//   columns: 4,
//   align: center,
//   stroke: 1pt,
//   fill:(row,col) => if row == 0 {gray.lighten(80%)},
//   [], [*Menores de 18 años*] ,[*Mayores de 18 años*], [*Total*], 
//   [*Hombres*] ,[ 35],[60],[95] ,
//   [*Mujeres*] ,[20],[45],[65] ,
//   [*Total*] ,[55],[105] ,[ 160],
// )
// ]

#align(center)[
#table(
  columns: 2,
  align: left,
  stroke: 1pt,
  fill:(row,col) => if row == 0 {gray.lighten(80%)},
  // [*Ballena*], [*Sexo*] ,[*Peso (kg)*], [*Longitud (m)*],
  [*Pasos*] ,[], 
  [*Paso 1.*] ,[$2 x^2=16$], 
  [*Paso 2.*] ,[$ x^2=8$], 
  [*Paso 3.*] ,[$ x=8^2$], 
  [*Paso 4.*] ,[$x=64$], 
  
)
]


