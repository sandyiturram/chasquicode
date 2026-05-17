// ============================================================
// CONTENIDO — Lecciones y Ejercicios
// Estructura de cada módulo:
//   { id, name, emoji, tagline, lessons: [...], exercises: [...] }
// Tipos de nodo en lecciones: 'p', 'analogy', 'code', 'vars',
//   'flow', 'trace', 'note', 'twocol'
// Tipos de ejercicio: 'fill' (rellenar huecos), 'free' (editor libre),
//   'predict' (predecir salida)
// ============================================================

window.MODULES = [
  // ========================================================
  // M1 — DIAGRAMAS DE FLUJO Y ALGORITMOS
  // ========================================================
  {
    id: 'flowcharts',
    name: 'Algoritmos y Diagramas de Flujo',
    emoji: '🗺️',
    tagline: 'Cómo dibujamos la solución antes de programar',
    lessons: [
      {
        title: '¿Qué es un algoritmo?',
        body: [
          { type: 'p', text: 'Un **algoritmo** es una secuencia ordenada de pasos, sin ambigüedad, que resuelve un problema en un tiempo finito.' },
          { type: 'analogy', icon: '🍳', title: 'Como una receta',
            text: 'Una receta de cocina es un algoritmo: tiene ingredientes (entradas), pasos (instrucciones) y un plato (salida). Si la sigues bien, siempre obtienes el mismo resultado.' },
          { type: 'p', text: 'Todo algoritmo tiene 3 partes:' },
          { type: 'flow', steps: [
            { kind: 'io', text: 'ENTRADAS (datos)' },
            { kind: 'proc', text: 'INSTRUCCIONES (proceso)' },
            { kind: 'io', text: 'SALIDAS (resultado)' },
          ] },
        ]
      },
      {
        title: 'Símbolos de un diagrama de flujo',
        body: [
          { type: 'p', text: 'Para dibujar un algoritmo usamos figuras estandarizadas (norma **ISO 5807**):' },
          { type: 'flow-legend' },
          { type: 'note', text: 'Cada diagrama tiene UN inicio y UN fin. Las flechas indican el flujo del programa.' },
        ]
      },
      {
        title: 'Ejemplo: pedido en una cafetería',
        body: [
          { type: 'p', text: 'Un cliente pide cafés en la cafetería Sabor Andino. Cada **americano** cuesta **$2500** y cada **cappuccino** cuesta **$4500**. Vamos a calcular el total.' },
          { type: 'flow', steps: [
            { kind: 'start', text: 'Inicio' },
            { kind: 'io', text: '"Ingrese cantidad de americanos:"' },
            { kind: 'io', text: 'cant_am' },
            { kind: 'io', text: '"Ingrese cantidad de cappuccinos:"' },
            { kind: 'io', text: 'cant_ca' },
            { kind: 'proc', text: 'pago_am = cant_am * 2500' },
            { kind: 'proc', text: 'pago_ca = cant_ca * 4500' },
            { kind: 'proc', text: 'total = pago_am + pago_ca' },
            { kind: 'io', text: '"Total a pagar:", total' },
            { kind: 'end', text: 'Fin' },
          ] },
        ]
      }
    ],
    exercises: [
      {
        kind: 'predict',
        title: 'Sigue el flujo paso a paso',
        statement: 'Si el cliente pide 3 americanos y 2 cappuccinos, ¿cuál es el total que muestra el algoritmo?',
        choices: ['$14500', '$16500', '$18500', '$20500'],
        correctIndex: 1,
        explanation: '3 × $2500 = $7500 (americanos) + 2 × $4500 = $9000 (cappuccinos) = $16500.',
        hints: [
          'Calcula primero el pago de los americanos: cant_am × 2500.',
          'Luego el pago de los cappuccinos: cant_ca × 4500.',
          'Suma ambos: $7500 + $9000 = $16500.'
        ],
      },
      {
        kind: 'predict',
        title: 'Identifica el símbolo correcto',
        statement: '¿Qué símbolo de diagrama de flujo usarías para pedirle al usuario su edad?',
        choices: ['Óvalo (inicio/fin)', 'Paralelogramo (entrada/salida)', 'Rectángulo (proceso)', 'Rombo (decisión)'],
        correctIndex: 1,
        explanation: 'El paralelogramo representa entrada o salida de datos. Las solicitudes al usuario y las salidas en pantalla usan este símbolo.',
        hints: [
          'Pensemos: ¿estamos haciendo un cálculo, una decisión, o leyendo un dato?',
          'Cuando el usuario INGRESA información, no es proceso ni decisión.',
          'Entrada/Salida → paralelogramo.'
        ],
      }
    ]
  },

  // ========================================================
  // M2 — VARIABLES Y TIPOS DE DATOS
  // ========================================================
  {
    id: 'variables',
    name: 'Variables y Tipos de Datos',
    emoji: '📦',
    tagline: 'Cajas con nombre para guardar información',
    lessons: [
      {
        title: '¿Qué es una variable?',
        body: [
          { type: 'p', text: 'Una **variable** es un lugar en la memoria del computador donde guardamos datos. Imagínala como una **caja con etiqueta**.' },
          { type: 'analogy', icon: '🏷️', title: 'Como una caja etiquetada',
            text: 'La caja tiene un nombre afuera (el identificador) y un contenido adentro (el valor). Cuando dices "edad", el computador busca la caja con esa etiqueta y revisa qué tiene dentro.' },
          { type: 'vars', items: [
            { name: 'edad', value: '20', type: 'int' },
            { name: 'nombre', value: '"Ana"', type: 'str' },
            { name: 'altura', value: '1.65', type: 'float' },
            { name: 'estudiante', value: 'True', type: 'bool' },
          ] },
        ]
      },
      {
        title: 'Reglas para nombrar variables',
        body: [
          { type: 'p', text: 'Los nombres deben **representar** lo que guardan. Pueden contener letras, números y guión bajo, pero deben **empezar con letra o _**.' },
          { type: 'twocol', left: { title: '✅ Correctos', items: ['edad', 'nombre_mascota', 'velocidadMax', '_temperatura'] },
                            right: { title: '❌ Incorrectos', items: ['23peso (empieza con número)', '#nombre (carácter inválido)', 'tiempo.12 (tiene punto)', 'for (palabra reservada)'] } },
          { type: 'note', text: 'Python distingue mayúsculas: peso, Peso y PESO son TRES variables distintas.' },
        ]
      },
      {
        title: 'Tipos de datos en Python',
        body: [
          { type: 'p', text: 'Cada variable guarda un **tipo** específico de dato:' },
          { type: 'typetable' },
          { type: 'code', text: 'edad = 20            # int — entero\naltura = 1.65        # float — decimal (con punto)\nnombre = "Ana"       # str — texto entre comillas\nactivo = True        # bool — True o False' },
          { type: 'analogy', icon: '🥤', title: 'Tipos como envases',
            text: 'Un vaso para líquidos, un plato para sólidos, un tazón para sopa. Cada tipo de dato tiene su "envase" adecuado. No puedes guardar un texto en una variable que espera un número… o sí podrías, pero te traerá problemas después.' },
        ]
      },
      {
        title: 'Asignación: dar valor a una variable',
        body: [
          { type: 'p', text: 'El símbolo `=` significa **"guarda esto en"**. NO es "igual a". El lado derecho se calcula y el resultado va a la variable del lado izquierdo.' },
          { type: 'code', text: 'x = 10           # x ahora vale 10\ny = x + 30       # y ahora vale 40\nx = 30           # x cambia a 30 (perdió el 10)\nx = x * 2        # x ahora vale 60 (30 × 2)' },
          { type: 'analogy', icon: '➡️', title: 'La flecha',
            text: 'Lee "=" como una flecha hacia la izquierda: x ← 10. Primero se calcula lo de la derecha y luego viaja a la caja de la izquierda.' },
        ]
      }
    ],
    exercises: [
      {
        kind: 'fill',
        title: 'Tu primera variable',
        statement: 'Crea una variable llamada edad que guarde el número 20, y luego muéstrala con print.',
        template: 'edad = ___1___\nprint(edad)',
        blanks: [{ id: 1, placeholder: 'tu valor', solutions: ['20'], hint: 'Solo el número, sin comillas.' }],
        tests: [{ inputs: [], expected: '20' }],
        hints: [
          'Las variables se crean asignando un valor con el símbolo =.',
          'Los números enteros se escriben directamente, sin comillas.',
          'La respuesta es: edad = 20'
        ],
      },
      {
        kind: 'fill',
        title: 'Variable de texto',
        statement: 'Crea una variable nombre que guarde tu nombre (usa "Ana") y muéstrala.',
        template: 'nombre = ___1___\nprint(nombre)',
        blanks: [{ id: 1, placeholder: 'tu texto', solutions: ['"Ana"', "'Ana'"], hint: 'Los textos van entre comillas: "..."' }],
        tests: [{ inputs: [], expected: 'Ana' }],
        hints: [
          'Recuerda: los textos (strings) van entre comillas.',
          'Puedes usar comillas dobles "..." o simples \'...\'.',
          'La respuesta es: nombre = "Ana"'
        ],
      },
      {
        kind: 'fill',
        title: 'Variable decimal',
        statement: 'Guarda en altura el valor 1.65 (en metros) y muéstrala.',
        template: 'altura = ___1___\nprint(altura)',
        blanks: [{ id: 1, placeholder: 'decimal', solutions: ['1.65'], hint: 'En programación los decimales usan PUNTO, no coma.' }],
        tests: [{ inputs: [], expected: '1.65' }],
        hints: [
          'Los decimales en Python se escriben con punto, no con coma.',
          'Ejemplo: 3.14, 2.5, 0.5.',
          'La respuesta es: altura = 1.65'
        ],
      },
      {
        kind: 'free',
        title: 'Reasignación',
        statement: 'Crea una variable x con valor 5. Luego duplícala (multiplícala por 2) y muestra el resultado final.',
        starter: '# 1) Crea x con valor 5\nx = 5\n# 2) Duplica x\n___\n# 3) Muestra x\n___',
        tests: [{ inputs: [], expected: '10' }],
        hints: [
          'Puedes hacer x = x * 2: se calcula lo de la derecha primero.',
          'Usa print(x) para mostrar la variable.',
          'Solución: x = x * 2  y luego  print(x)'
        ],
      }
    ]
  },

  // ========================================================
  // M3 — ENTRADA/SALIDA (print, input)
  // ========================================================
  {
    id: 'io',
    name: 'Entrada y Salida',
    emoji: '⌨️',
    tagline: 'Conversar con el usuario: leer y mostrar datos',
    lessons: [
      {
        title: 'print(): mostrar mensajes',
        body: [
          { type: 'p', text: 'La función **print()** muestra texto, números o el contenido de variables en la consola.' },
          { type: 'code', text: 'print("Hola mundo")\nprint(74)\nprint(45.89)' },
          { type: 'p', text: 'Para mostrar **varios elementos** los separamos con comas:' },
          { type: 'code', text: 'edad = 24\nprint("La edad es:", edad)\n# Salida: La edad es: 24' },
          { type: 'p', text: 'También existen los **f-strings** (texto formateado) con `f"..."` y `{variable}` adentro:' },
          { type: 'code', text: 'edad = 24\nprint(f"La edad es: {edad}")\n# Salida: La edad es: 24' },
        ]
      },
      {
        title: 'input(): pedir datos al usuario',
        body: [
          { type: 'p', text: '**input()** muestra un mensaje y espera que el usuario escriba algo. Lo que escribe se guarda en una variable.' },
          { type: 'code', text: 'nombre = input("¿Cómo te llamas? ")\nprint("Hola,", nombre)' },
          { type: 'analogy', icon: '📞', title: 'Como una llamada',
            text: 'input() es como hacer una pregunta y esperar la respuesta. El programa se pausa hasta que el usuario contesta.' },
          { type: 'note', text: '⚠️ MUY IMPORTANTE: input() SIEMPRE devuelve TEXTO (str). Si necesitas un número, debes convertirlo con int() o float().' },
          { type: 'code', text: 'edad = int(input("Tu edad: "))    # convierte a entero\naltura = float(input("Altura: ")) # convierte a decimal' },
        ]
      }
    ],
    exercises: [
      {
        kind: 'fill',
        title: 'Saludo personalizado',
        statement: 'Pide al usuario su nombre y muestra "Hola, <nombre>".',
        template: 'nombre = input(___1___)\nprint(___2___, nombre)',
        blanks: [
          { id: 1, placeholder: 'mensaje', solutions: ['"Tu nombre: "', '"Nombre: "', '""', '"¿Cómo te llamas? "'], hint: 'Cualquier texto entre comillas sirve. Se puede dejar vacío "".', accept: 'any' },
          { id: 2, placeholder: '"Hola,"', solutions: ['"Hola,"', "'Hola,'", '"Hola"', "'Hola'"], hint: 'Texto entre comillas.', accept: 'any' },
        ],
        tests: [{ inputs: ['Ana'], expected: 'Hola, Ana' }],
        hints: [
          'input() recibe un texto que se muestra al usuario.',
          'Para mostrar varias cosas separadas usa print(a, b).',
          'Solución típica: nombre = input("Tu nombre: ") ; print("Hola,", nombre)'
        ],
      },
      {
        kind: 'free',
        title: 'Triple de la edad',
        statement: 'Pide la edad del usuario (un entero) y muestra "El triple es: <resultado>".',
        starter: 'edad = int(input("Ingresa tu edad: "))\n# Calcula y muestra el triple\n___',
        tests: [
          { inputs: ['10'], expected: 'El triple es: 30' },
          { inputs: ['7'], expected: 'El triple es: 21' },
        ],
        hints: [
          'Multiplica edad por 3 y guárdalo en una variable.',
          'Usa print con varios argumentos: print("texto:", numero).',
          'print("El triple es:", edad * 3)'
        ],
      },
      {
        kind: 'free',
        title: 'Pulsera HealthyLife — pasos a kilómetros',
        statement: 'La pulsera registra pasos. Cada paso equivale a 80 cm. Pide la cantidad de pasos y muestra los kilómetros caminados (1 km = 100000 cm).',
        starter: 'pasos = int(input("Cantidad de pasos: "))\n# Cada paso = 80 cm, 1 km = 100000 cm\n___',
        tests: [
          { inputs: ['1250'], expected: '1.0' },
          { inputs: ['2500'], expected: '2.0' },
        ],
        hints: [
          'Centímetros totales = pasos × 80.',
          'Kilómetros = centímetros / 100000.',
          'print(pasos * 80 / 100000)'
        ],
      },
      {
        kind: 'free',
        title: 'Función lineal y = m·x + c',
        statement: 'Pide los valores de m, x y c (decimales) y muestra el resultado de y = m·x + c.',
        starter: 'm = float(input("m: "))\nx = float(input("x: "))\nc = float(input("c: "))\n___',
        tests: [
          { inputs: ['2', '3', '1'], expected: '7.0' },
          { inputs: ['0.5', '4', '2'], expected: '4.0' },
        ],
        hints: [
          'Sustituye en la fórmula: y = m * x + c.',
          'Usa print para mostrar y.',
          'y = m * x + c\\nprint(y)'
        ],
      }
    ]
  },

  // ========================================================
  // M4 — OPERADORES Y EXPRESIONES
  // ========================================================
  {
    id: 'operators',
    name: 'Operadores y Expresiones',
    emoji: '➗',
    tagline: 'Calcular, comparar y combinar valores',
    lessons: [
      {
        title: 'Operadores aritméticos',
        body: [
          { type: 'p', text: 'Sirven para hacer cuentas con números:' },
          { type: 'opstable', kind: 'arith' },
          { type: 'code', text: '7 + 2     # 9   suma\n7 - 2     # 5   resta\n7 * 2     # 14  multiplicación\n7 / 2     # 3.5 división (resultado decimal)\n7 // 2    # 3   división entera (descarta decimales)\n7 % 2     # 1   módulo (resto de la división)\n7 ** 2    # 49  potencia' },
          { type: 'note', text: 'Recuerda el orden: 1) paréntesis, 2) potencia **, 3) *, /, //, %, 4) +, -. De igual prioridad: izquierda a derecha.' },
        ]
      },
      {
        title: 'Operadores relacionales (comparación)',
        body: [
          { type: 'p', text: 'Comparan dos valores y devuelven **True** o **False**:' },
          { type: 'opstable', kind: 'rel' },
          { type: 'code', text: 'a = 5\nb = 3\nprint(a > b)     # True (5 es mayor que 3)\nprint(a == b)    # False (5 NO es igual a 3)\nprint(a != b)    # True (5 SÍ es distinto a 3)' },
          { type: 'note', text: '⚠️ Cuidado: == es para COMPARAR; = es para ASIGNAR. Son distintos.' },
        ]
      },
      {
        title: 'Operadores lógicos',
        body: [
          { type: 'p', text: 'Combinan condiciones booleanas:' },
          { type: 'opstable', kind: 'logic' },
          { type: 'code', text: 'edad = 20\ningresos = 1200000\n\n# Para tributar: ser mayor de 18 Y ganar 1M o más\nprint(edad >= 18 and ingresos >= 1000000)   # True' },
          { type: 'analogy', icon: '🚪', title: 'and = todas las llaves',
            text: '"and" es como una puerta con dos cerraduras: necesitas TODAS las llaves (todas verdaderas). "or" es como una puerta con dos llaves alternativas: con UNA basta.' },
        ]
      }
    ],
    exercises: [
      {
        kind: 'predict',
        title: 'Resuelve la expresión',
        statement: '¿Cuál es el resultado de 7 + 3 * 2 en Python?',
        choices: ['20', '13', '17', '12'],
        correctIndex: 1,
        explanation: 'La multiplicación tiene mayor prioridad que la suma: 3*2 = 6, luego 7+6 = 13.',
        hints: ['Recuerda el orden de las operaciones.', 'La multiplicación se hace ANTES que la suma.', '3 * 2 = 6, y 7 + 6 = 13']
      },
      {
        kind: 'predict',
        title: 'Módulo: resto de la división',
        statement: '¿Cuál es el resultado de 17 % 5?',
        choices: ['3', '2', '3.4', '0'],
        correctIndex: 1,
        explanation: '17 entre 5 da 3 con resto 2. El operador % devuelve el RESTO.',
        hints: ['% devuelve el resto, no el cociente.', '17 dividido entre 5 es 3, con sobrante de 2.', 'El resultado es 2.']
      },
      {
        kind: 'predict',
        title: 'División entera vs normal',
        statement: '¿Cuál es el resultado de 17 // 5?',
        choices: ['3.4', '3', '2', '17.5'],
        correctIndex: 1,
        explanation: '// es la división entera: descarta los decimales del cociente. 17 // 5 = 3.',
        hints: ['// se llama "división entera".', 'Descarta los decimales del resultado.', '17 / 5 sería 3.4, pero 17 // 5 = 3']
      },
      {
        kind: 'free',
        title: 'CineUniverse — calcula el total',
        statement: 'Pide la cantidad de entradas de menores (cant_me) y de mayores (cant_ma). Calcula y muestra el pago total sabiendo que menores pagan $2000 y mayores $5000.',
        starter: 'cant_me = int(input("Menores: "))\ncant_ma = int(input("Mayores: "))\n# Calcula pago total y muéstralo\n___',
        tests: [
          { inputs: ['2', '3'], expected: '19000' },
          { inputs: ['0', '4'], expected: '20000' },
          { inputs: ['5', '0'], expected: '10000' },
        ],
        hints: [
          'Pago menores = cant_me × 2000.',
          'Pago mayores = cant_ma × 5000.',
          'pago = cant_me * 2000 + cant_ma * 5000\\nprint(pago)'
        ],
      },
      {
        kind: 'free',
        title: 'ParkFast — cobro por minuto',
        statement: 'Pide hora y minuto de entrada y salida. Calcula los minutos totales transcurridos y multiplica por $15 (costo por minuto). Asume mismo día.',
        starter: 'h1 = int(input("Hora entrada: "))\nm1 = int(input("Min entrada: "))\nh2 = int(input("Hora salida: "))\nm2 = int(input("Min salida: "))\n# Calcula minutos totales y el costo\n___',
        tests: [
          { inputs: ['10', '0', '11', '0'], expected: '900' },
          { inputs: ['8', '30', '10', '0'], expected: '1350' },
        ],
        hints: [
          'Total minutos = (h2*60 + m2) - (h1*60 + m1).',
          'Cobro = total_min × 15.',
          'min_total = (h2 - h1) * 60 + (m2 - m1)\\nprint(min_total * 15)'
        ],
      }
    ]
  },

  // ========================================================
  // M5 — ESTRUCTURAS SELECTIVAS SIMPLES (if)
  // ========================================================
  {
    id: 'if-simple',
    name: 'Condicionales Simples (if)',
    emoji: '🚦',
    tagline: 'Tomar decisiones: hacer algo SOLO si una condición se cumple',
    lessons: [
      {
        title: 'La estructura if',
        body: [
          { type: 'p', text: 'Un **if** ejecuta un bloque de código **solo si** una condición es verdadera. Si es falsa, salta ese bloque.' },
          { type: 'analogy', icon: '☔', title: 'Como un paraguas',
            text: '"SI está lloviendo → toma el paraguas". Si no llueve, no haces nada con el paraguas. La acción depende de la condición.' },
          { type: 'code', text: 'edad = 20\nif edad >= 18:\n    print("Eres mayor de edad")\nprint("Fin del programa")' },
          { type: 'note', text: '⚠️ Detalles clave: después del if va la condición y DOS PUNTOS (:). El bloque interior va INDENTADO (4 espacios).' },
        ]
      },
      {
        title: 'Indentación: la regla de oro de Python',
        body: [
          { type: 'p', text: 'Python usa la **indentación** (espacios al inicio de la línea) para saber qué pertenece a cada bloque.' },
          { type: 'code', text: 'if x > 10:\n    print("grande")     # ESTAS dos líneas\n    print("muy grande")  # pertenecen al if\nprint("siempre se muestra")  # esta línea NO depende del if' },
          { type: 'analogy', icon: '📋', title: 'Como una lista con sangría',
            text: 'Imagina una lista de tareas con sub-tareas. Las sub-tareas están más a la derecha. En Python, lo "más adentro" es lo que se hace dentro del if.' },
        ]
      },
      {
        title: 'if anidados',
        body: [
          { type: 'p', text: 'Un if puede contener otro if. Esto permite condiciones más finas:' },
          { type: 'code', text: 'x = int(input())\nif x < 20:\n    print("Menor que 20")\n    if x < 10:\n        print("También menor que 10")' },
          { type: 'p', text: 'Aquí, si x = 5 imprime AMBAS líneas. Si x = 15, solo la primera. Si x = 50, ninguna.' },
        ]
      }
    ],
    exercises: [
      {
        kind: 'fill',
        title: 'Mayor de edad',
        statement: 'Si la edad ingresada es 18 o más, muestra "Mayor de edad".',
        template: 'edad = int(input())\nif ___1___:\n    print("Mayor de edad")',
        blanks: [{ id: 1, placeholder: 'condición', solutions: ['edad >= 18', 'edad>=18', '18 <= edad'], hint: 'Usa el operador >=.' }],
        tests: [
          { inputs: ['20'], expected: 'Mayor de edad' },
          { inputs: ['18'], expected: 'Mayor de edad' },
          { inputs: ['17'], expected: '' },
        ],
        hints: ['Necesitas una comparación.', 'El operador "mayor o igual" es >=.', 'edad >= 18']
      },
      {
        kind: 'fill',
        title: 'Comparación encadenada — temperatura normal',
        statement: 'Si la temperatura está entre 36.1 y 37.2 (inclusive), muestra "Temperatura normal".',
        template: 't = float(input())\nif ___1___ <= t <= ___2___:\n    print("Temperatura normal")',
        blanks: [
          { id: 1, placeholder: 'mín', solutions: ['36.1'], hint: 'Valor mínimo permitido.' },
          { id: 2, placeholder: 'máx', solutions: ['37.2'], hint: 'Valor máximo permitido.' },
        ],
        tests: [
          { inputs: ['36.5'], expected: 'Temperatura normal' },
          { inputs: ['37.2'], expected: 'Temperatura normal' },
          { inputs: ['38'], expected: '' },
          { inputs: ['35'], expected: '' },
        ],
        hints: [
          'Python permite escribir min <= variable <= max.',
          'El mínimo es 36.1 y el máximo 37.2.',
          'if 36.1 <= t <= 37.2:'
        ]
      },
      {
        kind: 'free',
        title: 'Acceso a centro deportivo',
        statement: 'Pide la edad. Si es mayor o igual a 14, muestra "Acceso permitido". Si además es mayor o igual a 18, muestra "Entrada: 5000". Si está entre 14 y 17 muestra "Entrada: 3000". (No uses else aún, solo if anidados).',
        starter: 'edad = int(input("Edad: "))\nif ___:\n    print("Acceso permitido")\n    # Si es mayor de 18, paga 5000\n    if ___:\n        print(___)\n    # Si NO es mayor de 18 pero pasó la primera condición, paga 3000\n    if ___:\n        print(___)\n',
        tests: [
          { inputs: ['20'], expected: 'Acceso permitido\nEntrada: 5000' },
          { inputs: ['16'], expected: 'Acceso permitido\nEntrada: 3000' },
        ],
        hints: [
          'El primer if filtra por edad >= 14.',
          'Adentro, otro if con edad >= 18 imprime el precio adulto.',
          'Y otro if con edad < 18 imprime el precio menor.'
        ]
      }
    ]
  },

  // ========================================================
  // M6 — IF / ELSE / ELIF
  // ========================================================
  {
    id: 'if-else',
    name: 'Condicionales Dobles y Múltiples',
    emoji: '🍴',
    tagline: 'Caminos alternativos: si NO se cumple, haz otra cosa',
    lessons: [
      {
        title: 'if-else: dos caminos',
        body: [
          { type: 'p', text: '**else** se ejecuta cuando la condición del if es FALSA. Es como decir "en caso contrario...".' },
          { type: 'code', text: 'numero = int(input())\nif numero > 2:\n    print("Mayor que 2")\nelse:\n    print("Menor o igual que 2")' },
          { type: 'analogy', icon: '🚧', title: 'Una bifurcación',
            text: 'Como un camino que se divide: si la condición es verdadera tomas el camino del "if"; si es falsa, tomas el camino del "else". SIEMPRE se toma uno, nunca ambos.' },
        ]
      },
      {
        title: 'elif: múltiples caminos',
        body: [
          { type: 'p', text: '**elif** (else-if) permite encadenar varias condiciones. Python prueba cada una en orden y ejecuta la PRIMERA verdadera.' },
          { type: 'code', text: 'x = int(input())\nif x < 2:\n    print("Pequeño")\nelif x < 10:\n    print("Mediano")\nelse:\n    print("Grande")' },
          { type: 'analogy', icon: '🎚️', title: 'Como un menú escalonado',
            text: 'Imagina un termostato: si hace MUY frío enciende calefacción fuerte; SINO si hace algo de frío, calefacción suave; SINO, no haga nada. Solo se aplica UNA regla.' },
          { type: 'note', text: 'El bloque else final es opcional. Si ningún elif coincide y no hay else, no se hace nada.' },
        ]
      }
    ],
    exercises: [
      {
        kind: 'fill',
        title: 'Par o impar',
        statement: 'Pide un entero. Si es par (resto al dividir por 2 = 0) muestra "Par"; si no, "Impar".',
        template: 'n = int(input())\nif n % 2 == ___1___:\n    print(___2___)\nelse:\n    print(___3___)',
        blanks: [
          { id: 1, solutions: ['0'], hint: 'Un número par tiene resto 0 al dividir por 2.' },
          { id: 2, solutions: ['"Par"', "'Par'"], hint: 'El texto a mostrar si es par.', accept: 'any' },
          { id: 3, solutions: ['"Impar"', "'Impar'"], hint: 'El texto si no es par.', accept: 'any' },
        ],
        tests: [
          { inputs: ['4'], expected: 'Par' },
          { inputs: ['7'], expected: 'Impar' },
          { inputs: ['0'], expected: 'Par' },
        ],
        hints: ['Usa el operador % para obtener el resto.', 'Un par tiene n % 2 igual a 0.', 'if n % 2 == 0: print("Par") else: print("Impar")']
      },
      {
        kind: 'fill',
        title: 'Día de la semana',
        statement: 'Pide un número del 1 al 7 y muestra el nombre del día. Si está fuera de rango, muestra "Día inválido".',
        template: 'd = int(input())\nif d == 1:\n    print("Lunes")\nelif d == 2:\n    print("Martes")\nelif d == 3:\n    print(___1___)\nelif d == 4:\n    print("Jueves")\nelif d == 5:\n    print("Viernes")\nelif d == 6:\n    print("Sábado")\nelif ___2___:\n    print("Domingo")\nelse:\n    print(___3___)',
        blanks: [
          { id: 1, solutions: ['"Miércoles"', "'Miércoles'", '"Miercoles"', "'Miercoles'"], hint: 'Día 3 de la semana.', accept: 'any' },
          { id: 2, solutions: ['d == 7'], hint: 'Compara d con 7.' },
          { id: 3, solutions: ['"Día inválido"', "'Día inválido'", '"Dia invalido"', "'Dia invalido'"], hint: 'Mensaje de error.', accept: 'any' },
        ],
        tests: [
          { inputs: ['1'], expected: 'Lunes' },
          { inputs: ['7'], expected: 'Domingo' },
          { inputs: ['9'], expected: 'Día inválido' },
        ],
        hints: ['Cada elif compara d con un número específico.', 'else captura todos los valores no contemplados.', 'elif d == 7: print("Domingo")']
      },
      {
        kind: 'free',
        title: '¿Debe tributar?',
        statement: 'Pide edad e ingreso mensual. Si la edad es 18 o más Y el ingreso es 1.000.000 o más, muestra "Tributa". En otro caso, "No tributa".',
        starter: 'edad = int(input("Edad: "))\ningreso = int(input("Ingreso: "))\n# Usa AND para combinar las dos condiciones\n___',
        tests: [
          { inputs: ['25', '1500000'], expected: 'Tributa' },
          { inputs: ['25', '800000'], expected: 'No tributa' },
          { inputs: ['15', '2000000'], expected: 'No tributa' },
        ],
        hints: [
          'Combina dos condiciones con "and".',
          'if edad >= 18 and ingreso >= 1000000:',
          'Recuerda incluir el else para mostrar "No tributa".'
        ]
      },
      {
        kind: 'free',
        title: 'Tramos impositivos',
        statement: 'Pide la renta anual y calcula el impuesto según: <500000 → 5%, [500000, 1000000) → 15%, [1000000, 1500000) → 20%, [1500000, 2500000) → 30%, >=2500000 → 35%. Muestra el impuesto.',
        starter: 'renta = float(input("Renta: "))\n# Usa if/elif para cada tramo\n___',
        tests: [
          { inputs: ['400000'], expected: '20000.0' },
          { inputs: ['800000'], expected: '120000.0' },
          { inputs: ['1200000'], expected: '240000.0' },
          { inputs: ['2000000'], expected: '600000.0' },
          { inputs: ['3000000'], expected: '1050000.0' },
        ],
        hints: [
          'Encadena con elif desde el tramo más bajo al más alto.',
          'Multiplica la renta por el porcentaje (0.05, 0.15, etc.).',
          'if renta < 500000: impuesto = renta * 0.05 ...'
        ]
      },
      {
        kind: 'free',
        title: 'Signos vitales — autorización',
        statement: 'Pide temperatura (entre 36.1 y 37.2 OK) y frecuencia respiratoria (entre 12 y 20 OK). Si ambos están en rango muestra "Ingreso autorizado". Si la temperatura está mal muestra "Temperatura fuera de rango". Si solo la frecuencia falla muestra "Frecuencia fuera de rango".',
        starter: 't = float(input("Temp: "))\nf = int(input("Resp: "))\n___',
        tests: [
          { inputs: ['36.5', '15'], expected: 'Ingreso autorizado' },
          { inputs: ['38', '15'], expected: 'Temperatura fuera de rango' },
          { inputs: ['36.5', '25'], expected: 'Frecuencia fuera de rango' },
        ],
        hints: [
          'Primero valida la temperatura con un if/else externo.',
          'Adentro del if de temperatura OK, valida la frecuencia.',
          'if 36.1 <= t <= 37.2: if 12 <= f <= 20: ... else: ... else: ...'
        ]
      },
      {
        kind: 'free',
        title: 'Faena minera — 3 condiciones',
        statement: 'Pide CO (≤25 ppm), oxígeno (entre 19.5 y 23.5%) y temperatura (<30°C). Si los tres son seguros muestra "Ingreso permitido"; en otro caso muestra "Ingreso denegado".',
        starter: 'co = float(input("CO: "))\no2 = float(input("O2: "))\ntemp = float(input("Temp: "))\n___',
        tests: [
          { inputs: ['20', '21', '25'], expected: 'Ingreso permitido' },
          { inputs: ['30', '21', '25'], expected: 'Ingreso denegado' },
          { inputs: ['20', '18', '25'], expected: 'Ingreso denegado' },
          { inputs: ['20', '21', '35'], expected: 'Ingreso denegado' },
        ],
        hints: [
          'Combina las tres condiciones con AND.',
          'if co <= 25 and 19.5 <= o2 <= 23.5 and temp < 30:',
          'else: print("Ingreso denegado")'
        ]
      }
    ]
  },

  // ========================================================
  // M7 — WHILE (mientras)
  // ========================================================
  {
    id: 'while',
    name: 'Ciclo Mientras (while)',
    emoji: '🔁',
    tagline: 'Repetir mientras una condición sea verdadera',
    lessons: [
      {
        title: '¿Qué es un ciclo while?',
        body: [
          { type: 'p', text: 'Un **while** repite un bloque de código mientras una condición sea verdadera. Si nunca cambia, se repite **infinitamente**.' },
          { type: 'analogy', icon: '🥄', title: 'Como revolver la sopa',
            text: '"MIENTRAS la sopa no esté caliente, sigue revolviendo". Cuando alcanza la temperatura, dejas de revolver. Si la sopa nunca se calienta, sigues revolviendo para siempre 😅' },
          { type: 'code', text: 'n = 5\nwhile n > 0:\n    print("n =", n)\n    n = n - 1\nprint("Fin")' },
          { type: 'p', text: 'Salida:' },
          { type: 'code', text: 'n = 5\nn = 4\nn = 3\nn = 2\nn = 1\nFin' },
        ]
      },
      {
        title: 'Anatomía de un while',
        body: [
          { type: 'p', text: 'Todo while necesita 3 cosas:' },
          { type: 'whilesteps' },
          { type: 'note', text: '⚠️ Si olvidas modificar la variable de control, el ciclo NUNCA termina (bucle infinito).' },
        ]
      },
      {
        title: 'Validar entrada del usuario',
        body: [
          { type: 'p', text: 'Patrón muy común: usar una variable bandera (**flag**) para repetir hasta que el usuario ingrese un valor válido.' },
          { type: 'code', text: 'noValido = True\nwhile noValido:\n    try:\n        num = int(input("Número entre 1 y 9: "))\n        if num >= 1 and num <= 9:\n            noValido = False\n        else:\n            print("Error: fuera de rango")\n    except:\n        print("Error: no es un número")\nprint("OK:", num)' },
          { type: 'p', text: '**try/except** sirve para atrapar errores. Si int() falla porque el usuario escribió texto, se ejecuta el except en lugar de romper el programa.' },
        ]
      }
    ],
    exercises: [
      {
        kind: 'predict',
        title: '¿Cuántas veces imprime?',
        statement: 'Dado:\n  n = 3\n  while n > 0:\n      print("hola")\n      n = n - 1\n¿Cuántas veces imprime "hola"?',
        choices: ['2 veces', '3 veces', '4 veces', 'Infinitas veces'],
        correctIndex: 1,
        explanation: 'n comienza en 3. Imprime y baja a 2 → imprime y baja a 1 → imprime y baja a 0 → la condición n > 0 ya es falsa. Total: 3 veces.',
        hints: ['Cuenta cuántas veces n sigue siendo > 0.', 'n vale 3, 2 y 1 mientras imprime.', 'Cuando n llega a 0 sale del ciclo. Total: 3 veces.']
      },
      {
        kind: 'predict',
        title: '¡Cuidado, ciclo infinito!',
        statement: 'Dado:\n  n = 5\n  while n > 0:\n      print(n)\n¿Qué sucede?',
        choices: ['Imprime 5 una vez', 'Imprime 5 cinco veces', 'Imprime infinitamente 5', 'Da error de sintaxis'],
        correctIndex: 2,
        explanation: 'La variable n nunca se modifica adentro del ciclo. La condición n > 0 siempre es verdadera. Bucle infinito.',
        hints: ['Revisa: ¿algo cambia el valor de n adentro?', 'Si n no se modifica, la condición nunca se vuelve falsa.', 'Bucle infinito: el programa nunca termina.']
      },
      {
        kind: 'fill',
        title: 'Contar de 1 a 5',
        statement: 'Imprime los números del 1 al 5 (cada uno en una línea) usando while.',
        template: 'i = ___1___\nwhile i <= ___2___:\n    print(i)\n    i = ___3___',
        blanks: [
          { id: 1, solutions: ['1'], hint: 'Valor inicial del contador.' },
          { id: 2, solutions: ['5'], hint: 'Valor máximo inclusivo.' },
          { id: 3, solutions: ['i + 1', 'i+1'], hint: 'Cómo se incrementa i.' },
        ],
        tests: [{ inputs: [], expected: '1\n2\n3\n4\n5' }],
        hints: [
          'Inicializa i en el primer número a mostrar.',
          'La condición debe permitir hasta 5 inclusive.',
          'Para subir de uno en uno: i = i + 1.'
        ]
      },
      {
        kind: 'free',
        title: 'Validar número (1 a 9)',
        statement: 'Pide al usuario un número entre 1 y 9. Si está fuera de rango, repite hasta que ingrese uno válido. Al final muestra "OK: <número>".',
        starter: 'noValido = True\nwhile noValido:\n    num = int(input("Número 1-9: "))\n    if ___:\n        noValido = False\n    else:\n        print("Error: fuera de rango")\nprint(___)',
        tests: [
          { inputs: ['15', '-5', '7'], expected: 'Error: fuera de rango\nError: fuera de rango\nOK: 7' },
          { inputs: ['3'], expected: 'OK: 3' },
        ],
        hints: [
          'La condición de validez: num entre 1 y 9 inclusive.',
          'if num >= 1 and num <= 9: noValido = False',
          'print("OK:", num)'
        ]
      },
      {
        kind: 'free',
        title: 'Suma de 1 a N',
        statement: 'Pide un número N positivo y calcula la suma de 1 + 2 + 3 + ... + N. Muestra el resultado.',
        starter: 'n = int(input("N: "))\nsuma = 0\ni = 1\n# Usa while para sumar de 1 a n\n___\nprint(suma)',
        tests: [
          { inputs: ['5'], expected: '15' },
          { inputs: ['10'], expected: '55' },
          { inputs: ['1'], expected: '1' },
        ],
        hints: [
          'Mientras i <= n: suma += i, luego i += 1.',
          'while i <= n: suma = suma + i; i = i + 1',
          'No olvides incrementar i adentro del while.'
        ]
      }
    ]
  },

  // ========================================================
  // M8 — WHILE CON DÍGITOS
  // ========================================================
  {
    id: 'while-digits',
    name: 'Procesar Dígitos con while',
    emoji: '🔢',
    tagline: 'Extraer y procesar cada cifra de un número',
    lessons: [
      {
        title: 'La técnica clave: % 10 y // 10',
        body: [
          { type: 'p', text: 'Para procesar los dígitos de un número usamos dos operaciones:' },
          { type: 'digit-ops' },
          { type: 'code', text: 'numero = 2083\ndigito = numero % 10    # 3  (último dígito)\nnumero = numero // 10   # 208 (descarté el último)' },
          { type: 'analogy', icon: '🍞', title: 'Como cortar pan en rebanadas',
            text: 'Cada vuelta del while sacas la rebanada de la derecha (% 10) y guardas el pan restante (// 10). Sigues hasta que no quede pan.' },
        ]
      },
      {
        title: 'Plantilla típica',
        body: [
          { type: 'p', text: 'Casi todos los ejercicios con dígitos siguen este patrón:' },
          { type: 'code', text: 'numero = int(input())\nwhile numero > 0:\n    digito = numero % 10\n    # ...hacer algo con digito (sumarlo, contarlo, comparar...)\n    numero = numero // 10' },
          { type: 'note', text: 'Cuando numero llega a 0, el while termina. Recorrió TODOS los dígitos de derecha a izquierda.' },
        ]
      },
      {
        title: 'Traza paso a paso',
        body: [
          { type: 'p', text: 'Veamos cómo se procesa el número **2083** en cada iteración:' },
          { type: 'tracetable',
            cols: ['Iter', 'numero antes', 'digito = numero % 10', 'numero // 10 (después)'],
            rows: [
              ['1', '2083', '3', '208'],
              ['2', '208', '8', '20'],
              ['3', '20', '0', '2'],
              ['4', '2', '2', '0 → termina'],
            ] },
        ]
      }
    ],
    exercises: [
      {
        kind: 'predict',
        title: 'Predice la salida',
        statement: '¿Qué imprime?\n  numero = 9012\n  suma = 0\n  while numero > 0:\n      digito = numero % 10\n      suma = suma + digito\n      numero = numero // 10\n  print(suma)',
        choices: ['9', '12', '3', '0'],
        correctIndex: 1,
        explanation: '9 + 0 + 1 + 2 = 12. Suma todos los dígitos.',
        hints: ['Suma los dígitos uno por uno.', '9 + 0 + 1 + 2.', 'Total: 12']
      },
      {
        kind: 'predict',
        title: 'Contar dígitos pares',
        statement: '¿Qué imprime?\n  numero = 84267\n  x = 0\n  while numero > 0:\n      r = numero % 10\n      r = r % 2\n      if r == 0:\n          x = x + 1\n      numero = numero // 10\n  print(x)',
        choices: ['2', '3', '4', '5'],
        correctIndex: 1,
        explanation: 'Dígitos: 8, 4, 2, 6, 7. Pares: 8, 4, 2, 6 → 4 pares. Espera: ¡también el 7 falla! Cuenta: 8(✓), 4(✓), 2(✓), 6(✓), 7(✗). Son 4 pares… pero el código guarda en x = 0 y suma 1 por cada par. Recuento real: 8→x=1, 4→x=2, 2→x=3, 6→x=4, 7→ no. Respuesta: 4. (Si tu respuesta dice 3, vuelve a contar.)',
        correctIndex_fix: 2,
        hints: [
          'Encuentra los dígitos: 8, 4, 2, 6, 7.',
          'Cuenta cuántos son pares (resto 0 al dividir por 2).',
          '8, 4, 2, 6 son pares. El 7 no. Total: 4.'
        ]
      },
      {
        kind: 'fill',
        title: 'Sumar todos los dígitos',
        statement: 'Lee un entero positivo y muestra la suma de todos sus dígitos.',
        template: 'numero = int(input())\nsuma = 0\nwhile numero > 0:\n    digito = ___1___\n    suma = suma + digito\n    numero = ___2___\nprint(suma)',
        blanks: [
          { id: 1, solutions: ['numero % 10', 'numero%10'], hint: 'Para extraer el último dígito.' },
          { id: 2, solutions: ['numero // 10', 'numero//10'], hint: 'Para descartar el último dígito.' },
        ],
        tests: [
          { inputs: ['12345'], expected: '15' },
          { inputs: ['9999'], expected: '36' },
          { inputs: ['7'], expected: '7' },
        ],
        hints: ['% 10 obtiene el último dígito.', '// 10 elimina el último dígito.', 'numero % 10 y numero // 10.']
      },
      {
        kind: 'fill',
        title: 'Contar ceros',
        statement: 'Cuenta cuántos ceros tiene un número entero positivo.',
        template: 'numero = int(input())\ncont = 0\nwhile numero > 0:\n    r = numero % 10\n    if ___1___:\n        cont = cont + 1\n    numero = numero // 10\nprint(cont)',
        blanks: [{ id: 1, solutions: ['r == 0'], hint: 'Compara r con 0.' }],
        tests: [
          { inputs: ['30102'], expected: '2' },
          { inputs: ['1000'], expected: '3' },
          { inputs: ['9999'], expected: '0' },
        ],
        hints: ['Cada vuelta, revisa si el dígito r es 0.', 'Si lo es, incrementa cont.', 'if r == 0:']
      },
      {
        kind: 'free',
        title: 'Invertir un número',
        statement: 'Pide un entero positivo y muestra su versión invertida. Ej: 2023 → 3202.',
        starter: 'numero = int(input())\ninvertido = 0\nwhile numero > 0:\n    digito = ___\n    invertido = ___\n    numero = ___\nprint(invertido)',
        tests: [
          { inputs: ['2023'], expected: '3202' },
          { inputs: ['12345'], expected: '54321' },
          { inputs: ['7'], expected: '7' },
        ],
        hints: [
          'Cada vuelta saca el último dígito con %10.',
          'Construye el invertido multiplicando por 10 y sumando el dígito.',
          'invertido = invertido * 10 + digito ; numero = numero // 10'
        ]
      },
      {
        kind: 'free',
        title: 'Total de emisiones (suma de dígitos)',
        statement: 'Una planta industrial concatena en un entero las toneladas de CO₂ emitidas cada hora. Pide el número y muestra "Total emitido: X toneladas".',
        starter: 'numero = int(input())\nsuma = 0\nwhile numero > 0:\n    ___\nprint("Total emitido:", suma, "toneladas")',
        tests: [
          { inputs: ['12345'], expected: 'Total emitido: 15 toneladas' },
          { inputs: ['90909'], expected: 'Total emitido: 27 toneladas' },
          { inputs: ['11111'], expected: 'Total emitido: 5 toneladas' },
        ],
        hints: [
          'Es la suma de los dígitos.',
          'Adentro: digito = numero % 10; suma += digito; numero //= 10.',
          'Asegúrate que el print final use el formato exacto del enunciado.'
        ]
      },
      {
        kind: 'free',
        title: 'Sensores activos (cuenta dígitos == 1)',
        statement: 'Cada dígito del número indica un sensor (1 = activo). Cuenta cuántos sensores activos hay. Muestra "Sensores activos: X".',
        starter: 'numero = int(input())\ncont = 0\nwhile numero > 0:\n    ___\nprint("Sensores activos:", cont)',
        tests: [
          { inputs: ['10110101'], expected: 'Sensores activos: 5' },
          { inputs: ['22221'], expected: 'Sensores activos: 1' },
          { inputs: ['999'], expected: 'Sensores activos: 0' },
        ],
        hints: [
          'Extrae cada dígito y compara con 1.',
          'if digito == 1: cont = cont + 1.',
          'No olvides hacer numero //= 10 al final del while.'
        ]
      },
      {
        kind: 'free',
        title: 'Carga máxima (dígito mayor)',
        statement: 'Encuentra el mayor dígito del número ingresado y muestra "Carga máxima: X".',
        starter: 'numero = int(input())\nmaximo = 0\nwhile numero > 0:\n    digito = numero % 10\n    if ___:\n        maximo = digito\n    numero = numero // 10\nprint("Carga máxima:", maximo)',
        tests: [
          { inputs: ['23741'], expected: 'Carga máxima: 7' },
          { inputs: ['11111'], expected: 'Carga máxima: 1' },
          { inputs: ['305'], expected: 'Carga máxima: 5' },
        ],
        hints: [
          'Compara cada dígito con el máximo actual.',
          'if digito > maximo: maximo = digito.',
          'Iniciar maximo en 0 está bien porque los dígitos van de 0 a 9.'
        ]
      },
      {
        kind: 'free',
        title: 'Promedio de profundidades',
        statement: 'Calcula el promedio (división entera) de los dígitos del número. Muestra "Promedio de profundidades: X".',
        starter: 'numero = int(input())\nsuma = 0\ncont = 0\nwhile numero > 0:\n    ___\npromedio = suma // cont\nprint("Promedio de profundidades:", promedio)',
        tests: [
          { inputs: ['24681'], expected: 'Promedio de profundidades: 4' },
          { inputs: ['9999'], expected: 'Promedio de profundidades: 9' },
          { inputs: ['135'], expected: 'Promedio de profundidades: 3' },
        ],
        hints: [
          'Necesitas la suma de los dígitos y la cantidad de dígitos.',
          'En cada vuelta: suma += digito; cont += 1; numero //= 10.',
          'Divide al final con // para obtener un entero.'
        ]
      }
    ]
  },

  // ========================================================
  // M9 — FUNCIONES
  // ========================================================
  {
    id: 'functions',
    name: 'Funciones',
    emoji: '🧩',
    tagline: 'Código reutilizable: empaquetar lógica con un nombre',
    lessons: [
      {
        title: '¿Qué es una función?',
        body: [
          { type: 'p', text: 'Una **función** es un fragmento de código reutilizable que tiene un **nombre**, recibe **datos de entrada** (argumentos) y puede **devolver un resultado**.' },
          { type: 'analogy', icon: '☕', title: 'Como una máquina de café',
            text: 'Pones agua y café (entradas), presionas el botón (llamada), y obtienes una taza de café (salida). No te interesa cómo funciona por dentro: solo cómo usarla.' },
          { type: 'code', text: '# Funciones que ya conoces:\nprint("Hola")          # nombre: print | argumento: "Hola"\nresultado = int("42")  # nombre: int   | argumento: "42" | retorno: 42\nmax_valor = max(3, 7)  # 2 argumentos | retorno: 7' },
        ]
      },
      {
        title: 'Crear tu propia función',
        body: [
          { type: 'p', text: 'Usamos la palabra **def** seguida del nombre, los parámetros entre paréntesis y dos puntos. El bloque interior va indentado.' },
          { type: 'code', text: 'def saludar(nombre):\n    print("Hola,", nombre)\n\n# Para usarla, la "llamamos":\nsaludar("Ana")    # Hola, Ana\nsaludar("Luis")   # Hola, Luis' },
          { type: 'p', text: 'Para que la función **devuelva un valor**, usamos `return`:' },
          { type: 'code', text: 'def doble(x):\n    return x * 2\n\nresultado = doble(5)   # 10\nprint(doble(7))         # 14' },
        ]
      },
      {
        title: 'Anotaciones de tipo',
        body: [
          { type: 'p', text: 'Podemos indicar el tipo de cada parámetro y del valor de retorno (es opcional pero ayuda a leer el código):' },
          { type: 'code', text: 'def calcular_imc(peso: float, altura: float) -> float:\n    return peso / (altura ** 2)\n\nimc = calcular_imc(70, 1.75)\nprint(imc)   # 22.857...' },
        ]
      }
    ],
    exercises: [
      {
        kind: 'fill',
        title: 'Función que duplica',
        statement: 'Completa la función doble que recibe un número y devuelve su doble.',
        template: 'def doble(x):\n    ___1___\n\nprint(doble(5))\nprint(doble(8))',
        blanks: [{ id: 1, solutions: ['return x * 2', 'return x*2', 'return 2 * x', 'return 2*x'], hint: 'Usa return para devolver el doble.' }],
        tests: [{ inputs: [], expected: '10\n16' }],
        hints: ['Para devolver un valor desde una función usa return.', 'Multiplica x por 2.', 'return x * 2']
      },
      {
        kind: 'fill',
        title: 'Calcular IMC',
        statement: 'Completa la función que calcula el Índice de Masa Corporal: IMC = peso / altura².',
        template: 'def calcular_imc(peso, altura):\n    return ___1___\n\nprint(calcular_imc(70, 1.75))',
        blanks: [{ id: 1, solutions: ['peso / altura ** 2', 'peso/altura**2', 'peso / (altura ** 2)', 'peso / altura / altura', 'peso/(altura**2)'], hint: 'altura al cuadrado es altura ** 2.' }],
        tests: [{ inputs: [], expected: '22.857142857142858' }],
        hints: ['IMC = peso ÷ altura².', 'En Python: peso / altura ** 2.', 'return peso / altura ** 2']
      },
      {
        kind: 'free',
        title: 'Interés simple',
        statement: 'Crea la función interes_simple(capital, tasa, tiempo) que devuelva el interés generado: Capital × Tasa × Tiempo. Prueba imprimiendo interes_simple(2000, 0.03, 4) — debe dar 240.0.',
        starter: 'def interes_simple(capital, tasa, tiempo):\n    ___\n\nprint(interes_simple(2000, 0.03, 4))',
        tests: [{ inputs: [], expected: '240.0' }],
        hints: [
          'Multiplica los tres parámetros.',
          'return capital * tasa * tiempo.',
          'No olvides el return.'
        ]
      },
      {
        kind: 'free',
        title: 'Clasificar nota',
        statement: 'Crea clasificar_nota(nota) que devuelva: "Reprobado" si nota < 4, "Aprobado" si entre 4 y 5.4 (incl.), "Aprobado con mérito" entre 5.5 y 6.4 (incl.), "Aprobado con distinción" si >= 6.5. Si fuera de [1, 7] devuelve "Nota inválida".',
        starter: 'def clasificar_nota(nota):\n    ___\n\nprint(clasificar_nota(3.8))\nprint(clasificar_nota(5.7))\nprint(clasificar_nota(6.9))\nprint(clasificar_nota(8))',
        tests: [{ inputs: [], expected: 'Reprobado\nAprobado con mérito\nAprobado con distinción\nNota inválida' }],
        hints: [
          'Primero valida el rango [1, 7].',
          'Encadena if/elif para cada clasificación.',
          'if nota < 1 or nota > 7: return "Nota inválida" ; if nota < 4: return "Reprobado" ; elif nota <= 5.4: return "Aprobado" ; ...'
        ]
      },
      {
        kind: 'free',
        title: 'Tarifa de estacionamiento',
        statement: 'Crea calcular_tarifa(horas) que devuelva el monto a pagar: hasta 1h = 500; entre 1 y 3h = 500 + 300×(horas-1); entre 3 y 8h = 1100 + 200×(horas-3); más de 8h = 3000. Si horas ≤ 0 devuelve "Valor inválido".',
        starter: 'def calcular_tarifa(horas):\n    ___\n\nprint(calcular_tarifa(0.5))\nprint(calcular_tarifa(2))\nprint(calcular_tarifa(5))\nprint(calcular_tarifa(10))',
        tests: [{ inputs: [], expected: '500\n800\n1500\n3000' }],
        hints: [
          'Encadena if/elif por tramo.',
          'Recuerda devolver int (puedes usar int(...)).',
          'if horas <= 0: return "Valor inválido" ; elif horas <= 1: return 500 ; elif horas <= 3: return int(500 + 300*(horas-1)) ...'
        ]
      },
      {
        kind: 'free',
        title: 'Combinar funciones: leer + procesar',
        statement: 'Crea dos funciones. leer_numero() pide un entero positivo (vuelve a pedir si es <= 0) y lo devuelve. sumar_digitos(n) devuelve la suma de sus dígitos. Imprime sumar_digitos(leer_numero()).',
        starter: 'def leer_numero():\n    noValido = True\n    while noValido:\n        n = int(input("Número: "))\n        ___\n    return n\n\ndef sumar_digitos(n):\n    suma = 0\n    ___\n    return suma\n\nprint(sumar_digitos(leer_numero()))',
        tests: [
          { inputs: ['-5', '0', '12345'], expected: '15' },
          { inputs: ['9999'], expected: '36' },
        ],
        hints: [
          'En leer_numero: if n > 0: noValido = False (else: imprime error).',
          'En sumar_digitos: while n > 0: digito = n % 10; suma += digito; n //= 10.',
          'Las dos funciones se combinan en el print final.'
        ]
      }
    ]
  },

  // ========================================================
  // M10 — PROYECTO FINAL INTEGRADOR
  // ========================================================
  {
    id: 'capstone',
    name: 'Proyecto Final: Clínica HealthyLife',
    emoji: '🏥',
    tagline: 'Construye un sistema completo paso a paso usando TODO lo aprendido',
    lessons: [
      {
        title: '🎯 El proyecto que vamos a construir',
        body: [
          { type: 'p', text: 'Vas a desarrollar el **sistema de atención de pacientes** de la Clínica HealthyLife. El sistema permite atender a varios pacientes en una sesión, calcular su Índice de Masa Corporal (IMC), clasificarlo y validar su RUN.' },
          { type: 'analogy', icon: '🧩', title: 'Un programa = muchas piezas pequeñas',
            text: 'Igual que un auto se construye de motor + ruedas + asientos, un programa grande se construye con funciones pequeñas. Vamos a fabricar cada pieza por separado y al final ensamblarlas en el sistema completo.' },
          { type: 'p', text: '**El plan de construcción** (cada ejercicio fabrica una pieza):' },
        ]
      },
      {
        title: '🗺️ Hoja de ruta',
        body: [
          { type: 'p', text: 'Estos son los pasos. Cada ejercicio aprovecha lo que construiste antes:' },
          { type: 'code', text: '🔨 Paso 1 — Función calcular_imc(peso, altura)\n         (Variables · Operadores · Funciones)\n\n🔨 Paso 2 — Función clasificar_imc(imc)\n         (if/elif/else dentro de una función)\n\n🔨 Paso 3 — Función pedir_numero_positivo(mensaje)\n         (while · try/except · validación de entrada)\n\n🔨 Paso 4 — Función contar_digitos(n)\n         (while · operaciones con dígitos: % 10 y // 10)\n\n🔨 Paso 5 — Función atender_paciente()\n         (Integra TODAS las anteriores)\n\n🚀 Paso 6 — Programa principal con menú\n         (while con bandera · combina TODO el sistema)' },
          { type: 'note', text: '📦 En cada ejercicio, las funciones que ya creaste vienen incluidas en el código inicial — solo agregas la nueva pieza. ¡Tu sistema va creciendo paso a paso!' },
          { type: 'analogy', icon: '🏗️', title: 'Construcción modular',
            text: 'Así trabajan los programadores en la vida real: dividen un problema grande en piezas pequeñas, las prueban una por una, y al final las conectan.' },
        ]
      }
    ],
    exercises: [
      // ----- Paso 1: calcular_imc -----
      {
        kind: 'free',
        title: '🔨 Paso 1 — Función calcular_imc(peso, altura)',
        statement: 'Crea la función calcular_imc(peso, altura) que reciba el peso (kg) y la altura (metros) y devuelva el IMC con la fórmula:\n\n    IMC = peso / altura²\n\nLa función NO debe imprimir nada — solo devolver el valor con return.',
        starter: '# Paso 1 del proyecto: calcular el IMC\n\ndef calcular_imc(peso, altura):\n    # TODO: devuelve el peso dividido por la altura al cuadrado\n    ___\n\n# Pruebas (usamos round para mostrar solo 2 decimales)\nprint(round(calcular_imc(70, 1.75), 2))   # 22.86\nprint(round(calcular_imc(80, 1.80), 2))   # 24.69\nprint(round(calcular_imc(60, 1.60), 2))   # 23.44',
        tests: [
          { inputs: [], expected: '22.86\n24.69\n23.44' }
        ],
        hints: [
          'Para "al cuadrado" usa el operador potencia: altura ** 2.',
          'La función debe usar return, no print.',
          'return peso / altura ** 2'
        ]
      },

      // ----- Paso 2: clasificar_imc -----
      {
        kind: 'free',
        title: '🔨 Paso 2 — Función clasificar_imc(imc)',
        statement: 'Ahora crea clasificar_imc(imc) que reciba un valor de IMC y devuelva un texto según esta tabla:\n\n  • IMC < 18.5         → "Bajo peso"\n  • 18.5 ≤ IMC < 25    → "Peso normal"\n  • 25 ≤ IMC < 30      → "Sobrepeso"\n  • IMC ≥ 30           → "Obesidad"\n\nUsa if/elif/else. Tu función calcular_imc anterior ya viene incluida.',
        starter: '# Paso 1 (ya hecho) — viene incluida\ndef calcular_imc(peso, altura):\n    return peso / altura ** 2\n\n# Paso 2 — Nueva función a completar:\ndef clasificar_imc(imc):\n    # TODO: usa if/elif/else para devolver la categoría\n    ___\n\n# Pruebas combinando las dos funciones:\nprint(clasificar_imc(calcular_imc(50, 1.75)))   # Bajo peso\nprint(clasificar_imc(calcular_imc(70, 1.75)))   # Peso normal\nprint(clasificar_imc(calcular_imc(85, 1.75)))   # Sobrepeso\nprint(clasificar_imc(calcular_imc(100, 1.75)))  # Obesidad',
        tests: [
          { inputs: [], expected: 'Bajo peso\nPeso normal\nSobrepeso\nObesidad' }
        ],
        hints: [
          'Empieza con el caso más bajo: if imc < 18.5: return "Bajo peso".',
          'Encadena con elif para los rangos intermedios. Cada return termina la función.',
          'if imc < 18.5: return "Bajo peso"\nelif imc < 25: return "Peso normal"\nelif imc < 30: return "Sobrepeso"\nelse: return "Obesidad"'
        ]
      },

      // ----- Paso 3: pedir_numero_positivo -----
      {
        kind: 'free',
        title: '🔨 Paso 3 — Función pedir_numero_positivo(mensaje)',
        statement: 'Crea pedir_numero_positivo(mensaje) que muestre el mensaje, lea un número decimal del usuario y lo devuelva. Pero ojo:\n\n  • Si el usuario escribe algo que NO es número → muestra "Error: no es un número" y vuelve a pedir.\n  • Si ingresa un número ≤ 0 → muestra "Error: debe ser positivo" y vuelve a pedir.\n  • Solo termina cuando obtiene un número positivo válido.\n\nUsa while + try/except.',
        starter: '# Funciones anteriores (ya hechas)\ndef calcular_imc(peso, altura):\n    return peso / altura ** 2\n\ndef clasificar_imc(imc):\n    if imc < 18.5: return "Bajo peso"\n    elif imc < 25: return "Peso normal"\n    elif imc < 30: return "Sobrepeso"\n    else: return "Obesidad"\n\n# Paso 3 — Nueva función a completar:\ndef pedir_numero_positivo(mensaje):\n    noValido = True\n    while noValido:\n        try:\n            n = float(input(mensaje))\n            if ___:\n                noValido = False\n            else:\n                print("Error: debe ser positivo")\n        except:\n            print("Error: no es un número")\n    return n\n\n# Prueba:\npeso = pedir_numero_positivo("Peso (kg): ")\nprint("Peso registrado:", peso)',
        tests: [
          { inputs: ['abc', '-5', '0', '70'], expected: 'Error: no es un número\nError: debe ser positivo\nError: debe ser positivo\nPeso registrado: 70.0' },
          { inputs: ['65.5'], expected: 'Peso registrado: 65.5' }
        ],
        hints: [
          'La condición para que sea válido: n > 0.',
          'Cuando es válido, asigna noValido = False para salir del while.',
          'if n > 0: noValido = False'
        ]
      },

      // ----- Paso 4: contar_digitos -----
      {
        kind: 'free',
        title: '🔨 Paso 4 — Función contar_digitos(n)',
        statement: 'Crea contar_digitos(n) que reciba un entero positivo y devuelva cuántos dígitos tiene. Ejemplo: 12345 → 5; 8 → 1; 12345678 → 8.\n\nUsa el patrón del while con dígitos: en cada vuelta descartas el último dígito con // 10 y cuentas una vuelta más.',
        starter: '# Funciones anteriores (ya hechas) — no las edites\ndef calcular_imc(peso, altura):\n    return peso / altura ** 2\n\ndef clasificar_imc(imc):\n    if imc < 18.5: return "Bajo peso"\n    elif imc < 25: return "Peso normal"\n    elif imc < 30: return "Sobrepeso"\n    else: return "Obesidad"\n\ndef pedir_numero_positivo(mensaje):\n    noValido = True\n    while noValido:\n        try:\n            n = float(input(mensaje))\n            if n > 0: noValido = False\n            else: print("Error: debe ser positivo")\n        except: print("Error: no es un número")\n    return n\n\n# Paso 4 — Nueva función:\ndef contar_digitos(n):\n    cont = 0\n    while ___:\n        cont = cont + 1\n        n = ___\n    return cont\n\n# Pruebas:\nprint(contar_digitos(12345))      # 5\nprint(contar_digitos(8))          # 1\nprint(contar_digitos(12345678))   # 8',
        tests: [
          { inputs: [], expected: '5\n1\n8' }
        ],
        hints: [
          'El while sigue mientras n > 0.',
          'Para "borrar" el último dígito de n: n = n // 10.',
          'while n > 0: cont = cont + 1; n = n // 10'
        ]
      },

      // ----- Paso 5: atender_paciente -----
      {
        kind: 'free',
        title: '🔨 Paso 5 — Función atender_paciente()',
        statement: 'Esta función NO recibe parámetros y NO devuelve nada (solo muestra cosas). Debe:\n\n  1. Pedir el peso usando pedir_numero_positivo("Peso (kg): ")\n  2. Pedir la altura usando pedir_numero_positivo("Altura (m): ")\n  3. Calcular el IMC con calcular_imc\n  4. Clasificarlo con clasificar_imc\n  5. Mostrar exactamente:\n     "IMC: <valor>"\n     "Categoría: <texto>"\n\nPara el valor numérico del IMC, usa round(imc, 2) y luego conviértelo con str() o úsalo directo.',
        starter: '# Funciones de los pasos anteriores (NO editar)\ndef calcular_imc(peso, altura):\n    return peso / altura ** 2\n\ndef clasificar_imc(imc):\n    if imc < 18.5: return "Bajo peso"\n    elif imc < 25: return "Peso normal"\n    elif imc < 30: return "Sobrepeso"\n    else: return "Obesidad"\n\ndef pedir_numero_positivo(mensaje):\n    noValido = True\n    while noValido:\n        try:\n            n = float(input(mensaje))\n            if n > 0: noValido = False\n            else: print("Error: debe ser positivo")\n        except: print("Error: no es un número")\n    return n\n\ndef contar_digitos(n):\n    cont = 0\n    while n > 0:\n        cont = cont + 1\n        n = n // 10\n    return cont\n\n# Paso 5 — Nueva función:\ndef atender_paciente():\n    peso = ___\n    altura = ___\n    imc = ___\n    categoria = ___\n    print("IMC:", round(imc, 2))\n    print("Categoría:", categoria)\n\n# Prueba:\natender_paciente()',
        tests: [
          { inputs: ['70', '1.75'], expected: 'IMC: 22.86\nCategoría: Peso normal' },
          { inputs: ['100', '1.75'], expected: 'IMC: 32.65\nCategoría: Obesidad' },
          { inputs: ['abc', '60', '1.65'], expected: 'Error: no es un número\nIMC: 22.04\nCategoría: Peso normal' }
        ],
        hints: [
          'No reescribas las funciones — solo úsalas. peso = pedir_numero_positivo("Peso (kg): ").',
          'Para el IMC: imc = calcular_imc(peso, altura). Para la categoría: categoria = clasificar_imc(imc).',
          'Ya está casi todo escrito; solo conecta las funciones que tú mismo construiste.'
        ]
      },

      // ----- Paso 6: programa principal -----
      {
        kind: 'free',
        title: '🚀 Paso 6 — Programa Principal (¡el sistema completo!)',
        statement: 'Construye el bucle principal del sistema. Debe:\n\n  1. Mostrar "=== Clínica HealthyLife ===" al inicio (una sola vez)\n  2. Repetir mientras el usuario quiera atender más pacientes:\n     • Mostrar "--- Nuevo paciente ---"\n     • Llamar a atender_paciente()\n     • Preguntar "¿Atender otro paciente? (s/n): "\n     • Si responde "s" o "S" → seguir. Cualquier otra cosa → terminar.\n  3. Al final, mostrar "Sesión finalizada".\n\nEste es un while con bandera (flag). Mismo patrón que la validación de números, pero ahora la bandera depende de la respuesta del usuario.',
        starter: '# Sistema completo — Clínica HealthyLife\n# Todas las funciones anteriores YA están definidas\n\ndef calcular_imc(peso, altura):\n    return peso / altura ** 2\n\ndef clasificar_imc(imc):\n    if imc < 18.5: return "Bajo peso"\n    elif imc < 25: return "Peso normal"\n    elif imc < 30: return "Sobrepeso"\n    else: return "Obesidad"\n\ndef pedir_numero_positivo(mensaje):\n    noValido = True\n    while noValido:\n        try:\n            n = float(input(mensaje))\n            if n > 0: noValido = False\n            else: print("Error: debe ser positivo")\n        except: print("Error: no es un número")\n    return n\n\ndef atender_paciente():\n    peso = pedir_numero_positivo("Peso (kg): ")\n    altura = pedir_numero_positivo("Altura (m): ")\n    imc = calcular_imc(peso, altura)\n    print("IMC:", round(imc, 2))\n    print("Categoría:", clasificar_imc(imc))\n\n# === Paso 6: TU CÓDIGO va aquí ===\nprint("=== Clínica HealthyLife ===")\n\ncontinuar = True\nwhile continuar:\n    print("--- Nuevo paciente ---")\n    # 1) Atender un paciente\n    ___\n    # 2) Preguntar si seguimos\n    respuesta = input("¿Atender otro paciente? (s/n): ")\n    if ___:\n        continuar = False\n\nprint("Sesión finalizada")\n',
        tests: [
          {
            inputs: ['70', '1.75', 'n'],
            expected: '=== Clínica HealthyLife ===\n--- Nuevo paciente ---\nIMC: 22.86\nCategoría: Peso normal\nSesión finalizada'
          },
          {
            inputs: ['70', '1.75', 's', '100', '1.75', 'n'],
            expected: '=== Clínica HealthyLife ===\n--- Nuevo paciente ---\nIMC: 22.86\nCategoría: Peso normal\n--- Nuevo paciente ---\nIMC: 32.65\nCategoría: Obesidad\nSesión finalizada'
          },
          {
            inputs: ['50', '1.65', 's', '85', '1.80', 's', '60', '1.70', 'x'],
            expected: '=== Clínica HealthyLife ===\n--- Nuevo paciente ---\nIMC: 18.37\nCategoría: Bajo peso\n--- Nuevo paciente ---\nIMC: 26.23\nCategoría: Sobrepeso\n--- Nuevo paciente ---\nIMC: 20.76\nCategoría: Peso normal\nSesión finalizada'
          }
        ],
        hints: [
          'Adentro del while, llama a atender_paciente().',
          'Para terminar el bucle: si la respuesta NO es "s" ni "S", pon continuar = False. Es decir: if respuesta != "s" and respuesta != "S": continuar = False.',
          'Solución resumida:\n  atender_paciente()\n  respuesta = input(...)\n  if respuesta != "s" and respuesta != "S":\n      continuar = False'
        ]
      },

      // ----- Bonus: extender el sistema -----
      {
        kind: 'predict',
        title: '🎓 ¡Felicitaciones! Pregunta de reflexión',
        statement: 'Acabas de construir un sistema real usando TODOS los conceptos del curso. Si quisieras agregar la validación del RUN del paciente al sistema, ¿qué módulos necesitarías combinar?',
        choices: [
          'Solo variables y print',
          'Solo if/else',
          'Solo while',
          'Funciones + while + manejo de dígitos + condicionales (todo combinado)'
        ],
        correctIndex: 3,
        explanation: '¡Exacto! La validación de un RUN chileno requiere recorrer sus dígitos (while + %10 + //10), aplicar operaciones aritméticas, comparar con condicionales, y empaquetar todo en una función. Eso es precisamente lo que has aprendido: a combinar piezas pequeñas para resolver problemas grandes. 🎉',
        hints: [
          'Piensa: para extraer cada dígito del RUN necesitas...',
          'Y para validar si está dentro de un rango necesitas...',
          'Y para empaquetar todo eso de forma reutilizable necesitas...'
        ]
      }
    ]
  }
];

// Fix: M8 predict#2 had wrong correctIndex placeholder
window.MODULES.find(m => m.id === 'while-digits').exercises[1].correctIndex = 2;
